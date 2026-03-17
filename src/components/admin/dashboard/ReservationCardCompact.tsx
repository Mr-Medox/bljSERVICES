"use client";

import { Reservation } from "@/lib/types/admin";
import { Badge } from "@/components/ui/badge";
import ReservationActionsMenu from "../reservations/ReservationActionsMenu";
import { Calendar, Clock, Mail, Building2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ReservationCardCompactProps {
  reservation: Reservation;
  onAction: (action: string, reservation: Reservation) => void;
}

const statusConfig = {
  pending: { 
    label: 'Pending', 
    color: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    dot: 'bg-amber-500'
  },
  confirmed: { 
    label: 'Confirmed', 
    color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    dot: 'bg-emerald-500'
  },
  cancelled: { 
    label: 'Cancelled', 
    color: 'bg-red-500/10 text-red-500 border-red-500/20',
    dot: 'bg-red-500'
  },
  completed: { 
    label: 'Completed', 
    color: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    dot: 'bg-blue-500'
  },
  archived: { 
    label: 'Archived', 
    color: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
    dot: 'bg-gray-500'
  },
};

export default function ReservationCardCompact({ reservation, onAction }: ReservationCardCompactProps) {
  const status = statusConfig[reservation.status];

  return (
    <div 
      className="group bg-neutral-900/50 backdrop-blur-sm border border-white/5 rounded-xl p-5 hover:border-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-black/20 cursor-pointer"
      onClick={() => onAction('view-details', reservation)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-white/10">
              <span className="text-sm font-bold text-white">
                {reservation.clientName.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-bold text-white truncate">{reservation.clientName}</h3>
              <p className="text-xs text-gray-400">
                {formatDistanceToNow(new Date(reservation.submittedAt), { addSuffix: true })}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <Badge className={`${status.color} border text-xs`}>
            {status.label}
          </Badge>
          <ReservationActionsMenu reservation={reservation} onAction={onAction} />
        </div>
      </div>

      {/* Service Type */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg mb-4">
        <div className={`w-2 h-2 rounded-full ${status.dot}`}></div>
        <span className="text-sm font-medium text-white">{reservation.serviceType}</span>
      </div>

      {/* Contact Info */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Mail className="w-3.5 h-3.5 text-gray-500" />
          <a 
            href={`mailto:${reservation.email}`} 
            className="hover:text-cyan-400 transition-colors truncate"
            onClick={(e) => e.stopPropagation()}
          >
            {reservation.email}
          </a>
        </div>
        {reservation.company && (
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Building2 className="w-3.5 h-3.5 text-gray-500" />
            <span className="truncate">{reservation.company}</span>
          </div>
        )}
      </div>

      {/* Appointment Details */}
      <div className="flex items-center gap-4 p-3 bg-white/5 rounded-lg">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
          <span>{new Date(reservation.preferredDate).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric'
          })}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>{reservation.preferredTime}</span>
        </div>
      </div>
    </div>
  );
}
