"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Package, Plus, Trash2 } from "lucide-react";
import { Pack, PackPlan } from "@/lib/types/admin";

interface PackFormModalProps {
  open: boolean;
  onClose: () => void;
  pack?: Pack | null;
  onSave: (pack: Partial<Pack>) => void;
}

const defaultPlan: PackPlan = {
  name: "Pack Normal",
  price: "1799",
  originalPrice: "1799",
  promoPrice: "",
  discountPercentage: "",
  isPromo: false,
  target: { en: "", fr: "" },
  features: { en: [] as string[], fr: [] as string[] },
};

export default function PackFormModal({ open, onClose, pack, onSave }: PackFormModalProps) {
  const [formData, setFormData] = useState({
    titleEn: "",
    titleFr: "",
    serviceCategory: "web" as any,
    webType: "vitrine" as any,
    active: true,
  });

  const [plans, setPlans] = useState<PackPlan[]>([defaultPlan]);

  // Update form data when pack prop changes
  useEffect(() => {
    if (pack) {
      setFormData({
        titleEn: pack.title.en || "",
        titleFr: pack.title.fr || "",
        serviceCategory: pack.serviceCategory || "web",
        webType: pack.webType || "vitrine",
        active: pack.active ?? true,
      });
      setPlans(pack.plans && pack.plans.length > 0 ? pack.plans : [defaultPlan]);
    } else {
      // Reset to defaults when creating new pack
      setFormData({
        titleEn: "",
        titleFr: "",
        serviceCategory: "web",
        webType: "vitrine",
        active: true,
      });
      setPlans([defaultPlan]);
    }
  }, [pack, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const packData: Partial<Pack> = {
      id: pack?.id || `pack-${Date.now()}`,
      serviceCategory: formData.serviceCategory as any,
      webType: formData.serviceCategory === 'web' ? (formData.webType as any) : undefined,
      title: {
        en: formData.titleEn,
        fr: formData.titleFr,
      },
      plans: plans,
      active: formData.active,
      createdAt: pack?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSave(packData);
    onClose();
  };

  const addPlan = () => {
    setPlans([
      ...plans,
      {
        name: `Pack ${plans.length + 1}`,
        price: "0",
        originalPrice: "0",
        promoPrice: "",
        discountPercentage: "",
        isPromo: false,
        target: { en: "", fr: "" },
        features: { en: [], fr: [] },
      },
    ]);
  };

  const removePlan = (index: number) => {
    setPlans(plans.filter((_, i) => i !== index));
  };

  const updatePlan = (index: number, field: string, value: any) => {
    const newPlans = [...plans];
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      newPlans[index] = {
        ...newPlans[index],
        [parent]: {
          ...(newPlans[index] as any)[parent],
          [child]: value,
        },
      };
    } else {
      newPlans[index] = { ...newPlans[index], [field]: value };
    }
    setPlans(newPlans);
  };

  // Calculate discount percentage from promo price
  const handlePromoPrice = (index: number, promoPrice: string) => {
    const newPlans = [...plans];
    const original = parseFloat(newPlans[index].originalPrice);
    const promo = parseFloat(promoPrice);
    
    newPlans[index].promoPrice = promoPrice;
    
    if (original && promo && promo < original && promo > 0) {
      const discount = ((original - promo) / original) * 100;
      newPlans[index].discountPercentage = discount.toFixed(2);
    } else if (!promoPrice) {
      newPlans[index].discountPercentage = "";
    }
    
    setPlans(newPlans);
  };

  // Calculate promo price from discount percentage
  const handleDiscountPercentage = (index: number, percentage: string) => {
    const newPlans = [...plans];
    const original = parseFloat(newPlans[index].originalPrice);
    const discount = parseFloat(percentage);
    
    newPlans[index].discountPercentage = percentage;
    
    if (original && discount >= 0 && discount <= 100) {
      const promo = original - (original * (discount / 100));
      newPlans[index].promoPrice = promo.toFixed(2);
    } else if (!percentage) {
      newPlans[index].promoPrice = "";
    }
    
    setPlans(newPlans);
  };

  // Update original price and recalculate if promo exists
  const handleOriginalPrice = (index: number, originalPrice: string) => {
    const newPlans = [...plans];
    newPlans[index].originalPrice = originalPrice;
    newPlans[index].price = originalPrice; // Keep price field in sync
    
    // Recalculate promo price if discount percentage exists
    if (newPlans[index].discountPercentage) {
      const original = parseFloat(originalPrice);
      const discount = parseFloat(newPlans[index].discountPercentage || "0");
      if (original && discount >= 0 && discount <= 100) {
        const promo = original - (original * (discount / 100));
        newPlans[index].promoPrice = promo.toFixed(2);
      }
    }
    
    setPlans(newPlans);
  };

  const serviceCategories = [
    { value: 'web', label: 'Web Dev', color: 'bg-blue-500' },
    { value: 'marketing', label: 'Marketing', color: 'bg-purple-500' },
    { value: 'social', label: 'Social Media', color: 'bg-pink-500' },
    { value: 'design', label: 'Design', color: 'bg-green-500' },
    { value: 'content', label: 'Content', color: 'bg-orange-500' },
  ];

  const webTypes = [
    { value: 'vitrine', label: 'Showcase Website' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'landing', label: 'Landing Page' },
    { value: 'webapp', label: 'Web App' },
    { value: 'refonte', label: 'Redesign' },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl bg-neutral-900 border-white/10 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-white flex items-center gap-2">
            <Package className="text-blue-500" size={24} />
            {pack ? 'Edit Pack' : 'Create New Pack'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Pack Title */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-300">Pack Title</label>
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

          {/* Service Category */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-300">Service Category</label>
            <div className="grid grid-cols-5 gap-2">
              {serviceCategories.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, serviceCategory: cat.value as any })}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    formData.serviceCategory === cat.value
                      ? 'border-white bg-white/10'
                      : 'border-white/10 bg-black/30 hover:border-white/20'
                  }`}
                >
                  <Badge className={`${cat.color} text-white text-xs w-full`}>
                    {cat.label}
                  </Badge>
                </button>
              ))}
            </div>
          </div>

          {/* Web Type (only for web category) */}
          {formData.serviceCategory === 'web' && (
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-300">Website Type</label>
              <div className="grid grid-cols-5 gap-2">
                {webTypes.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, webType: type.value as any })}
                    className={`p-3 rounded-xl border transition-all text-xs ${
                      formData.webType === type.value
                        ? 'border-blue-500 bg-blue-500/10 text-white'
                        : 'border-white/10 bg-black/30 text-gray-400 hover:text-white'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Plans */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-300">Pricing Plans</label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={addPlan}
                className="border-white/10 text-white hover:bg-white/10"
              >
                <Plus size={14} className="mr-1" />
                Add Plan
              </Button>
            </div>

            <div className="space-y-4">
              {plans.map((plan, index) => (
                <div key={index} className="bg-black/30 border border-white/10 rounded-xl p-4 space-y-4">
                  {/* Plan Name and Delete Button */}
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Plan name (e.g., Pack Normal)"
                      value={plan.name}
                      onChange={(e) => updatePlan(index, 'name', e.target.value)}
                      className="bg-black/50 border-white/10 text-white flex-1"
                      required
                    />
                    {plans.length > 1 && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => removePlan(index)}
                        className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 size={14} />
                      </Button>
                    )}
                  </div>

                  {/* Promotional Checkbox */}
                  <label className="flex items-center gap-2 text-sm p-3 rounded-lg bg-black/50 border border-white/10 cursor-pointer hover:border-amber-500/30 transition-colors">
                    <input
                      type="checkbox"
                      checked={plan.isPromo}
                      onChange={(e) => {
                        const newPlans = [...plans];
                        newPlans[index].isPromo = e.target.checked;
                        if (!e.target.checked) {
                          // Clear promo fields when unchecked
                          newPlans[index].promoPrice = "";
                          newPlans[index].discountPercentage = "";
                        }
                        setPlans(newPlans);
                      }}
                      className="w-4 h-4 rounded border-white/20 bg-black/50 text-amber-500"
                    />
                    <span className="text-amber-400 font-medium">🎯 Promotional Plan</span>
                  </label>

                  {/* Pricing Section */}
                  <div className="space-y-3">
                    {/* Original Price */}
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Original Price (DH)</label>
                      <Input
                        type="number"
                        placeholder="1799"
                        value={plan.originalPrice ?? ""}
                        onChange={(e) => handleOriginalPrice(index, e.target.value)}
                        className="bg-black/50 border-white/10 text-white"
                        required
                        min="0"
                        step="0.01"
                      />
                    </div>

                    {/* Promotional Pricing - Only show when isPromo is checked */}
                    {plan.isPromo && (
                      <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                        {/* Promo Price */}
                        <div>
                          <label className="text-xs text-amber-400 mb-1 block flex items-center gap-1">
                            💰 Promo Price (DH)
                            {plan.discountPercentage && (
                              <span className="text-[10px] text-gray-500">🔄 auto-calc</span>
                            )}
                          </label>
                          <Input
                            type="number"
                            placeholder="1499"
                            value={plan.promoPrice ?? ""}
                            onChange={(e) => handlePromoPrice(index, e.target.value)}
                            className="bg-black/50 border-amber-500/30 text-white focus:border-amber-500"
                            min="0"
                            step="0.01"
                          />
                        </div>

                        {/* Discount Percentage */}
                        <div>
                          <label className="text-xs text-amber-400 mb-1 block flex items-center gap-1">
                            📊 Discount %
                            {plan.promoPrice && (
                              <span className="text-[10px] text-gray-500">🔄 auto-calc</span>
                            )}
                          </label>
                          <div className="relative">
                            <Input
                              type="number"
                              placeholder="16.67"
                              value={plan.discountPercentage ?? ""}
                              onChange={(e) => handleDiscountPercentage(index, e.target.value)}
                              className="bg-black/50 border-amber-500/30 text-white focus:border-amber-500 pr-8"
                              min="0"
                              max="100"
                              step="0.01"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">%</span>
                          </div>
                        </div>

                        {/* Savings Display */}
                        {plan.originalPrice && plan.promoPrice && parseFloat(plan.promoPrice) < parseFloat(plan.originalPrice) && (
                          <div className="col-span-2 text-center p-2 rounded-lg bg-green-500/10 border border-green-500/20">
                            <span className="text-green-400 text-sm font-medium">
                              💰 Customers save {(parseFloat(plan.originalPrice) - parseFloat(plan.promoPrice)).toFixed(2)} DH
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Target Audience */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Target Audience (EN)</label>
                      <Input
                        placeholder="Small businesses"
                        value={plan.target.en}
                        onChange={(e) => updatePlan(index, 'target.en', e.target.value)}
                        className="bg-black/50 border-white/10 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Public Cible (FR)</label>
                      <Input
                        placeholder="Petites entreprises"
                        value={plan.target.fr}
                        onChange={(e) => updatePlan(index, 'target.fr', e.target.value)}
                        className="bg-black/50 border-white/10 text-white text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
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
                <span className="text-white font-medium">Activate Pack</span>
                <p className="text-xs text-gray-400 mt-1">Pack will be visible to customers</p>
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
              className="bg-blue-500 text-white hover:bg-blue-600 font-bold"
            >
              {pack ? 'Update Pack' : 'Create Pack'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
