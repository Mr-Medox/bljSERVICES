"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Languages, Power, PowerOff, Trophy } from "lucide-react";
import { format } from "date-fns";
import { Banner } from "@/lib/types/admin";

interface BannerDetailsModalProps {
  open: boolean;
  onClose: () => void;
  banner: Banner | null;
}

export default function BannerDetailsModal({ open, onClose, banner }: BannerDetailsModalProps) {
  if (!banner) return null;

  const PreviewTopBanner = ({ lang }: { lang: 'en' | 'fr' }) => {
    const message = lang === 'fr' ? banner.message_fr : banner.message_en;
    const linkText = lang === 'fr' ? banner.link_text_fr : banner.link_text_en;

    return (
      <div 
        className="py-3 px-4 text-center text-sm font-medium rounded-lg flex items-center justify-center gap-4"
        style={{ 
          backgroundColor: banner.background_color, 
          color: banner.text_color 
        }}
      >
        <span>{message}</span>
        {banner.link_url && linkText && (
          <a 
            href={banner.link_url}
            className="underline hover:no-underline"
            style={{ color: banner.highlight_color }}
          >
            {linkText} →
          </a>
        )}
      </div>
    );
  };

  const PreviewSectionBanner = ({ lang }: { lang: 'en' | 'fr' }) => {
    const badgePrimary = lang === 'fr' ? banner.badge_primary_fr : banner.badge_primary_en;
    const badgeSecondary = lang === 'fr' ? banner.badge_secondary_fr : banner.badge_secondary_en;
    const headingText = lang === 'fr' ? banner.heading_text_fr : banner.heading_text_en;
    const headingHighlight = lang === 'fr' ? banner.heading_highlight_fr : banner.heading_highlight_en;
    const description = lang === 'fr' ? banner.description_fr : banner.description_en;

    return (
      <div 
        className="rounded-2xl p-8 border"
        style={{ 
          backgroundColor: banner.background_color,
          borderColor: `${banner.text_color}20`
        }}
      >
        <div className="flex items-start gap-6">
          {banner.icon_type === 'trophy' && (
            <div 
              className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${banner.highlight_color}20` }}
            >
              <Trophy size={40} style={{ color: banner.highlight_color }} />
            </div>
          )}
          <div className="flex-1">
            <div className="flex gap-2 mb-3">
              {badgePrimary && (
                <Badge 
                  className="text-xs font-bold"
                  style={{ 
                    backgroundColor: banner.highlight_color,
                    color: banner.background_color
                  }}
                >
                  {badgePrimary}
                </Badge>
              )}
              {badgeSecondary && (
                <Badge 
                  className="text-xs"
                  style={{ 
                    backgroundColor: `${banner.text_color}20`,
                    color: banner.text_color
                  }}
                >
                  {badgeSecondary}
                </Badge>
              )}
            </div>
            <h3 
              className="text-2xl font-black mb-2"
              style={{ color: banner.text_color }}
            >
              {headingText}{' '}
              <span style={{ color: banner.highlight_color }}>
                {headingHighlight}
              </span>
            </h3>
            {description && (
              <p 
                className="text-sm opacity-80"
                style={{ color: banner.text_color }}
              >
                {description}
              </p>
            )}
            {banner.show_countdown && banner.expiration_date && (
              <div className="mt-4 flex gap-4">
                <div className="text-center">
                  <div 
                    className="text-3xl font-black"
                    style={{ color: banner.highlight_color }}
                  >
                    16
                  </div>
                  <div 
                    className="text-xs opacity-60"
                    style={{ color: banner.text_color }}
                  >
                    {lang === 'fr' ? 'AVR' : 'APR'}
                  </div>
                </div>
                <div className="text-center">
                  <div 
                    className="text-3xl font-black"
                    style={{ color: banner.text_color }}
                  >
                    2026
                  </div>
                  <div 
                    className="text-xs opacity-60"
                    style={{ color: banner.text_color }}
                  >
                    {lang === 'fr' ? 'DATE LIMITE' : 'DEADLINE'}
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
      <DialogContent className="max-w-3xl bg-neutral-900 border-white/10 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-white flex items-center gap-2">
            🎉 Banner Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status & Type */}
          <div className="flex items-center gap-3">
            <Badge
              variant="outline"
              className="capitalize"
            >
              <MapPin size={14} className="mr-1" />
              {banner.banner_type === 'top' ? 'Top Banner' : 'Section Banner'}
            </Badge>
            <Badge 
              className={banner.active ? 'bg-green-500 text-white' : 'bg-gray-600 text-white'}
            >
              {banner.active ? (
                <>
                  <Power size={14} className="mr-1" />
                  Active
                </>
              ) : (
                <>
                  <PowerOff size={14} className="mr-1" />
                  Inactive
                </>
              )}
            </Badge>
          </div>

          {/* Schedule */}
          {banner.end_date && (
            <div className="bg-black/30 border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-amber-400 mb-2">
                <Calendar size={16} />
                <span className="font-medium">Schedule</span>
              </div>
              <div className="space-y-2">
                {banner.start_date && (
                  <p className="text-white">
                    <span className="text-gray-400 text-sm">Starts:</span> {format(new Date(banner.start_date), 'MMMM dd, yyyy')}
                  </p>
                )}
                <p className="text-white">
                  <span className="text-gray-400 text-sm">Expires:</span> {format(new Date(banner.end_date), 'MMMM dd, yyyy')}
                </p>
                {banner.expiration_date && banner.show_countdown && (
                  <p className="text-white">
                    <span className="text-gray-400 text-sm">Countdown Until:</span> {format(new Date(banner.expiration_date), 'MMMM dd, yyyy')}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Content Details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-gray-300">
              <Languages size={16} />
              <span className="font-medium">Content</span>
            </div>

            {banner.banner_type === 'top' ? (
              <>
                {/* Top Banner Content */}
                <div className="bg-black/30 border border-white/10 rounded-xl p-4 space-y-3">
                  <Badge variant="outline" className="text-xs">English</Badge>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Message:</p>
                    <p className="text-white">{banner.message_en}</p>
                  </div>
                  {banner.link_url && (
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Link:</p>
                      <p className="text-amber-400">{banner.link_url} - {banner.link_text_en}</p>
                    </div>
                  )}
                </div>

                <div className="bg-black/30 border border-white/10 rounded-xl p-4 space-y-3">
                  <Badge variant="outline" className="text-xs">Français</Badge>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Message:</p>
                    <p className="text-white">{banner.message_fr}</p>
                  </div>
                  {banner.link_url && (
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Lien:</p>
                      <p className="text-amber-400">{banner.link_url} - {banner.link_text_fr}</p>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                {/* Section Banner Content */}
                <div className="bg-black/30 border border-white/10 rounded-xl p-4 space-y-3">
                  <Badge variant="outline" className="text-xs">English</Badge>
                  {banner.badge_primary_en && (
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Badges:</p>
                      <p className="text-white">{banner.badge_primary_en} / {banner.badge_secondary_en}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Heading:</p>
                    <p className="text-white">{banner.heading_text_en} <span className="text-amber-400 font-bold">{banner.heading_highlight_en}</span></p>
                  </div>
                  {banner.description_en && (
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Description:</p>
                      <p className="text-white text-sm">{banner.description_en}</p>
                    </div>
                  )}
                </div>

                <div className="bg-black/30 border border-white/10 rounded-xl p-4 space-y-3">
                  <Badge variant="outline" className="text-xs">Français</Badge>
                  {banner.badge_primary_fr && (
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Badges:</p>
                      <p className="text-white">{banner.badge_primary_fr} / {banner.badge_secondary_fr}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Titre:</p>
                    <p className="text-white">{banner.heading_text_fr} <span className="text-amber-400 font-bold">{banner.heading_highlight_fr}</span></p>
                  </div>
                  {banner.description_fr && (
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Description:</p>
                      <p className="text-white text-sm">{banner.description_fr}</p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Live Preview */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Live Preview</h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-400 mb-3">English Version:</p>
                {banner.banner_type === 'top' ? (
                  <PreviewTopBanner lang="en" />
                ) : (
                  <PreviewSectionBanner lang="en" />
                )}
              </div>
              
              <div>
                <p className="text-xs text-gray-400 mb-3">Version Française:</p>
                {banner.banner_type === 'top' ? (
                  <PreviewTopBanner lang="fr" />
                ) : (
                  <PreviewSectionBanner lang="fr" />
                )}
              </div>
            </div>
          </div>

          {/* Location Description */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
            <p className="text-blue-400 text-sm">
              <span className="font-bold">Display Location:</span>{' '}
              {banner.banner_type === 'top' 
                ? 'This banner appears at the top of all pages, above the navigation bar.'
                : 'This banner appears in the pricing section, above the service packs.'}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
