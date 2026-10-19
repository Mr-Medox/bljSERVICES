"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Banner } from "@/lib/types/admin";
import { parseDynamicBannerText } from "@/lib/utils/bannerUtils";

interface TopBannerProps {
  banner: Banner;
  language?: 'en' | 'fr';
}

export default function TopBanner({ banner, language = 'en' }: TopBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Check if banner was previously dismissed
    if (banner.dismissible) {
      const dismissed = localStorage.getItem(`banner-dismissed-${banner.id}`);
      if (dismissed) {
        setIsVisible(false);
      }
    }
  }, [banner.id, banner.dismissible]);

  const handleDismiss = () => {
    setIsVisible(false);
    if (banner.dismissible) {
      localStorage.setItem(`banner-dismissed-${banner.id}`, 'true');
    }
  };

  if (!isMounted || !isVisible) return null;

  const rawMessage = language === 'fr' ? banner.message_fr : banner.message_en;
  const message = parseDynamicBannerText(rawMessage, banner, language);
  const linkText = language === 'fr' ? banner.link_text_fr : banner.link_text_en;

  const animationClass = banner.animation === 'slide' 
    ? 'animate-slide-down' 
    : banner.animation === 'fade' 
    ? 'animate-fade-in' 
    : '';

  return (
    <div 
      className={`relative py-2 px-4 text-center text-sm font-medium ${animationClass}`}
      style={{ 
        backgroundColor: banner.background_color, 
        color: banner.text_color 
      }}
    >
      <div className="container mx-auto flex items-center justify-center gap-4">
        <span className="flex-shrink-0">{message}</span>
        {banner.link_url && linkText && (
          <a 
            href={banner.link_url}
            className="underline hover:no-underline transition-all flex-shrink-0"
            style={{ color: banner.highlight_color }}
          >
            {linkText} →
          </a>
        )}
      </div>
      
      {banner.dismissible && (
        <button
          onClick={handleDismiss}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Dismiss banner"
        >
          <X size={16} style={{ color: banner.text_color }} />
        </button>
      )}
    </div>
  );
}
