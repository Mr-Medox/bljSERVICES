"use client";

import { useState } from "react";
import { mockPacks, mockOffers, isMockMode } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Plus, Filter, Search } from "lucide-react";
import { toast } from "sonner";
import BannerManagement from "@/components/admin/packs/BannerManagement";
import OfferCard from "@/components/admin/packs/OfferCard";
import PackCard from "@/components/admin/packs/PackCard";
import OfferFormModal from "@/components/admin/packs/OfferFormModal";
import PackFormModal from "@/components/admin/packs/PackFormModal";
import { Offer, Pack } from "@/lib/types/admin";

export default function PacksPage() {
  const useMock = isMockMode();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  
  // Modal states
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isPackModalOpen, setIsPackModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [editingPack, setEditingPack] = useState<Pack | null>(null);

  const serviceCategories = [
    { id: "all", label: "All Services" },
    { id: "web", label: "Web Dev" },
    { id: "marketing", label: "Marketing" },
    { id: "social", label: "Social Media" },
    { id: "design", label: "Design" },
    { id: "content", label: "Content" },
  ];

  const filteredPacks = mockPacks.filter((pack) => {
    const matchesSearch = pack.title.en.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || pack.serviceCategory === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const activeOffers = mockOffers.filter((offer) => offer.active);
  const scheduledOffers = mockOffers.filter((offer) => !offer.active);

  // Handlers
  const handleCreateOffer = () => {
    setEditingOffer(null);
    setIsOfferModalOpen(true);
  };

  const handleEditOffer = (offer: Offer) => {
    setEditingOffer(offer);
    setIsOfferModalOpen(true);
  };

  const handleSaveOffer = (offerData: Partial<Offer>) => {
    if (editingOffer) {
      toast.success("Offer updated successfully!");
    } else {
      toast.success("Offer created successfully!");
    }
    // In real app, this would call an API
    console.log("Saving offer:", offerData);
  };

  const handleDeleteOffer = (offerId: string) => {
    toast.success("Offer deleted successfully!");
    // In real app, this would call an API
    console.log("Deleting offer:", offerId);
  };

  const handleCreatePack = () => {
    setEditingPack(null);
    setIsPackModalOpen(true);
  };

  const handleEditPack = (pack: Pack) => {
    setEditingPack(pack);
    setIsPackModalOpen(true);
  };

  const handleSavePack = (packData: Partial<Pack>) => {
    if (editingPack) {
      toast.success("Pack updated successfully!");
    } else {
      toast.success("Pack created successfully!");
    }
    // In real app, this would call an API
    console.log("Saving pack:", packData);
  };

  const handleDeletePack = (packId: string) => {
    toast.success("Pack deleted successfully!");
    // In real app, this would call an API
    console.log("Deleting pack:", packId);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-black text-white mb-2">
            Packs & Offers {useMock && <span className="text-amber-500 text-lg">(Demo Mode)</span>}
          </h1>
          <p className="text-gray-400">Manage service packages and promotional offers</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Filter size={16} className="mr-2" />
            Filters
          </Button>
          <Button 
            onClick={handleCreateOffer}
            className="bg-white text-black hover:bg-gray-200"
          >
            <Plus size={16} className="mr-2" />
            New Offer
          </Button>
        </div>
      </div>

      {/* Banner Management */}
      <BannerManagement />

      {/* Active Offers */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              📢 Active Offers
              <span className="text-sm font-normal text-gray-500">({activeOffers.length})</span>
            </h2>
            <p className="text-sm text-gray-400 mt-1">Currently running promotional offers</p>
          </div>
          <Button size="sm" variant="outline" onClick={handleCreateOffer}>
            <Plus size={14} className="mr-2" />
            Create Offer
          </Button>
        </div>

        {activeOffers.length > 0 ? (
          <div className="space-y-4">
            {activeOffers.map((offer) => (
              <OfferCard 
                key={offer.id} 
                offer={offer}
                onEdit={handleEditOffer}
                onDelete={handleDeleteOffer}
              />
            ))}
          </div>
        ) : (
          <div className="bg-neutral-900/50 border border-white/5 rounded-2xl p-12 text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-white font-bold mb-2">No Active Offers</h3>
            <p className="text-gray-400 text-sm mb-4">Create your first promotional offer to boost sales</p>
            <Button 
              size="sm" 
              onClick={handleCreateOffer}
              className="bg-white text-black hover:bg-gray-200"
            >
              <Plus size={14} className="mr-2" />
              Create First Offer
            </Button>
          </div>
        )}

        {scheduledOffers.length > 0 && (
          <>
            <h3 className="text-lg font-bold text-white mt-8 flex items-center gap-2">
              📅 Scheduled Offers
              <span className="text-sm font-normal text-gray-500">({scheduledOffers.length})</span>
            </h3>
            <div className="space-y-4">
              {scheduledOffers.map((offer) => (
                <OfferCard 
                  key={offer.id} 
                  offer={offer}
                  onEdit={handleEditOffer}
                  onDelete={handleDeleteOffer}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Service Packs */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              📦 Service Packs
              <span className="text-sm font-normal text-gray-500">({filteredPacks.length})</span>
            </h2>
            <p className="text-sm text-gray-400 mt-1">Manage your service packages and pricing</p>
          </div>
          <Button size="sm" variant="outline" onClick={handleCreatePack}>
            <Plus size={14} className="mr-2" />
            Create Pack
          </Button>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search packs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilterCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  filterCategory === cat.id
                    ? "bg-white text-black"
                    : "bg-neutral-900 text-gray-400 hover:text-white border border-white/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Packs Grid */}
        {filteredPacks.length > 0 ? (
          <div className="space-y-4">
            {filteredPacks.map((pack) => (
              <PackCard
                key={pack.id}
                pack={pack}
                appliedOffers={activeOffers.filter((offer) =>
                  offer.targetIds.includes(pack.id) ||
                  offer.targetIds.includes(pack.serviceCategory)
                ).length}
                onEdit={handleEditPack}
                onDelete={handleDeletePack}
              />
            ))}
          </div>
        ) : (
          <div className="bg-neutral-900/50 border border-white/5 rounded-2xl p-12 text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-white font-bold mb-2">No Packs Found</h3>
            <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Modals */}
      <OfferFormModal
        open={isOfferModalOpen}
        onClose={() => {
          setIsOfferModalOpen(false);
          setEditingOffer(null);
        }}
        offer={editingOffer}
        onSave={handleSaveOffer}
      />

      <PackFormModal
        open={isPackModalOpen}
        onClose={() => {
          setIsPackModalOpen(false);
          setEditingPack(null);
        }}
        pack={editingPack}
        onSave={handleSavePack}
      />
    </div>
  );
}
