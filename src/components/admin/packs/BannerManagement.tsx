"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Edit, Power, PowerOff, Clock } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { bannersApi } from "@/lib/api/banners";
import { isMockMode } from "@/lib/mockData";
import { Banner } from "@/lib/types/admin";
import BannerFormModal from "./BannerFormModal";
import BannerDetailsModal from "./BannerDetailsModal";

// Mock data for demo mode
const mockBanners: Banner[] = [
  {
    id: '1',
    location: 'top',
    banner_type: 'top',
    position: 0,
    message_fr: 'OFFRE -40% PACKS NORMAL AVANT LE 16/06/2026',
    message_en: 'OFFER -40% NORMAL PACKS BEFORE 16/06/2026',
    link_url: '#pricing',
    link_text_fr: 'EN SAVOIR PLUS',
    link_text_en: 'LEARN MORE',
    background_color: '#C41E3A',
    text_color: '#ffffff',
    highlight_color: '#f59e0b',
    dismissible: true,
    animation: 'slide',
    start_date: '2026-05-01T00:00:00Z',
    end_date: '2026-06-16T23:59:59Z',
    expiration_date: '2026-06-16T23:59:59Z',
    show_countdown: false,
    countdown_display_type: 'timer',
    icon_type: 'none',
    active: true,
    created_at: '2026-05-01T00:00:00Z',
    updated_at: '2026-05-01T00:00:00Z',
  },
  {
    id: '2',
    location: 'pricing',
    banner_type: 'section',
    position: 0,
    badge_primary_fr: 'OFFRE LIMITÉE',
    badge_primary_en: 'LIMITED OFFER',
    badge_secondary_fr: 'EXPIRE BIENTÔT',
    badge_secondary_en: 'EXPIRES SOON',
    heading_text_fr: 'Célébrez votre croissance',
    heading_text_en: 'Celebrate your growth',
    heading_highlight_fr: '-40% sur les Packs Normal',
    heading_highlight_en: '-40% on Normal Packs',
    description_fr: 'Profitez de nos tarifs promotionnels exceptionnels pour digitaliser votre business avant le 16/06/2026',
    description_en: 'Take advantage of our exceptional promotional rates to digitize your business before 16/06/2026',
    message_fr: 'Célébrez votre croissance -40% sur les Packs Normal',
    message_en: 'Celebrate your growth -40% on Normal Packs',
    highlight_fr: '-40%',
    highlight_en: '-40%',
    background_color: '#1a1a1a',
    text_color: '#ffffff',
    highlight_color: '#f59e0b',
    dismissible: false,
    animation: 'fade',
    start_date: '2026-05-01T00:00:00Z',
    end_date: '2026-06-16T23:59:59Z',
    expiration_date: '2026-06-16T23:59:59Z',
    show_countdown: true,
    countdown_display_type: 'date',
    icon_type: 'trophy',
    active: true,
    created_at: '2026-05-01T00:00:00Z',
    updated_at: '2026-05-01T00:00:00Z',
  },
];

export default function BannerManagement() {
  const useMock = isMockMode();
  const queryClient = useQueryClient();
  
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [viewingBanner, setViewingBanner] = useState<Banner | null>(null);

  // Fetch banners from API or use mock data
  const { data: banners = [], isLoading } = useQuery({
    queryKey: ['banners'],
    queryFn: () => {
      if (useMock) return Promise.resolve(mockBanners);
      return bannersApi.getAll();
    },
    enabled: true,
  });

  // Banner mutations
  const createBannerMutation = useMutation({
    mutationFn: bannersApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['banners'] });
      toast.success("Banner created successfully!");
      setIsBannerModalOpen(false);
      setEditingBanner(null);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to create banner");
    },
  });

  const updateBannerMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Banner> }) =>
      bannersApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['banners'] });
      toast.success("Banner updated successfully!");
      setIsBannerModalOpen(false);
      setEditingBanner(null);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update banner");
    },
  });

  const deleteBannerMutation = useMutation({
    mutationFn: bannersApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['banners'] });
      toast.success("Banner deleted successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to delete banner");
    },
  });

  const handleCreateBanner = () => {
    setEditingBanner(null);
    setIsBannerModalOpen(true);
  };

  const handleEditBanner = (banner: Banner) => {
    setEditingBanner(banner);
    setIsBannerModalOpen(true);
  };

  const handleViewBanner = (banner: Banner) => {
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

  const handleSaveBanner = (bannerData: Partial<Banner>) => {
    if (useMock) {
      toast.success(editingBanner ? "Banner updated!" : "Banner created!");
      setIsBannerModalOpen(false);
      setEditingBanner(null);
      return;
    }

    if (editingBanner) {
      updateBannerMutation.mutate({ id: editingBanner.id, data: bannerData });
    } else {
      createBannerMutation.mutate(bannerData as Omit<Banner, 'id' | 'createdAt' | 'updatedAt'>);
    }
  };

  const handleToggleActive = (bannerId: string) => {
    const banner = banners.find(b => b.id === bannerId);
    if (!banner) return;

    if (useMock) {
      toast.success(`Banner ${banner.active ? 'deactivated' : 'activated'} successfully!`);
      return;
    }

    updateBannerMutation.mutate({ 
      id: bannerId, 
      data: { active: !banner.active } 
    });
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

      {isLoading ? (
        <div className="text-center py-8 text-gray-400">Loading banners...</div>
      ) : banners.length === 0 ? (
        <div className="bg-black/30 border border-white/5 rounded-xl p-8 text-center">
          <div className="text-4xl mb-4">🎉</div>
          <h3 className="text-white font-bold mb-2">No Banners Yet</h3>
          <p className="text-gray-400 text-sm mb-4">Create your first promotional banner</p>
          <Button 
            size="sm" 
            onClick={handleCreateBanner}
            className="bg-white text-black hover:bg-gray-200"
          >
            <Edit size={14} className="mr-2" />
            Create First Banner
          </Button>
        </div>
      ) : (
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
                      {banner.banner_type === 'top' ? 'Top Banner' : 'Section Banner'}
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
                  <p className="text-white font-medium mb-2">
                    {banner.banner_type === 'section' && banner.heading_text_en 
                      ? `${banner.heading_text_en} ${banner.heading_highlight_en || ''}`
                      : banner.message_en
                    }
                  </p>
                  {banner.end_date && (
                    <div className="flex items-center gap-2 text-amber-400 text-xs">
                      <Clock size={12} />
                      <span>Expires: {format(new Date(banner.end_date), 'MMM dd, yyyy')}</span>
                    </div>
                  )}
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
      )}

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
