"use client";

import { Reservation } from "@/lib/types/admin";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Mail, Phone, Building2, MessageSquare } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ReservationCardProps {
  reservation: Reservation;
  onStatusChange?: (id: string, status: Reservation['status']) => void;
}

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-amber-500/10 text-amber-500 border-amber-500/20' },
  confirmed: { label: 'Confirmed', color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' },
  cancelled: { label: 'Cancelled', color: 'bg-red-500/10 text-red-500 border-red-500/20' },
  completed: { label: 'Completed', color: 'bg-blue-500/10 text-blue-500 border-blue-500/20' },
  archived: { label: 'Archived', color: 'bg-gray-500/10 text-gray-500 border-gray-500/20' },
};

export default function ReservationCard({ reservation, onStatusChange }: ReservationCardProps) {
  const status = statusConfig[reservation.status];

  return (
    <div className="group bg-neutral-900/50 backdrop-blur-sm border border-white/5 rounded-xl p-5 hover:border-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-black/20">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-bold text-white">{reservation.clientName}</h3>
            <Badge className={`${status.color} border`}>
              {status.label}
            </Badge>
          </div>
          <p className="text-sm text-gray-400">
            {formatDistanceToNow(new Date(reservation.submittedAt), { addSuffix: true })}
          </p>
        </div>
        <div className="text-xs font-mono text-gray-500">{reservation.id}</div>
      </div>

      {/* Service Type */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg mb-4">
        <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
        <span className="text-sm font-medium text-white">{reservation.serviceType}</span>
      </div>

      {/* Contact Info */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Mail className="w-4 h-4 text-gray-500" />
          <a href={`mailto:${reservation.email}`} className="hover:text-cyan-400 transition-colors">
            {reservation.email}
          </a>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Phone className="w-4 h-4 text-gray-500" />
          <a href={`tel:${reservation.phone}`} className="hover:text-cyan-400 transition-colors">
            {reservation.phone}
          </a>
        </div>
        {reservation.company && (
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Building2 className="w-4 h-4 text-gray-500" />
            <span>{reservation.company}</span>
          </div>
        )}
      </div>

      {/* Appointment Details */}
      <div className="flex items-center gap-4 mb-4 p-3 bg-white/5 rounded-lg">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Calendar className="w-4 h-4 text-cyan-400" />
          <span>{new Date(reservation.preferredDate).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
          })}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Clock className="w-4 h-4 text-cyan-400" />
          <span>{reservation.preferredTime}</span>
        </div>
      </div>

      {/* Message Preview */}
      {reservation.message && (
        <div className="mb-4 p-3 bg-white/5 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-4 h-4 text-gray-500" />
            <span className="text-xs font-medium text-gray-400">Message</span>
          </div>
          <p className="text-sm text-gray-300 line-clamp-2">{reservation.message}</p>
        </div>
      )}

      {/* Admin Notes */}
      {reservation.adminNotes && (
        <div className="mb-4 p-3 bg-amber-500/5 border border-amber-500/20 rounded-lg">
          <p className="text-xs text-amber-400">{reservation.adminNotes}</p>
        </div>
      )}

      {/* Actions */}
      {reservation.status === 'pending' && onStatusChange && (
        <div className="flex gap-2 pt-4 border-t border-white/5">
          <Button
            size="sm"
            onClick={() => onStatusChange(reservation.id, 'confirmed')}
            className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white"
          >
            Confirm
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onStatusChange(reservation.id, 'cancelled')}
            className="flex-1 border-red-500/20 text-red-400 hover:bg-red-500/10"
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
}
