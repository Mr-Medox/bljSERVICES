"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar, Megaphone, Eye } from "lucide-react";

interface BannerData {
  id: string;
  location: 'top' | 'pricing';
  message: string;
  messageFr: string;
  highlight: string;
  highlightFr: string;
  active: boolean;
  expiryDate: string;
}

interface BannerFormModalProps {
  open: boolean;
  onClose: () => void;
  banner?: BannerData | null;
  onSave: (banner: BannerData) => void;
}

export default function BannerFormModal({ open, onClose, banner, onSave }: BannerFormModalProps) {
  const [formData, setFormData] = useState({
    location: banner?.location || 'top',
    message: banner?.message || "",
    messageFr: banner?.messageFr || "",
    highlight: banner?.highlight || "",
    highlightFr: banner?.highlightFr || "",
    expiryDate: banner?.expiryDate ? banner.expiryDate.split('T')[0] : "",
    active: banner?.active ?? true,
  });

  const [showPreview, setShowPreview] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const bannerData: BannerData = {
      id: banner?.id || `banner-${Date.now()}`,
      location: formData.location as 'top' | 'pricing',
      message: formData.message,
      messageFr: formData.messageFr,
      highlight: formData.highlight,
      highlightFr: formData.highlightFr,
      expiryDate: `${formData.expiryDate}T23:59:59Z`,
      active: formData.active,
    };

    onSave(bannerData);
    onClose();
  };

  const PreviewBanner = ({ lang }: { lang: 'en' | 'fr' }) => {
    const message = lang === 'fr' ? formData.messageFr : formData.message;
    const highlight = lang === 'fr' ? formData.highlightFr : formData.highlight;

    if (formData.location === 'top') {
      return (
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-black py-2 px-4 text-center text-sm font-medium">
          {message} <span className="font-black">{highlight}</span>
        </div>
      );
    } else {
      return (
        <div className="bg-neutral-900/50 backdrop-blur-2xl border border-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 flex items-center justify-center">
              <span className="text-2xl">🎉</span>
            </div>
            <div>
              <h3 className="text-xl font-black text-white">
                {message} <span className="text-amber-500">{highlight}</span>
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
            <Megaphone className="text-amber-500" size={24} />
            {banner ? 'Edit Banner' : 'Create Banner'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Banner Location */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-300">Banner Location</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, location: 'top' })}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  formData.location === 'top'
                    ? 'border-amber-500 bg-amber-500/10'
                    : 'border-white/10 bg-black/30 hover:border-white/20'
                }`}
              >
                <Badge className="bg-amber-500 text-black mb-2">Top Banner</Badge>
                <p className="text-xs text-gray-400">Appears above the navbar on all pages</p>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, location: 'pricing' })}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  formData.location === 'pricing'
                    ? 'border-amber-500 bg-amber-500/10'
                    : 'border-white/10 bg-black/30 hover:border-white/20'
                }`}
              >
                <Badge className="bg-blue-500 text-white mb-2">Pricing Banner</Badge>
                <p className="text-xs text-gray-400">Appears in the pricing section</p>
              </button>
            </div>
          </div>

          {/* Main Message */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-300">Main Message</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Input
                  placeholder="Limited Offer: Up to"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-black/50 border-white/10 text-white"
                  required
                />
                <span className="text-xs text-gray-500 mt-1">English</span>
              </div>
              <div>
                <Input
                  placeholder="Offre Limitée: Jusqu'à"
                  value={formData.messageFr}
                  onChange={(e) => setFormData({ ...formData, messageFr: e.target.value })}
                  className="bg-black/50 border-white/10 text-white"
                  required
                />
                <span className="text-xs text-gray-500 mt-1">Français</span>
              </div>
            </div>
          </div>

          {/* Highlight Text */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-300">Highlight Text (e.g., discount)</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Input
                  placeholder="-40% on Normal Packs"
                  value={formData.highlight}
                  onChange={(e) => setFormData({ ...formData, highlight: e.target.value })}
                  className="bg-black/50 border-white/10 text-white"
                  required
                />
                <span className="text-xs text-gray-500 mt-1">English</span>
              </div>
              <div>
                <Input
                  placeholder="-40% sur les Packs Normal"
                  value={formData.highlightFr}
                  onChange={(e) => setFormData({ ...formData, highlightFr: e.target.value })}
                  className="bg-black/50 border-white/10 text-white"
                  required
                />
                <span className="text-xs text-gray-500 mt-1">Français</span>
              </div>
            </div>
          </div>

          {/* Expiry Date */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <Calendar size={16} className="text-amber-500" />
              Expiry Date
            </label>
            <Input
              type="date"
              value={formData.expiryDate}
              onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
              className="bg-black/50 border-white/10 text-white"
              required
            />
          </div>

          {/* Preview Toggle */}
          <div className="space-y-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowPreview(!showPreview)}
              className="w-full border-white/10 text-white hover:bg-white/10"
            >
              <Eye size={16} className="mr-2" />
              {showPreview ? 'Hide Preview' : 'Show Preview'}
            </Button>

            {showPreview && (
              <div className="space-y-4 p-4 bg-black/30 rounded-xl border border-white/10">
                <div>
                  <p className="text-xs text-gray-400 mb-2">English Preview:</p>
                  <PreviewBanner lang="en" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-2">French Preview:</p>
                  <PreviewBanner lang="fr" />
                </div>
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
