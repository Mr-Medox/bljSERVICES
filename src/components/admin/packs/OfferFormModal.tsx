"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar, Percent, Target, Tag } from "lucide-react";
import { Offer } from "@/lib/types/admin";

interface OfferFormModalProps {
  open: boolean;
  onClose: () => void;
  offer?: Offer | null;
  onSave: (offer: Partial<Offer>) => void;
}

export default function OfferFormModal({ open, onClose, offer, onSave }: OfferFormModalProps) {
  const [formData, setFormData] = useState({
    titleEn: offer?.title.en || "",
    titleFr: offer?.title.fr || "",
    descriptionEn: offer?.description.en || "",
    descriptionFr: offer?.description.fr || "",
    discountValue: offer?.discountValue || 0,
    scope: offer?.scope || "plan",
    validUntil: offer?.validUntil ? offer.validUntil.split('T')[0] : "",
    showTopBanner: offer?.showTopBanner ?? true,
    showPricingBanner: offer?.showPricingBanner ?? true,
    active: offer?.active ?? true,
  });

  useEffect(() => {
    if (offer) {
      setFormData({
        titleEn: offer.title.en || "",
        titleFr: offer.title.fr || "",
        descriptionEn: offer.description.en || "",
        descriptionFr: offer.description.fr || "",
        discountValue: offer.discountValue || 0,
        scope: offer.scope || "plan",
        validUntil: offer.validUntil ? offer.validUntil.split('T')[0] : "",
        showTopBanner: offer.showTopBanner ?? true,
        showPricingBanner: offer.showPricingBanner ?? true,
        active: offer.active ?? true,
      });
    } else {
      setFormData({
        titleEn: "",
        titleFr: "",
        descriptionEn: "",
        descriptionFr: "",
        discountValue: 0,
        scope: "plan",
        validUntil: "",
        showTopBanner: true,
        showPricingBanner: true,
        active: true,
      });
    }
  }, [offer]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const offerData: Partial<Offer> = {
      id: offer?.id || `offer-${Date.now()}`,
      title: {
        en: formData.titleEn,
        fr: formData.titleFr,
      },
      description: {
        en: formData.descriptionEn,
        fr: formData.descriptionFr,
      },
      discountType: 'percentage',
      discountValue: formData.discountValue,
      discountPercent: formData.discountValue,
      scope: formData.scope as any,
      targetIds: formData.scope === 'plan' ? ['Pack Normal'] : [],
      endDate: formData.validUntil ? `${formData.validUntil}T23:59:59Z` : undefined,
      validUntil: formData.validUntil ? `${formData.validUntil}T23:59:59Z` : "",
      showTopBanner: formData.showTopBanner,
      showPricingBanner: formData.showPricingBanner,
      badgeText: {
        en: `-${formData.discountValue}%`,
        fr: `-${formData.discountValue}%`,
      },
      badgeColor: '#f59e0b',
      active: formData.active,
      priority: 1,
      createdAt: offer?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSave(offerData);
    onClose();
  };

  const scopeOptions: Array<{ value: "global" | "service" | "pack" | "plan"; label: string; icon: string; color: string }> = [
    { value: 'global', label: 'All Packs', icon: '🌐', color: 'bg-purple-500' },
    { value: 'service', label: 'Service Category', icon: '📁', color: 'bg-blue-500' },
    { value: 'pack', label: 'Specific Pack', icon: '📦', color: 'bg-green-500' },
    { value: 'plan', label: 'Specific Plan', icon: '🎯', color: 'bg-amber-500' },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-neutral-900 border-white/10 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-white flex items-center gap-2">
            <Tag className="text-amber-500" size={24} />
            {offer ? 'Edit Offer' : 'Create New Offer'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-300">Offer Title</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Input
                  placeholder="English title"
                  value={formData.titleEn}
                  onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                  className="bg-black/50 border-white/10 text-white"
                  required
                />
                <span className="text-xs text-gray-500 mt-1">English</span>
              </div>
              <div>
                <Input
                  placeholder="Titre français"
                  value={formData.titleFr}
                  onChange={(e) => setFormData({ ...formData, titleFr: e.target.value })}
                  className="bg-black/50 border-white/10 text-white"
                  required
                />
                <span className="text-xs text-gray-500 mt-1">Français</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-300">Description</label>
            <div className="grid grid-cols-2 gap-4">
              <textarea
                placeholder="English description"
                value={formData.descriptionEn}
                onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                className="bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-white/30 transition-colors min-h-[80px]"
                required
              />
              <textarea
                placeholder="Description française"
                value={formData.descriptionFr}
                onChange={(e) => setFormData({ ...formData, descriptionFr: e.target.value })}
                className="bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-white/30 transition-colors min-h-[80px]"
                required
              />
            </div>
          </div>

          {/* Discount Value */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <Percent size={16} className="text-amber-500" />
              Discount Percentage
            </label>
            <div className="relative">
              <Input
                type="number"
                min="0"
                max="100"
                value={formData.discountValue}
                onChange={(e) => setFormData({ ...formData, discountValue: parseInt(e.target.value) || 0 })}
                className="bg-black/50 border-white/10 text-white text-2xl font-bold text-center"
                required
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-500 text-2xl font-bold">%</span>
            </div>
          </div>

          {/* Scope Selection */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <Target size={16} className="text-amber-500" />
              Offer Scope
            </label>
            <div className="grid grid-cols-2 gap-3">
              {scopeOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, scope: option.value })}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.scope === option.value
                      ? 'border-amber-500 bg-amber-500/10'
                      : 'border-white/10 bg-black/30 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{option.icon}</span>
                    <div className="text-left">
                      <div className="text-white font-medium text-sm">{option.label}</div>
                      <Badge className={`${option.color} text-white text-xs mt-1`}>
                        {option.value}
                      </Badge>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Valid Until */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <Calendar size={16} className="text-amber-500" />
              Valid Until
            </label>
            <Input
              type="date"
              value={formData.validUntil}
              onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
              className="bg-black/50 border-white/10 text-white"
              required
            />
          </div>

          {/* Banner Display Options */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-300">Display Options</label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 rounded-xl bg-black/30 border border-white/10 cursor-pointer hover:border-white/20 transition-colors">
                <input
                  type="checkbox"
                  checked={formData.showTopBanner}
                  onChange={(e) => setFormData({ ...formData, showTopBanner: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-black/50 text-amber-500 focus:ring-amber-500"
                />
                <span className="text-white text-sm">Show on Top Banner (above navbar)</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-xl bg-black/30 border border-white/10 cursor-pointer hover:border-white/20 transition-colors">
                <input
                  type="checkbox"
                  checked={formData.showPricingBanner}
                  onChange={(e) => setFormData({ ...formData, showPricingBanner: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-black/50 text-amber-500 focus:ring-amber-500"
                />
                <span className="text-white text-sm">Show on Pricing Banner (in pricing section)</span>
              </label>
            </div>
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
                <span className="text-white font-medium">Activate Offer Immediately</span>
                <p className="text-xs text-gray-400 mt-1">Offer will be visible to customers right away</p>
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
              {offer ? 'Update Offer' : 'Create Offer'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
