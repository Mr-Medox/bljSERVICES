"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Calendar, Megaphone, Eye, Trophy, Link as LinkIcon } from "lucide-react";
import { Banner } from "@/lib/types/admin";

interface BannerFormModalProps {
  open: boolean;
  onClose: () => void;
  banner?: Banner | null;
  onSave: (banner: Partial<Banner>) => void;
}

export default function BannerFormModal({ open, onClose, banner, onSave }: BannerFormModalProps) {
  const [bannerType, setBannerType] = useState<'top' | 'section'>(
    banner?.banner_type || 'top'
  );
  
  const [formData, setFormData] = useState({
    // Top Banner fields
    message_fr: banner?.message_fr || "",
    message_en: banner?.message_en || "",
    link_url: banner?.link_url || "",
    link_text_fr: banner?.link_text_fr || "",
    link_text_en: banner?.link_text_en || "",
    
    // Section Banner fields
    badge_primary_fr: banner?.badge_primary_fr || "",
    badge_primary_en: banner?.badge_primary_en || "",
    badge_secondary_fr: banner?.badge_secondary_fr || "",
    badge_secondary_en: banner?.badge_secondary_en || "",
    heading_text_fr: banner?.heading_text_fr || "",
    heading_text_en: banner?.heading_text_en || "",
    heading_highlight_fr: banner?.heading_highlight_fr || "",
    heading_highlight_en: banner?.heading_highlight_en || "",
    description_fr: banner?.description_fr || "",
    description_en: banner?.description_en || "",
    
    // Common fields
    background_color: banner?.background_color || "#000000",
    text_color: banner?.text_color || "#ffffff",
    highlight_color: banner?.highlight_color || "#f59e0b",
    dismissible: banner?.dismissible ?? true,
    animation: banner?.animation || 'slide',
    start_date: banner?.start_date ? banner.start_date.split('T')[0] : "",
    end_date: banner?.end_date ? banner.end_date.split('T')[0] : "",
    expiration_date: banner?.expiration_date ? banner.expiration_date.split('T')[0] : "",
    show_countdown: banner?.show_countdown ?? false,
    countdown_display_type: banner?.countdown_display_type || 'timer',
    icon_type: banner?.icon_type || 'trophy',
    position: banner?.position || 0,
    active: banner?.active ?? true,
  });

  const [showPreview, setShowPreview] = useState(false);

  // Character limits
  const CHAR_LIMITS = {
    message: 200,
    heading: 100,
    description: 500,
    badge: 50,
    link_text: 50,
  };

  // Helper function to get character count color
  const getCharCountColor = (current: number, max: number) => {
    const percentage = (current / max) * 100;
    if (percentage >= 100) return 'text-red-500';
    if (percentage >= 80) return 'text-amber-500';
    return 'text-gray-500';
  };

  // Update form when banner changes
  useEffect(() => {
    if (banner) {
      setBannerType(banner.banner_type);
      setFormData({
        message_fr: banner.message_fr || "",
        message_en: banner.message_en || "",
        link_url: banner.link_url || "",
        link_text_fr: banner.link_text_fr || "",
        link_text_en: banner.link_text_en || "",
        badge_primary_fr: banner.badge_primary_fr || "",
        badge_primary_en: banner.badge_primary_en || "",
        badge_secondary_fr: banner.badge_secondary_fr || "",
        badge_secondary_en: banner.badge_secondary_en || "",
        heading_text_fr: banner.heading_text_fr || "",
        heading_text_en: banner.heading_text_en || "",
        heading_highlight_fr: banner.heading_highlight_fr || "",
        heading_highlight_en: banner.heading_highlight_en || "",
        description_fr: banner.description_fr || "",
        description_en: banner.description_en || "",
        background_color: banner.background_color || "#000000",
        text_color: banner.text_color || "#ffffff",
        highlight_color: banner.highlight_color || "#f59e0b",
        dismissible: banner.dismissible ?? true,
        animation: banner.animation || 'slide',
        start_date: banner.start_date ? banner.start_date.split('T')[0] : "",
        end_date: banner.end_date ? banner.end_date.split('T')[0] : "",
        expiration_date: banner.expiration_date ? banner.expiration_date.split('T')[0] : "",
        show_countdown: banner.show_countdown ?? false,
        countdown_display_type: banner.countdown_display_type || 'timer',
        icon_type: banner.icon_type || 'trophy',
        position: banner.position || 0,
        active: banner.active ?? true,
      });
    }
  }, [banner]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const bannerData: Partial<Banner> = {
      banner_type: bannerType,
      position: formData.position,
      background_color: formData.background_color,
      text_color: formData.text_color,
      highlight_color: formData.highlight_color,
      dismissible: formData.dismissible,
      animation: formData.animation as 'slide' | 'fade' | 'none',
      start_date: formData.start_date ? `${formData.start_date}T00:00:00Z` : undefined,
      end_date: formData.end_date ? `${formData.end_date}T23:59:59Z` : undefined,
      expiration_date: bannerType === 'section' && formData.expiration_date 
        ? `${formData.expiration_date}T23:59:59Z` 
        : (formData.end_date ? `${formData.end_date}T23:59:59Z` : undefined),
      show_countdown: formData.show_countdown,
      countdown_display_type: formData.countdown_display_type as 'timer' | 'date',
      icon_type: formData.icon_type as 'trophy' | 'none' | 'custom',
      active: formData.active,
    };

    if (bannerType === 'top') {
      bannerData.message_fr = formData.message_fr;
      bannerData.message_en = formData.message_en;
      bannerData.link_url = formData.link_url;
      bannerData.link_text_fr = formData.link_text_fr;
      bannerData.link_text_en = formData.link_text_en;
    } else {
      bannerData.badge_primary_fr = formData.badge_primary_fr;
      bannerData.badge_primary_en = formData.badge_primary_en;
      bannerData.badge_secondary_fr = formData.badge_secondary_fr;
      bannerData.badge_secondary_en = formData.badge_secondary_en;
      bannerData.heading_text_fr = formData.heading_text_fr;
      bannerData.heading_text_en = formData.heading_text_en;
      bannerData.heading_highlight_fr = formData.heading_highlight_fr;
      bannerData.heading_highlight_en = formData.heading_highlight_en;
      bannerData.description_fr = formData.description_fr;
      bannerData.description_en = formData.description_en;
      bannerData.message_fr = `${formData.heading_text_fr} ${formData.heading_highlight_fr}`;
      bannerData.message_en = `${formData.heading_text_en} ${formData.heading_highlight_en}`;
    }

    onSave(bannerData);
    onClose();
  };

  const PreviewTopBanner = ({ lang }: { lang: 'en' | 'fr' }) => {
    const message = lang === 'fr' ? formData.message_fr : formData.message_en;
    const linkText = lang === 'fr' ? formData.link_text_fr : formData.link_text_en;

    return (
      <div 
        className="py-2 px-4 text-center text-sm font-medium flex items-center justify-center gap-4"
        style={{ 
          backgroundColor: formData.background_color, 
          color: formData.text_color 
        }}
      >
        <span>{message}</span>
        {formData.link_url && linkText && (
          <a 
            href={formData.link_url}
            className="underline hover:no-underline"
            style={{ color: formData.highlight_color }}
          >
            {linkText} →
          </a>
        )}
      </div>
    );
  };

  const PreviewSectionBanner = ({ lang }: { lang: 'en' | 'fr' }) => {
    const badgePrimary = lang === 'fr' ? formData.badge_primary_fr : formData.badge_primary_en;
    const badgeSecondary = lang === 'fr' ? formData.badge_secondary_fr : formData.badge_secondary_en;
    const headingText = lang === 'fr' ? formData.heading_text_fr : formData.heading_text_en;
    const headingHighlight = lang === 'fr' ? formData.heading_highlight_fr : formData.heading_highlight_en;
    const description = lang === 'fr' ? formData.description_fr : formData.description_en;

    return (
      <div className="relative group">
        {/* Gradient Glow Border */}
        <div 
          className="absolute -inset-1 rounded-2xl blur-lg opacity-50"
          style={{
            background: `linear-gradient(to right, ${formData.highlight_color}33, ${formData.highlight_color}4D, ${formData.highlight_color}33)`
          }}
        />
        
        {/* Main Container */}
        <div 
          className="relative rounded-2xl p-6 border overflow-hidden"
          style={{ 
            backgroundColor: `${formData.background_color}80`,
            borderColor: `${formData.text_color}1A`
          }}
        >
          {/* Background Accents */}
          <div 
            className="absolute top-0 left-0 w-32 h-32 rounded-full blur-[60px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{ backgroundColor: `${formData.highlight_color}0D` }}
          />
          <div 
            className="absolute bottom-0 right-0 w-32 h-32 rounded-full blur-[60px] translate-x-1/2 translate-y-1/2 pointer-events-none"
            style={{ backgroundColor: `${formData.highlight_color}0D` }}
          />

          <div className="relative z-10 flex items-center justify-between gap-6">
            {/* Left: Icon + Content */}
            <div className="flex items-center gap-4 flex-1">
              {formData.icon_type === 'trophy' && (
                <div className="relative flex-shrink-0">
                  <div 
                    className="w-16 h-16 rounded-2xl overflow-hidden rotate-3"
                    style={{ 
                      backgroundColor: `${formData.highlight_color}1A`,
                      boxShadow: `0 8px 24px ${formData.highlight_color}4D`
                    }}
                  >
                    <img 
                      src="/premium_promo_icon.png" 
                      alt="Premium Promo" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div 
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: formData.text_color }}
                  >
                    <span 
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: formData.highlight_color }}
                    />
                  </div>
                </div>
              )}
              
              <div className="space-y-1.5 flex-1">
                {/* Badges */}
                {(badgePrimary || badgeSecondary) && (
                  <div className="flex gap-2 flex-wrap">
                    {badgePrimary && (
                      <span 
                        className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-[0.15em]"
                        style={{ 
                          backgroundColor: formData.highlight_color,
                          color: formData.background_color
                        }}
                      >
                        {badgePrimary}
                      </span>
                    )}
                    {badgeSecondary && (
                      <span 
                        className="px-2.5 py-0.5 rounded-full text-[9px] font-medium uppercase tracking-wider"
                        style={{ 
                          backgroundColor: `${formData.text_color}33`,
                          color: formData.text_color
                        }}
                      >
                        {badgeSecondary}
                      </span>
                    )}
                  </div>
                )}
                
                {/* Heading */}
                <h3 
                  className="text-lg font-black tracking-tight leading-tight"
                  style={{ color: formData.text_color }}
                >
                  {headingText}{' '}
                  <span style={{ color: formData.highlight_color }}>
                    {headingHighlight}
                  </span>
                </h3>
                
                {/* Description */}
                {description && (
                  <p 
                    className="text-xs opacity-80 leading-relaxed"
                    style={{ color: formData.text_color }}
                  >
                    {description}
                  </p>
                )}
              </div>
            </div>

            {/* Right: Timer */}
            {formData.show_countdown && formData.expiration_date && (
              <div className="flex-shrink-0">
                <div 
                  className="rounded-xl p-3 flex items-center gap-3"
                  style={{ 
                    backgroundColor: `${formData.text_color}0D`,
                    borderWidth: '1px',
                    borderColor: `${formData.text_color}1A`
                  }}
                >
                  <div className="text-center">
                    <span 
                      className="block text-xl font-black tabular-nums"
                      style={{ color: formData.highlight_color }}
                    >
                      43
                    </span>
                    <span 
                      className="text-[9px] font-bold uppercase tracking-widest opacity-60"
                      style={{ color: formData.text_color }}
                    >
                      {lang === 'fr' ? 'JOURS' : 'DAYS'}
                    </span>
                  </div>
                  <div 
                    className="h-6 w-px"
                    style={{ backgroundColor: `${formData.text_color}1A` }}
                  />
                  <div className="text-center">
                    <span 
                      className="block text-xl font-black tabular-nums"
                      style={{ color: formData.text_color }}
                    >
                      05
                    </span>
                    <span 
                      className="text-[9px] font-bold uppercase tracking-widest opacity-60"
                      style={{ color: formData.text_color }}
                    >
                      HRS
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl bg-neutral-900 border-white/10 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-white flex items-center gap-2">
            <Megaphone className="text-amber-500" size={24} />
            {banner ? 'Edit Banner' : 'Create Banner'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Banner Type Selection */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-300">Banner Type</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setBannerType('top')}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  bannerType === 'top'
                    ? 'border-amber-500 bg-amber-500/10'
                    : 'border-white/10 bg-black/30 hover:border-white/20'
                }`}
              >
                <Badge className="bg-amber-500 text-black mb-2">Top Banner</Badge>
                <p className="text-xs text-gray-400">Appears above the navbar - simple message with link</p>
              </button>
              <button
                type="button"
                onClick={() => setBannerType('section')}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  bannerType === 'section'
                    ? 'border-amber-500 bg-amber-500/10'
                    : 'border-white/10 bg-black/30 hover:border-white/20'
                }`}
              >
                <Badge className="bg-blue-500 text-white mb-2">Section Banner</Badge>
                <p className="text-xs text-gray-400">Appears above pricing section - rich promotional content</p>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Left Column - Form Fields */}
            <div className="space-y-6">
              {bannerType === 'top' ? (
                <>
                  {/* Top Banner Fields */}
                  <div className="space-y-4">
                    <label className="text-sm font-medium text-gray-300">Message</label>
                    <div className="space-y-3">
                      <div>
                        <Input
                          placeholder="OFFER -40% NORMAL PACKS BEFORE 16/06/2026"
                          value={formData.message_en}
                          onChange={(e) => setFormData({ ...formData, message_en: e.target.value })}
                          className="bg-black/50 border-white/10 text-white"
                          required
                          maxLength={CHAR_LIMITS.message}
                        />
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-500">English</span>
                          <span className={`text-xs ${getCharCountColor(formData.message_en.length, CHAR_LIMITS.message)}`}>
                            {formData.message_en.length}/{CHAR_LIMITS.message}
                          </span>
                        </div>
                      </div>
                      <div>
                        <Input
                          placeholder="OFFRE -40% PACKS NORMAL AVANT LE 16/06/2026"
                          value={formData.message_fr}
                          onChange={(e) => setFormData({ ...formData, message_fr: e.target.value })}
                          className="bg-black/50 border-white/10 text-white"
                          required
                          maxLength={CHAR_LIMITS.message}
                        />
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-500">Français</span>
                          <span className={`text-xs ${getCharCountColor(formData.message_fr.length, CHAR_LIMITS.message)}`}>
                            {formData.message_fr.length}/{CHAR_LIMITS.message}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                      <LinkIcon size={16} className="text-amber-500" />
                      Link (Optional)
                    </label>
                    <div className="space-y-3">
                      <Input
                        placeholder="#pricing"
                        value={formData.link_url}
                        onChange={(e) => setFormData({ ...formData, link_url: e.target.value })}
                        className="bg-black/50 border-white/10 text-white"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Input
                            placeholder="LEARN MORE"
                            value={formData.link_text_en}
                            onChange={(e) => setFormData({ ...formData, link_text_en: e.target.value })}
                            className="bg-black/50 border-white/10 text-white text-sm"
                            maxLength={CHAR_LIMITS.link_text}
                          />
                          <span className={`text-xs ${getCharCountColor(formData.link_text_en.length, CHAR_LIMITS.link_text)}`}>
                            {formData.link_text_en.length}/{CHAR_LIMITS.link_text}
                          </span>
                        </div>
                        <div>
                          <Input
                            placeholder="EN SAVOIR PLUS"
                            value={formData.link_text_fr}
                            onChange={(e) => setFormData({ ...formData, link_text_fr: e.target.value })}
                            className="bg-black/50 border-white/10 text-white text-sm"
                            maxLength={CHAR_LIMITS.link_text}
                          />
                          <span className={`text-xs ${getCharCountColor(formData.link_text_fr.length, CHAR_LIMITS.link_text)}`}>
                            {formData.link_text_fr.length}/{CHAR_LIMITS.link_text}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Section Banner Fields */}
                  <div className="space-y-4">
                    <label className="text-sm font-medium text-gray-300">Badges</label>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Input
                          placeholder="LIMITED OFFER"
                          value={formData.badge_primary_en}
                          onChange={(e) => setFormData({ ...formData, badge_primary_en: e.target.value })}
                          className="bg-black/50 border-white/10 text-white text-sm"
                          maxLength={CHAR_LIMITS.badge}
                        />
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-500">Primary (EN)</span>
                          <span className={`text-xs ${getCharCountColor(formData.badge_primary_en.length, CHAR_LIMITS.badge)}`}>
                            {formData.badge_primary_en.length}/{CHAR_LIMITS.badge}
                          </span>
                        </div>
                      </div>
                      <div>
                        <Input
                          placeholder="OFFRE LIMITÉE"
                          value={formData.badge_primary_fr}
                          onChange={(e) => setFormData({ ...formData, badge_primary_fr: e.target.value })}
                          className="bg-black/50 border-white/10 text-white text-sm"
                          maxLength={CHAR_LIMITS.badge}
                        />
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-500">Primary (FR)</span>
                          <span className={`text-xs ${getCharCountColor(formData.badge_primary_fr.length, CHAR_LIMITS.badge)}`}>
                            {formData.badge_primary_fr.length}/{CHAR_LIMITS.badge}
                          </span>
                        </div>
                      </div>
                      <div>
                        <Input
                          placeholder="EXPIRES SOON"
                          value={formData.badge_secondary_en}
                          onChange={(e) => setFormData({ ...formData, badge_secondary_en: e.target.value })}
                          className="bg-black/50 border-white/10 text-white text-sm"
                          maxLength={CHAR_LIMITS.badge}
                        />
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-500">Secondary (EN)</span>
                          <span className={`text-xs ${getCharCountColor(formData.badge_secondary_en.length, CHAR_LIMITS.badge)}`}>
                            {formData.badge_secondary_en.length}/{CHAR_LIMITS.badge}
                          </span>
                        </div>
                      </div>
                      <div>
                        <Input
                          placeholder="EXPIRE BIENTÔT"
                          value={formData.badge_secondary_fr}
                          onChange={(e) => setFormData({ ...formData, badge_secondary_fr: e.target.value })}
                          className="bg-black/50 border-white/10 text-white text-sm"
                          maxLength={CHAR_LIMITS.badge}
                        />
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-500">Secondary (FR)</span>
                          <span className={`text-xs ${getCharCountColor(formData.badge_secondary_fr.length, CHAR_LIMITS.badge)}`}>
                            {formData.badge_secondary_fr.length}/{CHAR_LIMITS.badge}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-medium text-gray-300">Heading</label>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Input
                            placeholder="Celebrate your growth"
                            value={formData.heading_text_en}
                            onChange={(e) => setFormData({ ...formData, heading_text_en: e.target.value })}
                            className="bg-black/50 border-white/10 text-white"
                            required
                            maxLength={CHAR_LIMITS.heading}
                          />
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-xs text-gray-500">Text (EN)</span>
                            <span className={`text-xs ${getCharCountColor(formData.heading_text_en.length, CHAR_LIMITS.heading)}`}>
                              {formData.heading_text_en.length}/{CHAR_LIMITS.heading}
                            </span>
                          </div>
                        </div>
                        <div>
                          <Input
                            placeholder="Célébrez votre croissance"
                            value={formData.heading_text_fr}
                            onChange={(e) => setFormData({ ...formData, heading_text_fr: e.target.value })}
                            className="bg-black/50 border-white/10 text-white"
                            required
                            maxLength={CHAR_LIMITS.heading}
                          />
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-xs text-gray-500">Text (FR)</span>
                            <span className={`text-xs ${getCharCountColor(formData.heading_text_fr.length, CHAR_LIMITS.heading)}`}>
                              {formData.heading_text_fr.length}/{CHAR_LIMITS.heading}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Input
                            placeholder="-40% on Normal Packs"
                            value={formData.heading_highlight_en}
                            onChange={(e) => setFormData({ ...formData, heading_highlight_en: e.target.value })}
                            className="bg-black/50 border-white/10 text-white"
                            required
                            maxLength={CHAR_LIMITS.heading}
                          />
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-xs text-gray-500">Highlight (EN)</span>
                            <span className={`text-xs ${getCharCountColor(formData.heading_highlight_en.length, CHAR_LIMITS.heading)}`}>
                              {formData.heading_highlight_en.length}/{CHAR_LIMITS.heading}
                            </span>
                          </div>
                        </div>
                        <div>
                          <Input
                            placeholder="-40% sur les Packs Normal"
                            value={formData.heading_highlight_fr}
                            onChange={(e) => setFormData({ ...formData, heading_highlight_fr: e.target.value })}
                            className="bg-black/50 border-white/10 text-white"
                            required
                            maxLength={CHAR_LIMITS.heading}
                          />
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-xs text-gray-500">Highlight (FR)</span>
                            <span className={`text-xs ${getCharCountColor(formData.heading_highlight_fr.length, CHAR_LIMITS.heading)}`}>
                              {formData.heading_highlight_fr.length}/{CHAR_LIMITS.heading}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-medium text-gray-300">Description</label>
                    <div className="space-y-3">
                      <div>
                        <Textarea
                          placeholder="Take advantage of our exceptional promotional rates..."
                          value={formData.description_en}
                          onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                          className="bg-black/50 border-white/10 text-white min-h-[80px]"
                          rows={3}
                          maxLength={CHAR_LIMITS.description}
                        />
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-500">English</span>
                          <span className={`text-xs ${getCharCountColor(formData.description_en.length, CHAR_LIMITS.description)}`}>
                            {formData.description_en.length}/{CHAR_LIMITS.description}
                          </span>
                        </div>
                      </div>
                      <div>
                        <Textarea
                          placeholder="Profitez de nos tarifs promotionnels exceptionnels..."
                          value={formData.description_fr}
                          onChange={(e) => setFormData({ ...formData, description_fr: e.target.value })}
                          className="bg-black/50 border-white/10 text-white min-h-[80px]"
                          rows={3}
                          maxLength={CHAR_LIMITS.description}
                        />
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-500">Français</span>
                          <span className={`text-xs ${getCharCountColor(formData.description_fr.length, CHAR_LIMITS.description)}`}>
                            {formData.description_fr.length}/{CHAR_LIMITS.description}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300">Icon</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['trophy', 'none'] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, icon_type: type })}
                          className={`p-3 rounded-lg border-2 transition-all text-center ${
                            formData.icon_type === type
                              ? 'border-amber-500 bg-amber-500/10'
                              : 'border-white/10 bg-black/30 hover:border-white/20'
                          }`}
                        >
                          {type === 'trophy' ? <Trophy size={20} className="mx-auto" /> : <span className="text-xs">None</span>}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-3 rounded-xl bg-black/30 border border-white/10 cursor-pointer hover:border-white/20 transition-colors">
                      <input
                        type="checkbox"
                        checked={formData.show_countdown}
                        onChange={(e) => setFormData({ ...formData, show_countdown: e.target.checked })}
                        className="w-4 h-4 rounded border-white/20 bg-black/50 text-amber-500 focus:ring-amber-500"
                      />
                      <span className="text-sm text-white">Show Countdown</span>
                    </label>
                    
                    {formData.show_countdown && (
                      <div className="space-y-2 pl-7">
                        <label className="text-xs font-medium text-gray-400">Display Type</label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, countdown_display_type: 'timer' })}
                            className={`p-2 rounded-lg border-2 transition-all text-xs ${
                              formData.countdown_display_type === 'timer'
                                ? 'border-amber-500 bg-amber-500/10 text-white'
                                : 'border-white/10 bg-black/30 text-gray-400 hover:border-white/20'
                            }`}
                          >
                            ⏱️ Timer
                            <div className="text-[10px] opacity-60 mt-1">43 JOURS | 5 HRS</div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, countdown_display_type: 'date' })}
                            className={`p-2 rounded-lg border-2 transition-all text-xs ${
                              formData.countdown_display_type === 'date'
                                ? 'border-amber-500 bg-amber-500/10 text-white'
                                : 'border-white/10 bg-black/30 text-gray-400 hover:border-white/20'
                            }`}
                          >
                            📅 Date
                            <div className="text-[10px] opacity-60 mt-1">16 AVR | 2026</div>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* Date Range */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <Calendar size={16} className="text-amber-500" />
                  Schedule
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Input
                      type="date"
                      value={formData.start_date}
                      onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                      className="bg-black/50 border-white/10 text-white text-sm"
                    />
                    <span className="text-xs text-gray-500 mt-1">Start Date</span>
                  </div>
                  <div>
                    <Input
                      type="date"
                      value={formData.end_date}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                      className="bg-black/50 border-white/10 text-white text-sm"
                    />
                    <span className="text-xs text-gray-500 mt-1">End Date</span>
                  </div>
                </div>
                {bannerType === 'section' && (
                  <div>
                    <Input
                      type="date"
                      value={formData.expiration_date}
                      onChange={(e) => setFormData({ ...formData, expiration_date: e.target.value })}
                      className="bg-black/50 border-white/10 text-white text-sm"
                    />
                    <span className="text-xs text-gray-500 mt-1">Expiration Date (for countdown)</span>
                  </div>
                )}
              </div>

              {/* Active Status */}
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-4 rounded-xl bg-black/30 border border-white/10 cursor-pointer hover:border-white/20 transition-colors">
                  <input
                    type="checkbox"
                    checked={formData.active}
                    onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                    className="w-5 h-5 rounded border-white/20 bg-black/50 text-green-500 focus:ring-green-500"
                  />
                  <div>
                    <span className="text-white font-medium">Activate Banner</span>
                    <p className="text-xs text-gray-400 mt-1">Banner will be visible to customers immediately</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Right Column - Live Preview */}
            <div className="space-y-4">
              <div className="sticky top-4">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Eye size={16} className="text-amber-500" />
                    Live Preview
                  </label>
                </div>

                <div className="space-y-4 p-4 bg-black/30 rounded-xl border border-white/10">
                  <div>
                    <p className="text-xs text-gray-400 mb-2">English Preview:</p>
                    {bannerType === 'top' ? (
                      <PreviewTopBanner lang="en" />
                    ) : (
                      <PreviewSectionBanner lang="en" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-2">French Preview:</p>
                    {bannerType === 'top' ? (
                      <PreviewTopBanner lang="fr" />
                    ) : (
                      <PreviewSectionBanner lang="fr" />
                    )}
                  </div>
                </div>

                <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                  <p className="text-xs text-amber-200">
                    💡 Preview updates in real-time as you type
                  </p>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-white/10 text-white hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-amber-500 text-black hover:bg-amber-600 font-bold"
            >
              {banner ? 'Update Banner' : 'Create Banner'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
