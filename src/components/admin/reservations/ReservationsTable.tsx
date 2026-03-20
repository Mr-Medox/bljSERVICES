"use client";

import { useState } from "react";
import { Reservation } from "@/lib/types/admin";
import { updateReservation, deleteReservation } from "@/lib/api/reservations";
import { useQueryClient } from "@tanstack/react-query";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import ReservationTableRow from "./ReservationTableRow";
import ReservationDetailModal from "../dashboard/ReservationDetailModal";
import PaginationControls from "./PaginationControls";
import { 
  CheckCircle2, 
  XCircle, 
  Archive, 
  Trash2,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ReservationsTableProps {
  reservations: Reservation[];
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onBulkAction?: (action: string, ids: string[]) => void;
  onEditReservation?: (reservation: Reservation) => void;
}

export default function ReservationsTable({ 
  reservations,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  onBulkAction,
  onEditReservation
}: ReservationsTableProps) {
  const queryClient = useQueryClient();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Calculate pagination
  const totalItems = reservations.length;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedReservations = reservations.slice(startIndex, endIndex);

  const allSelected = paginatedReservations.length > 0 && selectedIds.length === paginatedReservations.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < paginatedReservations.length;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(paginatedReservations.map(r => r.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handlePageChange = (page: number) => {
    onPageChange(page);
    setSelectedIds([]); // Clear selections when changing pages
  };

  const handlePageSizeChange = (size: number) => {
    onPageSizeChange(size);
    setSelectedIds([]); // Clear selections
  };

  const handleSelect = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
    }
  };

  const handleAction = (action: string, reservation: Reservation) => {
    if (action === 'view-details') {
      setSelectedReservation(reservation);
      setShowDetailModal(true);
    } else if (action === 'edit') {
      if (onEditReservation) {
        onEditReservation(reservation);
      }
    } else if (action === 'confirm' || action === 'cancel' || action === 'complete' || action === 'archive' || action === 'restore') {
      handleStatusChange(reservation, action);
    } else if (action === 'delete') {
      handleDelete(reservation);
    }
  };

  const handleStatusChange = async (reservation: Reservation, action: string) => {
    const statusMap: Record<string, Reservation['status']> = {
      confirm: 'confirmed',
      cancel: 'cancelled',
      complete: 'completed',
      archive: 'archived',
      restore: 'pending',
    };

    const newStatus = statusMap[action];
    if (!newStatus) return;

    try {
      await updateReservation(reservation.id, { status: newStatus });
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
    } catch (error) {
      console.error('Status update error:', error);
    }
  };

  const handleDelete = async (reservation: Reservation) => {
    try {
      await deleteReservation(reservation.id);
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const handleBulkAction = (action: string) => {
    if (onBulkAction) {
      onBulkAction(action, selectedIds);
    }
    setSelectedIds([]);
  };

  const canBulkConfirm = selectedIds.every(id => {
    const res = reservations.find(r => r.id === id);
    return res?.status === 'pending';
  });

  const canBulkCancel = selectedIds.every(id => {
    const res = reservations.find(r => r.id === id);
    return res?.status === 'pending' || res?.status === 'confirmed';
  });

  return (
    <>
      <div className="bg-neutral-900/50 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden">
        {/* Bulk Actions Bar */}
        <AnimatePresence>
          {selectedIds.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-cyan-500/10 border-b border-cyan-500/20 px-6 py-3 overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-cyan-400">
                  <AlertCircle className="w-4 h-4" />
                  <span>{selectedIds.length} selected</span>
                </div>
                <div className="flex items-center gap-2">
                  {canBulkConfirm && (
                    <Button
                      size="sm"
                      onClick={() => handleBulkAction('confirm')}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white h-8"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                      Confirm
                    </Button>
                  )}
                  {canBulkCancel && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleBulkAction('cancel')}
                      className="border-red-500/20 text-red-400 hover:bg-red-500/10 h-8"
                    >
                      <XCircle className="w-3.5 h-3.5 mr-1.5" />
                      Cancel
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleBulkAction('archive')}
                    className="border-white/10 text-white hover:bg-white/5 h-8"
                  >
                    <Archive className="w-3.5 h-3.5 mr-1.5" />
                    Archive
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleBulkAction('delete')}
                    className="border-red-500/20 text-red-400 hover:bg-red-500/10 h-8"
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                    Delete
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02]">
                <th className="px-4 py-3 text-left w-12">
                  <Checkbox
                    checked={allSelected}
                    onCheckedChange={handleSelectAll}
                    className="border-white/20 data-[state=checked]:bg-cyan-500 data-[state=checked]:border-cyan-500"
                    aria-label={someSelected ? "Indeterminate" : allSelected ? "Deselect all" : "Select all"}
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">
                  Service
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Appointment
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider hidden xl:table-cell">
                  Submitted
                </th>
                <th className="px-4 py-3 w-12"></th>
              </tr>
            </thead>
            <tbody>
              {paginatedReservations.map((reservation) => (
                <ReservationTableRow
                  key={reservation.id}
                  reservation={reservation}
                  selected={selectedIds.includes(reservation.id)}
                  onSelect={handleSelect}
                  onAction={handleAction}
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {totalItems === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-gray-600" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">No reservations found</h3>
            <p className="text-gray-400 text-sm">Try adjusting your filters or search query</p>
          </div>
        )}

        {/* Pagination Controls */}
        {totalItems > 0 && (
          <PaginationControls
            currentPage={currentPage}
            pageSize={pageSize}
            totalItems={totalItems}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        )}
      </div>

      {/* Detail Modal */}
      <ReservationDetailModal
        reservation={selectedReservation}
        open={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedReservation(null);
        }}
      />
    </>
  );
}
