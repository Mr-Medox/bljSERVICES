"use client";

import { Event, MessageTemplate } from "@/lib/types/admin";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
  Mail,
  Phone,
  Calendar,
  Clock,
  MessageSquare,
  AlertCircle,
  CheckCircle2,
  Edit,
  X,
  MessageCircle
} from "lucide-react";
import { useState } from "react";
import WhatsAppReplySection from "@/components/admin/messages/WhatsAppReplySection";

interface AppointmentDetailsModalProps {
  event: Event | null;
  open: boolean;
  onClose: () => void;
  onEdit: () => void;
  onComplete: () => void;
  onCancel: () => void;
  templates: MessageTemplate[];
}

export default function AppointmentDetailsModal({
  event,
  open,
  onClose,
  onEdit,
  onComplete,
  onCancel,
  templates
}: AppointmentDetailsModalProps) {
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  
  if (!event) return null;
  
  const getInitials = () => {
    if (!event.clientName) return '??';
    const names = event.clientName.split(' ');
    return names.length > 1
      ? `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase()
      : names[0].substring(0, 2).toUpperCase();
  };
  
  const getStatusColor = (status: Event['status']) => {
    switch (status) {
      case 'confirmed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'pending': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'completed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };
  
  const isUrgent = event.priority === 'urgent';
  
  // Convert event to message format for WhatsApp component
  const eventAsMessage = {
    id: event.id,
    firstName: event.clientName?.split(' ')[0] || '',
    lastName: event.clientName?.split(' ').slice(1).join(' ') || '',
    email: event.clientEmail || '',
    phone: event.clientPhone || '',
    message: event.description,
    status: 'read' as const,
    priority: event.priority || 'normal' as const,
    createdAt: event.createdAt,
  };
  
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-neutral-900 border-white/10 text-white max-h-[90vh] overflow-y-auto">
        <DialogTitle className="sr-only">
          Détails du rendez-vous - {event.clientName}
        </DialogTitle>
        {/* Header */}
        <div className="p-6 border-b border-white/5">
          <div className="flex items-start gap-4">
            <Avatar className="w-16 h-16 border-2 border-white/10">
              <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white text-xl font-bold">
                {getInitials()}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-2xl font-black text-white">
                  {event.clientName}
                </h2>
                {isUrgent && (
                  <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Urgent
                  </Badge>
                )}
              </div>
              
              <div className="space-y-1">
                {event.clientEmail && (
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Mail className="w-4 h-4" />
                    <a href={`mailto:${event.clientEmail}`} className="hover:text-cyan-400 transition-colors">
                      {event.clientEmail}
                    </a>
                  </div>
                )}
                {event.clientPhone && (
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Phone className="w-4 h-4" />
                    <a href={`tel:${event.clientPhone}`} className="hover:text-cyan-400 transition-colors">
                      {event.clientPhone}
                    </a>
                  </div>
                )}
              </div>
            </div>
            
            <Badge className={getStatusColor(event.status)}>
              {event.status}
            </Badge>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Appointment Details */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-bold text-white">Détails du rendez-vous</h3>
            </div>
            
            <div className="bg-neutral-900/50 border border-white/5 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Date</span>
                <span className="text-white font-medium">
                  {format(new Date(event.startDate), 'EEEE dd MMMM yyyy', { locale: fr })}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Heure</span>
                <span className="text-white font-medium">
                  {format(new Date(event.startDate), 'HH:mm')} - {format(new Date(event.endDate), 'HH:mm')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Service</span>
                <span className="text-white font-medium">{event.serviceType || event.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Type</span>
                <span className="text-white font-medium capitalize">{event.type}</span>
              </div>
            </div>
          </div>
          
          {/* Description */}
          {event.description && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <MessageSquare className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white">Description</h3>
              </div>
              <div className="bg-neutral-900/50 border border-white/5 rounded-xl p-4">
                <p className="text-gray-300 leading-relaxed">{event.description}</p>
              </div>
            </div>
          )}
          
          {/* Notes */}
          {event.notes && (
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                Notes
              </h3>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
                <p className="text-amber-200 text-sm">{event.notes}</p>
              </div>
            </div>
          )}
          
          <Separator className="bg-white/5" />
          
          {/* WhatsApp Reply Section */}
          {showWhatsApp && event.clientPhone ? (
            <WhatsAppReplySection
              message={eventAsMessage}
              templates={templates}
              onReplySent={() => setShowWhatsApp(false)}
            />
          ) : (
            <Button
              onClick={() => setShowWhatsApp(true)}
              disabled={!event.clientPhone}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Répondre via WhatsApp
            </Button>
          )}
        </div>
        
        {/* Actions Footer */}
        <div className="p-6 border-t border-white/5 bg-neutral-900/50">
          <div className="flex items-center gap-2">
            <Button
              onClick={onEdit}
              variant="outline"
              className="flex-1 border-white/10 text-white hover:bg-white/5"
            >
              <Edit className="w-4 h-4 mr-2" />
              Modifier
            </Button>
            {event.status !== 'completed' && (
              <Button
                onClick={onComplete}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Terminer
              </Button>
            )}
            {event.status !== 'cancelled' && (
              <Button
                onClick={onCancel}
                variant="outline"
                className="border-red-500/20 text-red-400 hover:bg-red-500/10"
              >
                <X className="w-4 h-4 mr-2" />
                Annuler
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
