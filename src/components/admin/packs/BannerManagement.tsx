"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Edit, Power, PowerOff, Clock } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import BannerFormModal from "./BannerFormModal";
import BannerDetailsModal from "./BannerDetailsModal";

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

export default function BannerManagement() {
  const [banners, setBanners] = useState<BannerData[]>([
    {
      id: '1',
      location: 'top',
      message: 'Limited Offer: Up to',
      messageFr: 'Offre Limitée: Jusqu\'à',
      highlight: '-40% on Normal Packs before',
      highlightFr: '-40% sur les Packs Normal avant le',
      active: true,
      expiryDate: '2026-04-15T23:59:59Z',
    },
    {
      id: '2',
      location: 'pricing',
      message: 'Celebrate your growth',
      messageFr: 'Célébrez votre croissance',
      highlight: '-40% on Normal Packs',
      highlightFr: '-40% sur les Packs Normal',
      active: true,
      expiryDate: '2026-04-15T23:59:59Z',
    },
  ]);

  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<BannerData | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [viewingBanner, setViewingBanner] = useState<BannerData | null>(null);

  const handleCreateBanner = () => {
    setEditingBanner(null);
    setIsBannerModalOpen(true);
  };

  const handleEditBanner = (banner: BannerData) => {
    setEditingBanner(banner);
    setIsBannerModalOpen(true);
  };

  const handleViewBanner = (banner: BannerData) => {
    setViewingBanner(banner);
    setIsDetailsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsBannerModalOpen(false);
    setEditingBanner(null);
  };

  const handleCloseDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setViewingBanner(null);
  };

  const handleSaveBanner = (bannerData: BannerData) => {
    if (editingBanner) {
      setBanners(banners.map(b => b.id === bannerData.id ? bannerData : b));
      toast.success("Banner updated successfully!");
    } else {
      setBanners([...banners, bannerData]);
      toast.success("Banner created successfully!");
    }
  };

  const handleToggleActive = (bannerId: string) => {
    setBanners(banners.map(b => 
      b.id === bannerId ? { ...b, active: !b.active } : b
    ));
    const banner = banners.find(b => b.id === bannerId);
    toast.success(`Banner ${banner?.active ? 'deactivated' : 'activated'} successfully!`);
  };

  return (
    <div className="bg-neutral-900/50 border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            🎉 Banner Management
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Manage promotional banners across your site
          </p>
        </div>
        <Button 
          size="sm" 
          onClick={handleCreateBanner}
          className="bg-white text-black hover:bg-gray-200"
        >
          <Edit size={16} className="mr-2" />
          Create New Banner
        </Button>
      </div>

      <div className="space-y-4">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="bg-black/30 border border-white/5 rounded-xl p-4 hover:border-white/10 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Badge
                    variant="outline"
                    className="capitalize text-xs"
                  >
                    {banner.location === 'top' ? 'Top Banner' : 'Pricing Banner'}
                  </Badge>
                  <Badge 
                    className={`text-xs cursor-pointer transition-colors ${
                      banner.active 
                        ? 'bg-green-500 hover:bg-green-600 text-white' 
                        : 'bg-gray-600 hover:bg-gray-700 text-white'
                    }`}
                    onClick={() => handleToggleActive(banner.id)}
                  >
                    {banner.active ? (
                      <>
                        <Power size={12} className="mr-1" />
                        Active
                      </>
                    ) : (
                      <>
                        <PowerOff size={12} className="mr-1" />
                        Inactive
                      </>
                    )}
                  </Badge>
                </div>
                <p className="text-white font-medium mb-2">{banner.message}</p>
                <div className="flex items-center gap-2 text-amber-400 text-xs">
                  <Clock size={12} />
                  <span>Expires: {format(new Date(banner.expiryDate), 'MMM dd, yyyy')}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="h-8 w-8 p-0"
                  onClick={() => handleViewBanner(banner)}
                  title="View Details"
                >
                  <Eye size={14} />
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="h-8 w-8 p-0"
                  onClick={() => handleEditBanner(banner)}
                  title="Edit Banner"
                >
                  <Edit size={14} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Banner Form Modal */}
      <BannerFormModal
        open={isBannerModalOpen}
        onClose={handleCloseModal}
        banner={editingBanner}
        onSave={handleSaveBanner}
      />

      {/* Banner Details Modal */}
      <BannerDetailsModal
        open={isDetailsModalOpen}
        onClose={handleCloseDetailsModal}
        banner={viewingBanner}
      />
    </div>
  );
}
