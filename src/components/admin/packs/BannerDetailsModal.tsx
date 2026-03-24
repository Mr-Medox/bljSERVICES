"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Languages, Power, PowerOff } from "lucide-react";
import { format } from "date-fns";
import { Banner } from "@/lib/types/admin";

interface BannerDetailsModalProps {
  open: boolean;
  onClose: () => void;
  banner: Banner | null;
}

export default function BannerDetailsModal({ open, onClose, banner }: BannerDetailsModalProps) {
  if (!banner) return null;

  const PreviewBanner = ({ lang }: { lang: 'en' | 'fr' }) => {
    const message = lang === 'fr' ? banner.content.fr.message : banner.content.en.message;
    const highlight = lang === 'fr' ? banner.content.fr.highlight : banner.content.en.highlight;

    if (banner.location === 'top') {
      return (
        <div 
          className="py-3 px-4 text-center text-sm font-medium rounded-lg"
          style={{ 
            backgroundColor: banner.styling.backgroundColor, 
            color: banner.styling.textColor 
          }}
        >
          {message} <span className="font-black" style={{ color: banner.styling.highlightColor }}>{highlight}</span>
        </div>
      );
    } else {
      return (
        <div className="bg-neutral-900/50 backdrop-blur-2xl border border-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🎉</span>
            </div>
            <div>
              <h3 className="text-xl font-black" style={{ color: banner.styling.textColor }}>
                {message} <span style={{ color: banner.styling.highlightColor }}>{highlight}</span>
              </h3>
              <p className="text-gray-400 text-sm mt-1">Limited time offer</p>
            </div>
          </div>
        </div>
      );
    }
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
          {/* Status & Location */}
          <div className="flex items-center gap-3">
            <Badge
              variant="outline"
              className="capitalize"
            >
              <MapPin size={14} className="mr-1" />
              {banner.location === 'top' ? 'Top Banner' : 'Pricing Banner'}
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

          {/* Expiry Date */}
          {banner.schedule.endDate && (
            <div className="bg-black/30 border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-amber-400 mb-2">
                <Calendar size={16} />
                <span className="font-medium">Schedule</span>
              </div>
              <div className="space-y-2">
                {banner.schedule.startDate && (
                  <p className="text-white">
                    <span className="text-gray-400 text-sm">Starts:</span> {format(new Date(banner.schedule.startDate), 'MMMM dd, yyyy')}
                  </p>
                )}
                <p className="text-white">
                  <span className="text-gray-400 text-sm">Expires:</span> {format(new Date(banner.schedule.endDate), 'MMMM dd, yyyy')}
                </p>
              </div>
            </div>
          )}

          {/* Content Details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-gray-300">
              <Languages size={16} />
              <span className="font-medium">Content</span>
            </div>

            {/* English Content */}
            <div className="bg-black/30 border border-white/10 rounded-xl p-4 space-y-3">
              <Badge variant="outline" className="text-xs">English</Badge>
              <div>
                <p className="text-xs text-gray-400 mb-1">Main Message:</p>
                <p className="text-white">{banner.content.en.message}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Highlight:</p>
                <p className="text-amber-400 font-bold">{banner.content.en.highlight}</p>
              </div>
            </div>

            {/* French Content */}
            <div className="bg-black/30 border border-white/10 rounded-xl p-4 space-y-3">
              <Badge variant="outline" className="text-xs">Français</Badge>
              <div>
                <p className="text-xs text-gray-400 mb-1">Message Principal:</p>
                <p className="text-white">{banner.content.fr.message}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Mise en évidence:</p>
                <p className="text-amber-400 font-bold">{banner.content.fr.highlight}</p>
              </div>
            </div>
          </div>

          {/* Live Preview */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Live Preview</h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-400 mb-3">English Version:</p>
                <PreviewBanner lang="en" />
              </div>
              
              <div>
                <p className="text-xs text-gray-400 mb-3">Version Française:</p>
                <PreviewBanner lang="fr" />
              </div>
            </div>
          </div>

          {/* Location Description */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
            <p className="text-blue-400 text-sm">
              <span className="font-bold">Display Location:</span>{' '}
              {banner.location === 'top' 
                ? 'This banner appears at the top of all pages, above the navigation bar.'
                : 'This banner appears in the pricing section, above the service packs.'}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
