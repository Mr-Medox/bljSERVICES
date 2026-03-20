"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Reservation } from "@/lib/types/admin";
import ReservationsTable from "@/components/admin/reservations/ReservationsTable";
import RowsPerPageSelect from "@/components/admin/reservations/RowsPerPageSelect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Download, 
  CalendarCheck,
  Sparkles,
  Plus
} from "lucide-react";
import { mockReservations, isMockMode } from "@/lib/mockData";
import { getReservations } from "@/lib/api/reservations";
import { Skeleton } from "@/components/ui/skeleton";
import ReservationFormModal from "@/components/admin/reservations/ReservationFormModal";

export default function ReservationsPage() {
  const useMock = isMockMode();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<'all' | Reservation['status']>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingReservation, setEditingReservation] = useState<Reservation | null>(null);

  const { data: reservations, isLoading } = useQuery({
    queryKey: ["reservations"],
    queryFn: useMock ? async () => mockReservations : getReservations,
  });

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter]);

  // Filter reservations
  const filteredReservations = reservations?.filter(reservation => {
    const matchesSearch = 
      reservation.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.serviceType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.company?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || reservation.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  }) || [];

  const stats = {
    all: reservations?.filter(r => r.status !== 'archived').length || 0,
    pending: reservations?.filter(r => r.status === 'pending').length || 0,
    confirmed: reservations?.filter(r => r.status === 'confirmed').length || 0,
    completed: reservations?.filter(r => r.status === 'completed').length || 0,
    cancelled: reservations?.filter(r => r.status === 'cancelled').length || 0,
    archived: reservations?.filter(r => r.status === 'archived').length || 0,
  };

  const handleBulkAction = (action: string, ids: string[]) => {
    console.log(`Bulk ${action}:`, ids);
    // TODO: Implement bulk actions
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1); // Reset to first page
  };

  const handleNewClick = () => {
    setEditingReservation(null);
    setShowFormModal(true);
  };

  const handleEditReservation = (reservation: Reservation) => {
    setEditingReservation(reservation);
    setShowFormModal(true);
  };

  const handleCloseModal = () => {
    setShowFormModal(false);
    setEditingReservation(null);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-20 bg-neutral-900" />
        <Skeleton className="h-96 bg-neutral-900" />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 rounded-3xl blur-3xl"></div>
        <div className="relative flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <CalendarCheck className="w-8 h-8 text-cyan-400" />
              <h1 className="text-4xl font-black text-white">Reservations</h1>
              {useMock && (
                <span className="px-3 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-sm font-medium flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Demo Mode
                </span>
              )}
            </div>
            <p className="text-gray-400">Manage all client booking requests and appointments</p>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              className="border-white/10 text-white hover:bg-white/5"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button 
              onClick={handleNewClick}
              className="bg-cyan-500 hover:bg-cyan-600 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              New
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-neutral-900/50 border border-white/5 rounded-xl p-4 hover:border-white/10 transition-colors">
          <div className="text-2xl font-black text-white mb-1">{stats.all}</div>
          <div className="text-xs text-gray-400 font-medium">Active</div>
        </div>
        <div className="bg-neutral-900/50 border border-amber-500/20 rounded-xl p-4 hover:border-amber-500/30 transition-colors">
          <div className="text-2xl font-black text-amber-400 mb-1">{stats.pending}</div>
          <div className="text-xs text-gray-400 font-medium">Pending</div>
        </div>
        <div className="bg-neutral-900/50 border border-emerald-500/20 rounded-xl p-4 hover:border-emerald-500/30 transition-colors">
          <div className="text-2xl font-black text-emerald-400 mb-1">{stats.confirmed}</div>
          <div className="text-xs text-gray-400 font-medium">Confirmed</div>
        </div>
        <div className="bg-neutral-900/50 border border-blue-500/20 rounded-xl p-4 hover:border-blue-500/30 transition-colors">
          <div className="text-2xl font-black text-blue-400 mb-1">{stats.completed}</div>
          <div className="text-xs text-gray-400 font-medium">Completed</div>
        </div>
        <div className="bg-neutral-900/50 border border-red-500/20 rounded-xl p-4 hover:border-red-500/30 transition-colors">
          <div className="text-2xl font-black text-red-400 mb-1">{stats.cancelled}</div>
          <div className="text-xs text-gray-400 font-medium">Cancelled</div>
        </div>
        <div className="bg-neutral-900/50 border border-gray-500/20 rounded-xl p-4 hover:border-gray-500/30 transition-colors">
          <div className="text-2xl font-black text-gray-400 mb-1">{stats.archived}</div>
          <div className="text-xs text-gray-400 font-medium">Archived</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <Input
            placeholder="Search by name, email, company, or service..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-neutral-900 border-white/10 text-white placeholder:text-gray-500 h-11"
          />
        </div>
        <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as any)}>
          <TabsList className="bg-neutral-900 border border-white/10 h-11">
            <TabsTrigger value="all" className="data-[state=active]:bg-white/10">
              All
            </TabsTrigger>
            <TabsTrigger value="pending" className="data-[state=active]:bg-amber-500/20 data-[state=active]:text-amber-400">
              Pending
            </TabsTrigger>
            <TabsTrigger value="confirmed" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400">
              Confirmed
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400">
              Completed
            </TabsTrigger>
            <TabsTrigger value="cancelled" className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400">
              Cancelled
            </TabsTrigger>
            <TabsTrigger value="archived" className="data-[state=active]:bg-gray-500/20 data-[state=active]:text-gray-400">
              Archived
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Results Count & Page Size */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">
          Showing <span className="text-white font-medium">{filteredReservations.length > 0 ? ((currentPage - 1) * pageSize + 1) : 0}-{Math.min(currentPage * pageSize, filteredReservations.length)}</span> of{" "}
          <span className="text-white font-medium">{filteredReservations.length}</span> reservations
        </p>
        <RowsPerPageSelect value={pageSize} onChange={handlePageSizeChange} />
      </div>

      {/* Table */}
      <ReservationsTable 
        reservations={filteredReservations}
        currentPage={currentPage}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={handlePageSizeChange}
        onBulkAction={handleBulkAction}
        onEditReservation={handleEditReservation}
      />

      {/* Form Modal */}
      <ReservationFormModal
        open={showFormModal}
        onClose={handleCloseModal}
        reservation={editingReservation}
      />
    </div>
  );
}
