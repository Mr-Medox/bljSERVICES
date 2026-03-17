"use client";

import { Event } from "@/lib/types/admin";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import AppointmentCard from "./AppointmentCard";

interface TimeSlotRowProps {
  hour: number;
  events: Event[];
  capacity: number;
  onAddAppointment: () => void;
  onEventClick: (event: Event) => void;
  onWhatsApp: (event: Event) => void;
  onEdit: (event: Event) => void;
  onConfirm: (event: Event) => void;
  onCancel: (event: Event) => void;
  onComplete: (event: Event) => void;
  onReschedule: (event: Event) => void;
  onDelete: (event: Event) => void;
}

export default function TimeSlotRow({
  hour,
  events,
  capacity,
  onAddAppointment,
  onEventClick,
  onWhatsApp,
  onEdit,
  onConfirm,
  onCancel,
  onComplete,
  onReschedule,
  onDelete,
}: TimeSlotRowProps) {
  const timeLabel = `${hour.toString().padStart(2, '0')}:00`;
  const isFull = events.length >= capacity;
  const available = capacity - events.length;
  
  return (
    <div className="grid grid-cols-[80px_1fr] border-b border-white/5 min-h-[100px]">
      {/* Time Label */}
      <div className="flex items-start justify-end pr-4 pt-2">
        <span className="text-sm font-semibold text-gray-500">{timeLabel}</span>
      </div>
      
      {/* Appointments Area */}
      <div className="relative p-2 hover:bg-white/[0.02] transition-colors group">
        {/* Capacity Indicator - Bottom Right with Glassmorphism */}
        {events.length > 0 && (
          <div className="absolute bottom-2 right-2 z-20 flex items-center gap-1.5 text-xs bg-neutral-900/90 backdrop-blur-sm border border-white/10 rounded-full px-2.5 py-1 shadow-lg">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: capacity }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full ${
                    i < events.length
                      ? isFull
                        ? 'bg-red-400'
                        : available === 1
                        ? 'bg-amber-400'
                        : 'bg-emerald-400'
                      : 'bg-gray-700'
                  }`}
                />
              ))}
            </div>
            <span className={`font-medium ${
              isFull ? 'text-red-400' : available === 1 ? 'text-amber-400' : 'text-emerald-400'
            }`}>
              {events.length}/{capacity}
            </span>
          </div>
        )}
        
        {/* Appointments */}
        {events.length > 0 ? (
          <div className="space-y-2">
            {events.map((event) => (
              <AppointmentCard
                key={event.id}
                event={event}
                onClick={() => onEventClick(event)}
                onWhatsApp={() => onWhatsApp(event)}
                onEdit={() => onEdit(event)}
                onConfirm={() => onConfirm(event)}
                onCancel={() => onCancel(event)}
                onComplete={() => onComplete(event)}
                onReschedule={() => onReschedule(event)}
                onDelete={() => onDelete(event)}
              />
            ))}
          </div>
        ) : (
          /* Empty Slot */
          <div className="flex items-center justify-center h-full opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="outline"
              size="sm"
              onClick={onAddAppointment}
              className="border-dashed border-white/20 text-gray-400 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-500/10"
            >
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un rendez-vous
            </Button>
          </div>
        )}
        
        {/* Full Indicator */}
        {isFull && (
          <div className="absolute inset-0 bg-red-500/5 border border-red-500/20 rounded-lg pointer-events-none" />
        )}
      </div>
    </div>
  );
}
