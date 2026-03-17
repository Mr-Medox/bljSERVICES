"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, GripVertical, Tag } from "lucide-react";
import { Pack } from "@/lib/types/admin";

interface PackCardProps {
  pack: Pack;
  appliedOffers?: number;
  onEdit?: (pack: Pack) => void;
  onDelete?: (packId: string) => void;
}

export default function PackCard({ pack, appliedOffers = 0, onEdit, onDelete }: PackCardProps) {
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      web: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      marketing: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      social: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
      design: 'bg-green-500/10 text-green-400 border-green-500/20',
      content: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    };
    return colors[category] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  };

  return (
    <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all group">
      <div className="flex items-start gap-4">
        {/* Drag Handle */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing">
          <GripVertical size={20} className="text-gray-600" />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <h3 className="text-white font-bold text-lg">{pack.title.en}</h3>
            <Badge
              variant="outline"
              className={`capitalize ${getCategoryColor(pack.serviceCategory)}`}
            >
              {pack.serviceCategory}
            </Badge>
            {pack.webType && (
              <Badge variant="secondary" className="capitalize text-xs">
                {pack.webType}
              </Badge>
            )}
            {pack.active ? (
              <Badge className="bg-green-500 text-white">Active</Badge>
            ) : (
              <Badge variant="outline" className="text-gray-500">Inactive</Badge>
            )}
          </div>

          {appliedOffers > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <Tag size={14} className="text-amber-400" />
              <span className="text-sm text-amber-400 font-medium">
                {appliedOffers} active {appliedOffers === 1 ? 'offer' : 'offers'} applied
              </span>
            </div>
          )}

          <div className="space-y-3">
            {pack.plans.map((plan, idx) => (
              <div
                key={idx}
                className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">{plan.name}</span>
                    {plan.isPromo && (
                      <Badge className="bg-amber-500 text-black text-xs">
                        PROMO
                      </Badge>
                    )}
                  </div>
                  <span className="text-white text-xl font-black">
                    {plan.prefix && <span className="text-sm font-normal text-gray-400 mr-1">{plan.prefix}</span>}
                    {plan.price} DH
                  </span>
                </div>
                <p className="text-gray-400 text-sm">{plan.target.en}</p>
                <div className="mt-2 text-xs text-gray-500">
                  {plan.features.en.length} features included
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onEdit?.(pack)}
            className="h-9 w-9 p-0"
          >
            <Edit size={16} />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDelete?.(pack.id)}
            className="h-9 w-9 p-0 text-red-400 hover:text-red-300 hover:border-red-500/30"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
