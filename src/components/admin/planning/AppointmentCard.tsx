"use client";

import { Event } from "@/lib/types/admin";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { MessageCircle, Edit, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import AppointmentActionsMenu from "./AppointmentActionsMenu";

interface AppointmentCardProps {
  event: Event;
  onClick: () => void;
  onWhatsApp: () => void;
  onEdit: () => void;
  onConfirm: () => void;
  onCancel: () => void;
  onComplete: () => void;
  onReschedule: () => void;
  onDelete: () => void;
}

export default function AppointmentCard({ 
  event, 
  onClick, 
  onWhatsApp, 
  onEdit,
  onConfirm,
  onCancel,
  onComplete,
  onReschedule,
  onDelete,
}: AppointmentCardProps) {
  const getStatusColor = (status: Event['status']) => {
    switch (status) {
      case 'confirmed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'pending': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'completed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };
  
  const getBorderColor = (status: Event['status']) => {
    switch (status) {
      case 'confirmed': return 'border-l-emerald-500';
      case 'pending': return 'border-l-amber-500';
      case 'completed': return 'border-l-blue-500';
      case 'cancelled': return 'border-l-red-500';
      default: return 'border-l-gray-500';
    }
  };
  
  const startTime = format(new Date(event.startDate), 'HH:mm');
  const endTime = format(new Date(event.endDate), 'HH:mm');
  const isUrgent = event.priority === 'urgent';
  
  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!event.clientPhone) {
      return;
    }
    
    // Clean phone number (remove spaces, dashes, etc.)
    const cleanPhone = event.clientPhone.replace(/[\s\-\(\)]/g, '');
    
    // Format date for message
    const appointmentDate = format(new Date(event.startDate), 'dd/MM/yyyy');
    const appointmentTime = `${startTime} - ${endTime}`;
    
    // Create pre-filled message
    const message = `Bonjour ${event.clientName},

Concernant votre rendez-vous :
📅 Date : ${appointmentDate}
🕐 Heure : ${appointmentTime}
💼 Service : ${event.serviceType || event.type}

Nous vous confirmons votre rendez-vous. N'hésitez pas si vous avez des questions.

Cordialement,
L'équipe BLJ Services`;
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, '_blank');
  };
  
  return (
    <motion.div
      whileHover={{ scale: 1.02, x: 4 }}
      onClick={onClick}
      className={`
        relative p-3 rounded-lg border-l-4 border bg-neutral-900/50 border-white/5
        hover:bg-neutral-900/70 hover:border-white/10 transition-all cursor-pointer
        ${getBorderColor(event.status)}
      `}
    >
      {/* Urgent indicator */}
      {isUrgent && (
        <div className="absolute top-2 right-2">
          <AlertCircle className="w-4 h-4 text-red-400" />
        </div>
      )}
      
      {/* Time and Status */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-bold text-white">
          {startTime} - {endTime}
        </span>
        <Badge className={`${getStatusColor(event.status)} text-[10px] px-2 py-0 h-5`}>
          {event.status}
        </Badge>
      </div>
      
      {/* Client Name */}
      <div className="text-white font-semibold mb-1 truncate">
        {event.clientName}
      </div>
      
      {/* Service Type */}
      <div className="text-gray-400 text-xs mb-3 truncate">
        {event.serviceType || event.type}
      </div>
      
      {/* Quick Actions */}
      <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleWhatsAppClick}
          disabled={!event.clientPhone}
          className="h-7 px-2 text-emerald-400 hover:bg-emerald-500/10 disabled:opacity-50 disabled:cursor-not-allowed"
          title={event.clientPhone ? "Envoyer un message WhatsApp" : "Numéro de téléphone manquant"}
        >
          <MessageCircle className="w-3.5 h-3.5" />
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={onEdit}
          className="h-7 px-2 text-cyan-400 hover:bg-cyan-500/10"
        >
          <Edit className="w-3.5 h-3.5" />
        </Button>
        <AppointmentActionsMenu
          event={event}
          onView={onClick}
          onEdit={onEdit}
          onConfirm={onConfirm}
          onCancel={onCancel}
          onComplete={onComplete}
          onReschedule={onReschedule}
          onDelete={onDelete}
        />
      </div>
    </motion.div>
  );
}
