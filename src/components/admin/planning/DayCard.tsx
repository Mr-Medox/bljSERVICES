"use client";

import { format, isSameDay, isPast, isToday } from "date-fns";
import { fr } from "date-fns/locale";
import { motion } from "framer-motion";

interface DayCardProps {
  date: Date;
  appointmentCount: number;
  selected: boolean;
  onClick: () => void;
}

export default function DayCard({ date, appointmentCount, selected, onClick }: DayCardProps) {
  const isCurrentDay = isToday(date);
  const isPastDay = isPast(date) && !isCurrentDay;
  
  const dayName = format(date, 'EEE', { locale: fr });
  const dayNumber = format(date, 'd');
  
  // Generate dots for appointment count (max 5)
  const dots = Math.min(appointmentCount, 5);
  
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        relative p-4 rounded-xl border transition-all min-w-[100px]
        ${selected 
          ? 'bg-cyan-500/20 border-cyan-500/50 shadow-lg shadow-cyan-500/20' 
          : isPastDay
          ? 'bg-neutral-900/30 border-white/5 hover:border-white/10'
          : 'bg-neutral-900/50 border-white/10 hover:border-white/20'
        }
        ${isPastDay ? 'opacity-60' : ''}
      `}
    >
      {/* Today indicator */}
      {isCurrentDay && (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute top-2 right-2 w-2 h-2 bg-cyan-400 rounded-full"
        />
      )}
      
      {/* Day name */}
      <div className={`
        text-xs font-semibold uppercase tracking-wider mb-1
        ${selected ? 'text-cyan-400' : isPastDay ? 'text-gray-600' : 'text-gray-400'}
      `}>
        {dayName}
      </div>
      
      {/* Day number */}
      <div className={`
        text-2xl font-black mb-2
        ${selected ? 'text-white' : isPastDay ? 'text-gray-600' : 'text-white'}
      `}>
        {dayNumber}
      </div>
      
      {/* Appointment count - Number badge only */}
      <div className="flex items-center justify-center" aria-label={`${appointmentCount} rendez-vous`}>
        {/* Number Badge */}
        <div className={`
          px-3 py-1 rounded-full text-sm font-bold transition-colors min-w-[32px] text-center
          ${appointmentCount === 0 
            ? 'text-gray-600' 
            : appointmentCount <= 2
            ? selected 
              ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/50'
              : 'bg-emerald-500/20 text-emerald-400'
            : appointmentCount <= 5
            ? selected
              ? 'bg-amber-500/30 text-amber-300 border border-amber-500/50'
              : 'bg-amber-500/20 text-amber-400'
            : selected
              ? 'bg-red-500/30 text-red-300 border border-red-500/50'
              : 'bg-red-500/20 text-red-400'
          }
        `}>
          {appointmentCount}
        </div>
      </div>
    </motion.button>
  );
}
