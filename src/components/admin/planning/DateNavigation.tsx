"use client";

import { useState } from "react";
import { addDays, startOfWeek, format } from "date-fns";
import { fr } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import DayCard from "./DayCard";
import { Event } from "@/lib/types/admin";

interface DateNavigationProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  events: Event[];
}

export default function DateNavigation({ selectedDate, onDateChange, events }: DateNavigationProps) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 }); // Monday
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  
  // Count appointments per day
  const getAppointmentCount = (date: Date) => {
    return events.filter(event => {
      const eventDate = new Date(event.startDate);
      return (
        eventDate.getDate() === date.getDate() &&
        eventDate.getMonth() === date.getMonth() &&
        eventDate.getFullYear() === date.getFullYear()
      );
    }).length;
  };
  
  const handlePrevWeek = () => {
    onDateChange(addDays(selectedDate, -7));
  };
  
  const handleNextWeek = () => {
    onDateChange(addDays(selectedDate, 7));
  };
  
  const handleToday = () => {
    onDateChange(new Date());
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      onDateChange(date);
      setIsCalendarOpen(false);
    }
  };
  
  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrevWeek}
            className="border-white/10 text-white hover:bg-white/5"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleToday}
            className="border-white/10 text-white hover:bg-white/5"
          >
            Aujourd'hui
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleNextWeek}
            className="border-white/10 text-white hover:bg-white/5"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="text-lg font-bold text-white capitalize">
          {format(weekStart, 'MMMM yyyy', { locale: fr })}
        </div>
        
        <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="border-white/10 text-white hover:bg-white/5 hover:border-cyan-500/50 transition-colors"
            >
              <CalendarIcon className="w-4 h-4 mr-2" />
              Calendrier
            </Button>
          </PopoverTrigger>
          <PopoverContent 
            className="w-auto p-0 bg-neutral-900 border-white/10" 
            align="end"
          >
            <Calendar
              selected={selectedDate}
              onSelect={handleDateSelect}
            />
          </PopoverContent>
        </Popover>
      </div>
      
      {/* Week Days */}
      <div className="grid grid-cols-7 gap-3">
        {days.map((day) => (
          <DayCard
            key={day.toISOString()}
            date={day}
            appointmentCount={getAppointmentCount(day)}
            selected={
              day.getDate() === selectedDate.getDate() &&
              day.getMonth() === selectedDate.getMonth() &&
              day.getFullYear() === selectedDate.getFullYear()
            }
            onClick={() => onDateChange(day)}
          />
        ))}
      </div>
    </div>
  );
}
