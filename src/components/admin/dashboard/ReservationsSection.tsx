"use client";

import { useState } from "react";
import { Reservation } from "@/lib/types/admin";
import ReservationCardCompact from "./ReservationCardCompact";
import ReservationDetailModal from "./ReservationDetailModal";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Filter } from "lucide-react";
import { motion } from "framer-motion";

interface ReservationsSectionProps {
  reservations: Reservation[];
}

export default function ReservationsSection({ reservations }: ReservationsSectionProps) {
  const [filter, setFilter] = useState<'all' | Reservation['status']>('all');
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const filteredReservations = filter === 'all' 
    ? reservations.filter(r => r.status !== 'archived')
    : reservations.filter(r => r.status === filter);

  const pendingCount = reservations.filter(r => r.status === 'pending').length;
  const confirmedCount = reservations.filter(r => r.status === 'confirmed').length;

  const handleAction = (action: string, reservation: Reservation) => {
    if (action === 'view-details') {
      setSelectedReservation(reservation);
      setShowDetailModal(true);
    } else {
      console.log(`Action: ${action}`, reservation.id);
      // TODO: Implement other actions
    }
  };

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-white mb-1">Recent Reservations</h2>
            <p className="text-gray-400 text-sm">Manage client booking requests</p>
          </div>
          <a href="/admin/reservations">
            <Button 
              variant="outline" 
              className="border-white/10 text-white hover:bg-white/5 flex items-center gap-2"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </a>
        </div>

        {/* Filters */}
        <Tabs value={filter} onValueChange={(v) => setFilter(v as any)} className="w-full">
          <TabsList className="bg-neutral-900 border border-white/10 p-1">
            <TabsTrigger value="all" className="data-[state=active]:bg-white/10">
              All ({reservations.filter(r => r.status !== 'archived').length})
            </TabsTrigger>
            <TabsTrigger value="pending" className="data-[state=active]:bg-amber-500/20 data-[state=active]:text-amber-400">
              Pending ({pendingCount})
            </TabsTrigger>
            <TabsTrigger value="confirmed" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400">
              Confirmed ({confirmedCount})
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400">
              Completed
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Reservations Grid */}
        {filteredReservations.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4"
          >
            {filteredReservations.slice(0, 6).map((reservation, index) => (
              <motion.div
                key={reservation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                layout
              >
                <ReservationCardCompact 
                  reservation={reservation} 
                  onAction={handleAction}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12 bg-neutral-900/50 border border-white/5 rounded-xl">
            <Filter className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No reservations found</p>
          </div>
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
