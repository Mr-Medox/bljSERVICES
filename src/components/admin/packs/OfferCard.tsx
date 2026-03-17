"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Clock, Target, Calendar } from "lucide-react";
import { format } from "date-fns";
import { Offer } from "@/lib/types/admin";

interface OfferCardProps {
  offer: Offer;
  onEdit?: (offer: Offer) => void;
  onDelete?: (offerId: string) => void;
}

export default function OfferCard({ offer, onEdit, onDelete }: OfferCardProps) {
  const getScopeLabel = (scope: string) => {
    const labels: Record<string, string> = {
      global: 'All Packs',
      service: 'Service Category',
      pack: 'Specific Pack',
      plan: 'Specific Plan',
    };
    return labels[scope] || scope;
  };

  const getScopeBadgeColor = (scope: string) => {
    const colors: Record<string, string> = {
      global: 'bg-purple-500',
      service: 'bg-blue-500',
      pack: 'bg-green-500',
      plan: 'bg-amber-500',
    };
    return colors[scope] || 'bg-gray-500';
  };

  const getStatusBadge = () => {
    const now = new Date();
    const endDate = new Date(offer.validUntil);
    const daysUntilExpiry = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (!offer.active) {
      return (
        <Badge variant="outline" className="text-gray-500">
          Inactive
        </Badge>
      );
    }

    if (daysUntilExpiry < 0) {
      return (
        <Badge variant="outline" className="text-red-500 border-red-500/30">
          Expired
        </Badge>
      );
    }

    if (daysUntilExpiry <= 7) {
      return (
        <Badge className="bg-amber-500 text-black animate-pulse">
          Expiring Soon
        </Badge>
      );
    }

    return (
      <Badge className="bg-green-500 text-white">
        Active
      </Badge>
    );
  };

  return (
    <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-2xl p-6 hover:border-amber-500/40 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <h3 className="text-white font-bold text-lg">{offer.title.en}</h3>
            <Badge className="bg-amber-500 text-black font-black">
              -{offer.discountValue}%
            </Badge>
            {getStatusBadge()}
          </div>

          <p className="text-gray-300 mb-4">{offer.description.en}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-sm">
              <Target size={14} className="text-amber-400" />
              <span className="text-gray-400">Scope:</span>
              <Badge className={`${getScopeBadgeColor(offer.scope)} text-white text-xs`}>
                {getScopeLabel(offer.scope)}
              </Badge>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <Calendar size={14} className="text-amber-400" />
              <span className="text-gray-400">Valid until:</span>
              <span className="text-white font-medium">
                {format(new Date(offer.validUntil), 'MMM dd, yyyy')}
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${offer.showTopBanner ? 'bg-green-500' : 'bg-gray-600'}`} />
              <span className="text-gray-400">Top Banner</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${offer.showPricingBanner ? 'bg-green-500' : 'bg-gray-600'}`} />
              <span className="text-gray-400">Pricing Banner</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 ml-4">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onEdit?.(offer)}
            className="h-9 w-9 p-0"
          >
            <Edit size={16} />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDelete?.(offer.id)}
            className="h-9 w-9 p-0 text-red-400 hover:text-red-300 hover:border-red-500/30"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
