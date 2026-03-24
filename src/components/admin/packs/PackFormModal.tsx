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
                <div key={index} className="bg-black/30 border border-white/10 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <Input
                      placeholder="Plan name (e.g., Pack Normal)"
                      value={plan.name}
                      onChange={(e) => updatePlan(index, 'name', e.target.value)}
                      className="bg-black/50 border-white/10 text-white flex-1 mr-2"
                      required
                    />
                    <Input
                      type="number"
                      placeholder="Price"
                      value={plan.price}
                      onChange={(e) => updatePlan(index, 'price', e.target.value)}
                      className="bg-black/50 border-white/10 text-white w-32 mr-2"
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

                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      placeholder="Target audience (EN)"
                      value={plan.target.en}
                      onChange={(e) => updatePlan(index, 'target.en', e.target.value)}
                      className="bg-black/50 border-white/10 text-white text-sm"
                    />
                    <Input
                      placeholder="Public cible (FR)"
                      value={plan.target.fr}
                      onChange={(e) => updatePlan(index, 'target.fr', e.target.value)}
                      className="bg-black/50 border-white/10 text-white text-sm"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={plan.isPromo}
                      onChange={(e) => updatePlan(index, 'isPromo', e.target.checked)}
                      className="w-4 h-4 rounded border-white/20 bg-black/50 text-amber-500"
                    />
                    <span className="text-gray-400">Promotional Plan</span>
                  </label>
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
