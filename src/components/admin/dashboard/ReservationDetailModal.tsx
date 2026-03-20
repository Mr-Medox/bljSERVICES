"use client";

import { Reservation } from "@/lib/types/admin";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  Calendar, 
  Clock, 
  Mail, 
  Phone, 
  Building2, 
  MessageSquare,
  User,
  CheckCircle2,
  XCircle,
  FileText
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";

interface ReservationDetailModalProps {
  reservation: Reservation | null;
  open: boolean;
  onClose: () => void;
  onStatusChange?: (id: string, status: Reservation['status']) => void;
}

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-amber-500/10 text-amber-500 border-amber-500/20' },
  confirmed: { label: 'Confirmed', color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' },
  cancelled: { label: 'Cancelled', color: 'bg-red-500/10 text-red-500 border-red-500/20' },
  completed: { label: 'Completed', color: 'bg-blue-500/10 text-blue-500 border-blue-500/20' },
  archived: { label: 'Archived', color: 'bg-gray-500/10 text-gray-500 border-gray-500/20' },
};

export default function ReservationDetailModal({ 
  reservation, 
  open, 
  onClose,
  onStatusChange 
}: ReservationDetailModalProps) {
  const [adminNotes, setAdminNotes] = useState(reservation?.adminNotes || '');

  if (!reservation) return null;

  const status = statusConfig[reservation.status];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-neutral-900 border-white/10 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl font-black text-white mb-2">
                Reservation Details
              </DialogTitle>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-400 font-mono">{reservation.id}</span>
                <Badge className={`${status.color} border`}>
                  {status.label}
                </Badge>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Client Information */}
          <div className="bg-white/5 rounded-xl p-4 space-y-3">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">
              Client Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-lg">
                  <User className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Name</p>
                  <p className="text-sm font-medium text-white">{reservation.clientName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-lg">
                  <Mail className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Email</p>
                  <a 
                    href={`mailto:${reservation.email}`} 
                    className="text-sm font-medium text-white hover:text-cyan-400 transition-colors"
                  >
                    {reservation.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-lg">
                  <Phone className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Phone</p>
                  <a 
                    href={`tel:${reservation.phone}`} 
                    className="text-sm font-medium text-white hover:text-cyan-400 transition-colors"
                  >
                    {reservation.phone}
                  </a>
                </div>
              </div>
              {reservation.company && (
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/5 rounded-lg">
                    <Building2 className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Company</p>
                    <p className="text-sm font-medium text-white">{reservation.company}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Service & Appointment */}
          <div className="bg-white/5 rounded-xl p-4 space-y-3">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">
              Service & Appointment
            </h3>
            <div className="space-y-3">
              {/* Services Requested */}
              <div className="flex items-start gap-3">
                <div className="p-2 bg-white/5 rounded-lg flex-shrink-0">
                  <FileText className="w-4 h-4 text-purple-400" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-400 mb-2">Services Requested</p>
                  <div className="flex flex-wrap gap-2">
                    {reservation.servicesRequested && reservation.servicesRequested.length > 0 ? (
                      reservation.servicesRequested.map((service, index) => (
                        <Badge
                          key={index}
                          className={`${
                            index === 0
                              ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                              : 'bg-white/10 text-gray-300 border-white/10'
                          }`}
                        >
                          {service}
                          {index === 0 && ' (Primary)'}
                        </Badge>
                      ))
                    ) : (
                      <Badge className="bg-white/10 text-gray-300 border-white/10">
                        {reservation.serviceType}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Meeting Type */}
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-lg">
                  <FileText className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Meeting Type</p>
                  <p className="text-sm font-medium text-white capitalize">
                    {reservation.meetingType?.replace('_', ' ') || 'Not specified'}
                  </p>
                </div>
              </div>

              {/* Date & Time */}
              {reservation.preferredDate && (
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/5 rounded-lg">
                      <Calendar className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Preferred Date</p>
                      <p className="text-sm font-medium text-white">
                        {new Date(reservation.preferredDate).toLocaleDateString('en-US', { 
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long', 
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                  {reservation.preferredTime && (
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white/5 rounded-lg">
                        <Clock className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Time</p>
                        <p className="text-sm font-medium text-white">{reservation.preferredTime}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Client Message */}
          {reservation.message && (
            <div className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <MessageSquare className="w-4 h-4 text-gray-400" />
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide">
                  Client Message
                </h3>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">{reservation.message}</p>
            </div>
          )}

          {/* Admin Notes */}
          <div className="bg-white/5 rounded-xl p-4">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">
              Admin Notes (Internal)
            </h3>
            <Textarea
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Add internal notes about this reservation..."
              className="bg-neutral-800 border-white/10 text-white placeholder:text-gray-500 min-h-[100px]"
            />
          </div>

          {/* Metadata */}
          <div className="text-xs text-gray-500 flex items-center justify-between pt-4 border-t border-white/5">
            <span>
              Submitted {formatDistanceToNow(new Date(reservation.submittedAt), { addSuffix: true })}
            </span>
            <span>{new Date(reservation.submittedAt).toLocaleString()}</span>
          </div>

          {/* Actions */}
          {reservation.status === 'pending' && onStatusChange && (
            <div className="flex gap-3 pt-4 border-t border-white/5">
              <Button
                onClick={() => {
                  onStatusChange(reservation.id, 'confirmed');
                  onClose();
                }}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Confirm Reservation
              </Button>
              <Button
                onClick={() => {
                  onStatusChange(reservation.id, 'cancelled');
                  onClose();
                }}
                variant="outline"
                className="flex-1 border-red-500/20 text-red-400 hover:bg-red-500/10"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
