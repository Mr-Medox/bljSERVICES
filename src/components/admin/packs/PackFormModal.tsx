"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Package, Plus, Trash2, Copy } from "lucide-react";
import { Pack, PackPlan } from "@/lib/types/admin";

interface PackFormModalProps {
  open: boolean;
  onClose: () => void;
  pack?: Pack | null;
  onSave: (pack: Partial<Pack>) => void;
}

const defaultPlan: PackPlan & { priceType?: 'numeric' | 'text' } = {
  name: "Pack Normal",
  price: "1799",
  originalPrice: "1799",
  promoPrice: "",
  discountPercentage: "",
  isPromo: false,
  target: { en: "", fr: "" },
  features: { en: [] as string[], fr: [] as string[] },
  promoFeatures: { en: [] as string[], fr: [] as string[] },
  priceType: 'numeric',
};

export default function PackFormModal({ open, onClose, pack, onSave }: PackFormModalProps) {
  const [formData, setFormData] = useState({
    titleEn: "",
    titleFr: "",
    serviceCategory: "web" as any,
    webType: "vitrine" as any,
    active: true,
  });

  const [plans, setPlans] = useState<(PackPlan & { priceType?: 'numeric' | 'text' })[]>([defaultPlan]);

  // Update form data when pack prop changes
  useEffect(() => {
    if (pack) {
      setFormData({
        titleEn: pack.title?.en || "",
        titleFr: pack.title?.fr || "",
        serviceCategory: pack.serviceCategory || "web",
        webType: pack.webType || "vitrine",
        active: pack.active ?? true,
      });
      
      const mappedPlans = (pack.plans || []).map(p => {
        const isNum = !isNaN(parseFloat(p.price)) && !isNaN(Number(p.price.replace(/\s/g, '')));
        return {
          ...p,
          features: p.features || { en: [], fr: [] },
          promoFeatures: p.promoFeatures || { en: [], fr: [] },
          priceType: (p.originalPrice || isNum) ? 'numeric' : 'text' as 'numeric'|'text',
        };
      });
      
      setPlans(mappedPlans.length > 0 ? mappedPlans : [defaultPlan]);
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
    
    // Clean up plans before saving
    const cleanPlans = plans.map(p => {
      const { priceType, ...rest } = p;
      if (priceType === 'text') {
        rest.originalPrice = null as any;
        rest.promoPrice = null as any;
        rest.discountPercentage = null as any;
      }
      return rest;
    });

    const packData: Partial<Pack> = {
      id: pack?.id || `pack-${Date.now()}`,
      serviceCategory: formData.serviceCategory as any,
      webType: formData.serviceCategory === 'web' ? (formData.webType as any) : undefined,
      title: {
        en: formData.titleEn,
        fr: formData.titleFr,
      },
      plans: cleanPlans as PackPlan[],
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
        promoFeatures: { en: [], fr: [] },
        priceType: 'numeric',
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

  const addFeature = (index: number, type: 'features' | 'promoFeatures', lang: 'en' | 'fr') => {
    const newPlans = [...plans];
    if (!newPlans[index][type]) newPlans[index][type] = { en: [], fr: [] };
    newPlans[index][type]![lang] = [...(newPlans[index][type]![lang] || []), ""];
    setPlans(newPlans);
  };

  const updateFeature = (index: number, type: 'features' | 'promoFeatures', lang: 'en' | 'fr', fIndex: number, value: string) => {
    const newPlans = [...plans];
    newPlans[index][type]![lang][fIndex] = value;
    setPlans(newPlans);
  };

  const removeFeature = (index: number, type: 'features' | 'promoFeatures', lang: 'en' | 'fr', fIndex: number) => {
    const newPlans = [...plans];
    newPlans[index][type]![lang].splice(fIndex, 1);
    setPlans(newPlans);
  };

  const copyFeaturesToPromo = (index: number) => {
    const newPlans = [...plans];
    newPlans[index].promoFeatures = {
      en: [...(newPlans[index].features?.en || [])],
      fr: [...(newPlans[index].features?.fr || [])]
    };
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

                  {/* Pricing Type Toggle */}
                  <div className="flex items-center gap-4 bg-black/40 p-2 rounded-lg border border-white/5">
                    <label className={`flex-1 flex items-center justify-center gap-2 p-2 rounded-md cursor-pointer transition-colors ${plan.priceType === 'numeric' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'text-gray-400 hover:bg-white/5'}`}>
                      <input 
                        type="radio" 
                        name={`priceType-${index}`} 
                        checked={plan.priceType === 'numeric'} 
                        onChange={() => updatePlan(index, 'priceType', 'numeric')}
                        className="hidden"
                      />
                      <span className="text-xs font-semibold">Numeric Price</span>
                    </label>
                    <label className={`flex-1 flex items-center justify-center gap-2 p-2 rounded-md cursor-pointer transition-colors ${plan.priceType === 'text' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'text-gray-400 hover:bg-white/5'}`}>
                      <input 
                        type="radio" 
                        name={`priceType-${index}`} 
                        checked={plan.priceType === 'text'} 
                        onChange={() => updatePlan(index, 'priceType', 'text')}
                        className="hidden"
                      />
                      <span className="text-xs font-semibold">Custom Text (Sur devis)</span>
                    </label>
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
                  <div className="space-y-3 bg-black/20 p-3 rounded-lg border border-white/5">
                    {plan.priceType === 'numeric' ? (
                      <>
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
                          <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-amber-500/5 border border-amber-500/20 mt-3">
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
                      </>
                    ) : (
                      <div>
                        <label className="text-xs text-purple-400 mb-1 block">Custom Pricing Text</label>
                        <Input
                          type="text"
                          placeholder="e.g. Sur devis, Let's Talk"
                          value={plan.price}
                          onChange={(e) => updatePlan(index, 'price', e.target.value)}
                          className="bg-black/50 border-purple-500/30 text-white focus:border-purple-500"
                          required
                        />
                        <p className="text-[10px] text-gray-500 mt-1">This text will be displayed exactly as typed without currency.</p>
                      </div>
                    )}
                  </div>

                  {/* Target Audience */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Target Audience (EN)</label>
                      <Input
                        placeholder="Small businesses"
                        value={plan.target?.en || ''}
                        onChange={(e) => updatePlan(index, 'target.en', e.target.value)}
                        className="bg-black/50 border-white/10 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Public Cible (FR)</label>
                      <Input
                        placeholder="Petites entreprises"
                        value={plan.target?.fr || ''}
                        onChange={(e) => updatePlan(index, 'target.fr', e.target.value)}
                        className="bg-black/50 border-white/10 text-white text-sm"
                      />
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <h5 className="text-sm font-bold text-gray-300">Pack Features (Points)</h5>
                    <div className="grid grid-cols-2 gap-6">
                      {/* English Features */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-400">English Points</label>
                        {plan.features?.en.map((feat, fIdx) => (
                          <div key={fIdx} className="flex gap-2">
                            <Input value={feat} onChange={(e) => updateFeature(index, 'features', 'en', fIdx, e.target.value)} className="bg-black/40 h-8 text-sm" />
                            <Button type="button" size="icon" variant="ghost" onClick={() => removeFeature(index, 'features', 'en', fIdx)} className="h-8 w-8 text-red-400 hover:bg-red-400/10 hover:text-red-300 flex-shrink-0">
                              <Trash2 size={12} />
                            </Button>
                          </div>
                        ))}
                        <Button type="button" size="sm" variant="outline" onClick={() => addFeature(index, 'features', 'en')} className="w-full border-dashed border-white/20 text-gray-400 hover:text-white h-8 text-xs">
                          <Plus size={12} className="mr-1" /> Add Point (EN)
                        </Button>
                      </div>
                      
                      {/* French Features */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-400">French Points</label>
                        {plan.features?.fr.map((feat, fIdx) => (
                          <div key={fIdx} className="flex gap-2">
                            <Input value={feat} onChange={(e) => updateFeature(index, 'features', 'fr', fIdx, e.target.value)} className="bg-black/40 h-8 text-sm" />
                            <Button type="button" size="icon" variant="ghost" onClick={() => removeFeature(index, 'features', 'fr', fIdx)} className="h-8 w-8 text-red-400 hover:bg-red-400/10 hover:text-red-300 flex-shrink-0">
                              <Trash2 size={12} />
                            </Button>
                          </div>
                        ))}
                        <Button type="button" size="sm" variant="outline" onClick={() => addFeature(index, 'features', 'fr')} className="w-full border-dashed border-white/20 text-gray-400 hover:text-white h-8 text-xs">
                          <Plus size={12} className="mr-1" /> Add Point (FR)
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Promo Features */}
                  {plan.isPromo && (
                    <div className="space-y-4 pt-4 border-t border-amber-500/20 bg-amber-500/5 p-4 rounded-xl mt-4">
                      <div className="flex justify-between items-center">
                        <h5 className="text-sm font-bold text-amber-400">Promo Features (Points)</h5>
                        <Button type="button" size="sm" onClick={() => copyFeaturesToPromo(index)} className="h-7 text-[10px] bg-amber-500/20 text-amber-400 hover:bg-amber-500/30">
                          <Copy size={12} className="mr-1" /> Copy from original
                        </Button>
                      </div>
                      <p className="text-[10px] text-gray-400 mb-2">Specify exact points for the promotional card. Leave empty to use the original features.</p>
                      <div className="grid grid-cols-2 gap-6">
                        {/* English Promo Features */}
                        <div className="space-y-2">
                          <label className="text-xs font-semibold text-gray-400">Promo Points (EN)</label>
                          {plan.promoFeatures?.en.map((feat, fIdx) => (
                            <div key={fIdx} className="flex gap-2">
                              <Input value={feat} onChange={(e) => updateFeature(index, 'promoFeatures', 'en', fIdx, e.target.value)} className="bg-black/40 border-amber-500/20 h-8 text-sm" />
                              <Button type="button" size="icon" variant="ghost" onClick={() => removeFeature(index, 'promoFeatures', 'en', fIdx)} className="h-8 w-8 text-red-400 hover:bg-red-400/10 hover:text-red-300 flex-shrink-0">
                                <Trash2 size={12} />
                              </Button>
                            </div>
                          ))}
                          <Button type="button" size="sm" variant="outline" onClick={() => addFeature(index, 'promoFeatures', 'en')} className="w-full border-dashed border-amber-500/30 text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 h-8 text-xs">
                            <Plus size={12} className="mr-1" /> Add Promo Point
                          </Button>
                        </div>
                        
                        {/* French Promo Features */}
                        <div className="space-y-2">
                          <label className="text-xs font-semibold text-gray-400">Promo Points (FR)</label>
                          {plan.promoFeatures?.fr.map((feat, fIdx) => (
                            <div key={fIdx} className="flex gap-2">
                              <Input value={feat} onChange={(e) => updateFeature(index, 'promoFeatures', 'fr', fIdx, e.target.value)} className="bg-black/40 border-amber-500/20 h-8 text-sm" />
                              <Button type="button" size="icon" variant="ghost" onClick={() => removeFeature(index, 'promoFeatures', 'fr', fIdx)} className="h-8 w-8 text-red-400 hover:bg-red-400/10 hover:text-red-300 flex-shrink-0">
                                <Trash2 size={12} />
                              </Button>
                            </div>
                          ))}
                          <Button type="button" size="sm" variant="outline" onClick={() => addFeature(index, 'promoFeatures', 'fr')} className="w-full border-dashed border-amber-500/30 text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 h-8 text-xs">
                            <Plus size={12} className="mr-1" /> Add Promo Point
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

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
