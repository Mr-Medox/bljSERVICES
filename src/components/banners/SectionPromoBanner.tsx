"use client";

import { useEffect, useState } from "react";
import { Banner } from "@/lib/types/admin";
import { format } from "date-fns";
import { fr, enUS } from "date-fns/locale";
import { parseDynamicBannerText } from "@/lib/utils/bannerUtils";

interface SectionPromoBannerProps {
  banner: Banner;
  language?: 'en' | 'fr';
}

export default function SectionPromoBanner({ banner, language = 'en' }: SectionPromoBannerProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    if (!banner.show_countdown || !banner.expiration_date || banner.countdown_display_type === 'date') return;

    const calculateTimeLeft = () => {
      const difference = new Date(banner.expiration_date!).getTime() - new Date().getTime();
      
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return null;
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [banner.show_countdown, banner.expiration_date, banner.countdown_display_type]);

  const badgePrimary = language === 'fr' ? banner.badge_primary_fr : banner.badge_primary_en;
  const badgeSecondary = language === 'fr' ? banner.badge_secondary_fr : banner.badge_secondary_en;
  const rawHeadingText = language === 'fr' ? banner.heading_text_fr : banner.heading_text_en;
  const headingText = parseDynamicBannerText(rawHeadingText, banner, language);
  const headingHighlight = language === 'fr' ? banner.heading_highlight_fr : banner.heading_highlight_en;
  const rawDescription = language === 'fr' ? banner.description_fr : banner.description_en;
  const description = parseDynamicBannerText(rawDescription, banner, language);

  // Get static date display values
  const expirationDate = banner.expiration_date ? new Date(banner.expiration_date) : null;
  const dateLocale = language === 'fr' ? fr : enUS;

  const animationClass = banner.animation === 'slide' 
    ? 'animate-slide-down' 
    : banner.animation === 'fade' 
    ? 'animate-fade-in' 
    : '';

  return (
    <div className={`relative group block ${animationClass}`}>
      {/* Gradient Glow Border Effect */}
      <div 
        className="absolute -inset-1 rounded-[2rem] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"
        style={{
          background: `linear-gradient(to right, ${banner.highlight_color}33, ${banner.highlight_color}4D, ${banner.highlight_color}33)`
        }}
      />
      
      {/* Main Container */}
      <div 
        className="relative rounded-2xl md:rounded-[2rem] p-4 md:p-6 lg:p-8 border overflow-hidden backdrop-blur-2xl"
        style={{ 
          backgroundColor: `${banner.background_color}80`,
          borderColor: `${banner.text_color}1A`
        }}
      >
        {/* Background Accent Circles */}
        <div 
          className="absolute top-0 left-0 w-64 h-64 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ backgroundColor: `${banner.highlight_color}0D` }}
        />
        <div 
          className="absolute bottom-0 right-0 w-64 h-64 rounded-full blur-[80px] translate-x-1/2 translate-y-1/2 pointer-events-none"
          style={{ backgroundColor: `${banner.highlight_color}0D` }}
        />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          {/* Left Section: Icon + Content */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 lg:gap-8 text-center md:text-left flex-1">
            {/* Custom Icon with Enhanced Styling */}
            {banner.icon_type === 'trophy' && (
              <div className="relative flex-shrink-0">
                <div 
                  className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-2xl md:rounded-3xl overflow-hidden rotate-3 group-hover:rotate-0 transition-transform duration-500"
                  style={{ 
                    backgroundColor: `${banner.highlight_color}1A`,
                    boxShadow: `0 10px 30px ${banner.highlight_color}4D`
                  }}
                >
                  <img 
                    src="/premium_promo_icon.png" 
                    alt="Premium Promo" 
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Pulse indicator */}
                <div 
                  className="absolute -top-1 -right-1 md:-top-2 md:-right-2 w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center animate-bounce"
                  style={{ backgroundColor: banner.text_color }}
                >
                  <span 
                    className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full"
                    style={{ backgroundColor: banner.highlight_color }}
                  />
                </div>
              </div>
            )}
            
            {/* Content Section */}
            <div className="space-y-1.5 md:space-y-2 flex-1">
              {/* Badges */}
              {(badgePrimary || badgeSecondary) && (
                <div className="flex items-center justify-center md:justify-start gap-2 md:gap-3 flex-wrap">
                  {badgePrimary && (
                    <span 
                      className="px-2.5 md:px-3 py-0.5 md:py-1 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.15em] md:tracking-[0.2em]"
                      style={{ 
                        backgroundColor: banner.highlight_color,
                        color: banner.background_color
                      }}
                    >
                      {badgePrimary}
                    </span>
                  )}
                  {badgeSecondary && (
                    <span 
                      className="px-2.5 md:px-3 py-0.5 md:py-1 rounded-full text-[9px] md:text-[10px] font-medium uppercase tracking-wider md:tracking-widest"
                      style={{ 
                        backgroundColor: `${banner.text_color}33`,
                        color: banner.text_color
                      }}
                    >
                      {badgeSecondary}
                    </span>
                  )}
                </div>
              )}
              
              {/* Heading */}
              <h3 
                className="text-xl md:text-2xl lg:text-3xl font-black tracking-tight leading-tight"
                style={{ color: banner.text_color }}
              >
                {headingText}{' '}
                <span 
                  className="block sm:inline mt-1 sm:mt-0"
                  style={{ color: banner.highlight_color }}
                >
                  {headingHighlight}
                </span>
              </h3>
              
              {/* Description */}
              {description && (
                <p 
                  className="text-xs md:text-sm lg:text-base opacity-80 max-w-xl leading-relaxed"
                  style={{ color: banner.text_color }}
                >
                  {description}
                </p>
              )}
            </div>
          </div>

          {/* Right Section: Countdown Timer */}
          {/* Right Section: Countdown Timer or Static Date */}
          {banner.show_countdown && banner.expiration_date && (
            <div className="w-full md:w-auto flex-shrink-0">
              <div 
                className="rounded-xl md:rounded-2xl p-3 md:p-4 flex items-center justify-center gap-3 md:gap-4 transition-colors group/timer"
                style={{ 
                  backgroundColor: `${banner.text_color}0D`,
                  borderWidth: '1px',
                  borderColor: `${banner.text_color}1A`
                }}
              >
                {banner.countdown_display_type === 'timer' && timeLeft ? (
                  <>
                    {/* Countdown Timer Display */}
                    {/* Days */}
                    <div className="text-center">
                      <span 
                        className="block text-xl md:text-2xl font-black tabular-nums"
                        style={{ color: banner.highlight_color }}
                      >
                        {String(timeLeft.days).padStart(2, '0')}
                      </span>
                      <span 
                        className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-60"
                        style={{ color: banner.text_color }}
                      >
                        {language === 'fr' ? 'JOURS' : 'DAYS'}
                      </span>
                    </div>
                    
                    {/* Separator */}
                    <div 
                      className="h-6 md:h-8 w-px"
                      style={{ backgroundColor: `${banner.text_color}1A` }}
                    />
                    
                    {/* Hours */}
                    <div className="text-center">
                      <span 
                        className="block text-xl md:text-2xl font-black tabular-nums"
                        style={{ color: banner.text_color }}
                      >
                        {String(timeLeft.hours).padStart(2, '0')}
                      </span>
                      <span 
                        className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-60"
                        style={{ color: banner.text_color }}
                      >
                        {language === 'fr' ? 'HRS' : 'HRS'}
                      </span>
                    </div>
                    
                    {/* Separator */}
                    <div 
                      className="h-6 md:h-8 w-px"
                      style={{ backgroundColor: `${banner.text_color}1A` }}
                    />
                    
                    {/* Minutes */}
                    <div className="text-center">
                      <span 
                        className="block text-xl md:text-2xl font-black tabular-nums"
                        style={{ color: banner.text_color }}
                      >
                        {String(timeLeft.minutes).padStart(2, '0')}
                      </span>
                      <span 
                        className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-60"
                        style={{ color: banner.text_color }}
                      >
                        {language === 'fr' ? 'MIN' : 'MIN'}
                      </span>
                    </div>
                    
                    {/* Separator */}
                    <div 
                      className="h-6 md:h-8 w-px"
                      style={{ backgroundColor: `${banner.text_color}1A` }}
                    />
                    
                    {/* Seconds */}
                    <div className="text-center">
                      <span 
                        className="block text-xl md:text-2xl font-black tabular-nums"
                        style={{ color: banner.text_color }}
                      >
                        {String(timeLeft.seconds).padStart(2, '0')}
                      </span>
                      <span 
                        className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-60"
                        style={{ color: banner.text_color }}
                      >
                        {language === 'fr' ? 'SEC' : 'SEC'}
                      </span>
                    </div>
                  </>
                ) : expirationDate && (
                  <>
                    {/* Static Date Display */}
                    {/* Day */}
                    <div className="text-center">
                      <span 
                        className="block text-xl md:text-2xl font-black tabular-nums"
                        style={{ color: banner.text_color }}
                      >
                        {format(expirationDate, 'dd')}
                      </span>
                      <span 
                        className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-60"
                        style={{ color: banner.text_color }}
                      >
                        {format(expirationDate, 'MMM', { locale: dateLocale }).toUpperCase()}
                      </span>
                    </div>
                    
                    {/* Separator */}
                    <div 
                      className="h-6 md:h-8 w-px"
                      style={{ backgroundColor: `${banner.text_color}1A` }}
                    />
                    
                    {/* Year */}
                    <div className="text-center">
                      <span 
                        className="block text-xl md:text-2xl font-black tabular-nums"
                        style={{ color: banner.text_color }}
                      >
                        {format(expirationDate, 'yyyy')}
                      </span>
                      <span 
                        className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-60"
                        style={{ color: banner.text_color }}
                      >
                        {language === 'fr' ? 'DATE LIMITE' : 'DEADLINE'}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
