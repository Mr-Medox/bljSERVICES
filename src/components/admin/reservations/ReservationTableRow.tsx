"use client";

import { Reservation } from "@/lib/types/admin";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import ReservationActionsMenu from "./ReservationActionsMenu";
import { Calendar, Clock, Mail, Building2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ReservationTableRowProps {
  reservation: Reservation;
  selected: boolean;
  onSelect: (id: string, checked: boolean) => void;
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

export default function ReservationTableRow({
  reservation,
  selected,
  onSelect,
  onAction,
}: ReservationTableRowProps) {
  const status = statusConfig[reservation.status];

  return (
    <tr 
      className="group border-b border-white/5 hover:bg-white/[0.02] transition-colors"
      onClick={() => onAction('view-details', reservation)}
    >
      {/* Checkbox */}
      <td className="px-4 py-4 w-12" onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={selected}
          onCheckedChange={(checked: boolean) => onSelect(reservation.id, checked)}
          className="border-white/20 data-[state=checked]:bg-cyan-500 data-[state=checked]:border-cyan-500"
        />
      </td>

      {/* Client Info */}
      <td className="px-4 py-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-white/10">
            <span className="text-sm font-bold text-white">
              {reservation.clientName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm font-semibold text-white truncate">
                {reservation.clientName}
              </p>
              {reservation.company && (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Building2 className="w-3 h-3" />
                  <span className="truncate max-w-[100px]">{reservation.company}</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Mail className="w-3 h-3" />
              <a 
                href={`mailto:${reservation.email}`}
                className="hover:text-cyan-400 transition-colors truncate"
                onClick={(e) => e.stopPropagation()}
              >
                {reservation.email}
              </a>
            </div>
          </div>
        </div>
      </td>

      {/* Service Type */}
      <td className="px-4 py-4 hidden lg:table-cell">
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/5">
            <div className={`w-2 h-2 rounded-full ${status.dot}`}></div>
            <span className="text-sm font-medium text-white whitespace-nowrap">
              {reservation.serviceType}
            </span>
          </div>
          {reservation.servicesRequested && reservation.servicesRequested.length > 1 && (
            <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs">
              +{reservation.servicesRequested.length - 1}
            </Badge>
          )}
        </div>
      </td>

      {/* Date & Time */}
      <td className="px-4 py-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-white">
            <Calendar className="w-3.5 h-3.5 text-gray-500" />
            <span className="font-medium">
              {new Date(reservation.preferredDate).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Clock className="w-3.5 h-3.5 text-gray-500" />
            <span>{reservation.preferredTime}</span>
          </div>
        </div>
      </td>

      {/* Status */}
      <td className="px-4 py-4">
        <Badge className={`${status.color} border font-medium`}>
          {status.label}
        </Badge>
      </td>

      {/* Submitted */}
      <td className="px-4 py-4 hidden xl:table-cell">
        <div className="text-xs text-gray-400">
          {formatDistanceToNow(new Date(reservation.submittedAt), { addSuffix: true })}
        </div>
      </td>

      {/* Actions */}
      <td className="px-4 py-4 w-12" onClick={(e) => e.stopPropagation()}>
        <ReservationActionsMenu reservation={reservation} onAction={onAction} />
      </td>
    </tr>
  );
}
