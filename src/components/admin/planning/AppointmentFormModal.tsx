"use client";

import { useState, useEffect } from "react";
import { Event } from "@/lib/types/admin";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Clock, User, Mail, Phone, Briefcase, AlertCircle } from "lucide-react";
import { format } from "date-fns";

interface AppointmentFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: AppointmentFormData) => void;
  mode: 'create' | 'edit';
  event?: Event | null;
  prefilledDate?: Date;
  prefilledHour?: number;
  capacity?: number;
  currentSlotCount?: number;
}

export interface AppointmentFormData {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  serviceType: string;
  date: string;
  startTime: string;
  endTime: string;
  priority: 'normal' | 'urgent';
  notes: string;
}

const serviceTypes = [
  "Consultation initiale",
  "Développement web",
  "Design graphique",
  "Marketing digital",
  "Maintenance site",
  "Formation",
  "Audit SEO",
  "Autre",
];

const timeSlots = Array.from({ length: 12 }, (_, i) => {
  const hour = i + 8;
  return {
    value: `${hour.toString().padStart(2, '0')}:00`,
    label: `${hour.toString().padStart(2, '0')}:00`,
  };
});

export default function AppointmentFormModal({
  open,
  onClose,
  onSubmit,
  mode,
  event,
  prefilledDate,
  prefilledHour,
  capacity = 3,
  currentSlotCount = 0,
}: AppointmentFormModalProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    serviceType: "",
    date: prefilledDate ? format(prefilledDate, 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'),
    startTime: prefilledHour ? `${prefilledHour.toString().padStart(2, '0')}:00` : "09:00",
    endTime: prefilledHour ? `${(prefilledHour + 1).toString().padStart(2, '0')}:00` : "10:00",
    priority: "normal",
    notes: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load event data in edit mode
  useEffect(() => {
    if (mode === 'edit' && event) {
      const startDate = new Date(event.startDate);
      const endDate = new Date(event.endDate);
      
      setFormData({
        clientName: event.clientName || "",
        clientEmail: event.clientEmail || "",
        clientPhone: event.clientPhone || "",
        serviceType: event.serviceType || "",
        date: format(startDate, 'yyyy-MM-dd'),
        startTime: format(startDate, 'HH:mm'),
        endTime: format(endDate, 'HH:mm'),
        priority: event.priority || "normal",
        notes: event.notes || "",
      });
    }
  }, [mode, event]);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof AppointmentFormData, string>> = {};

    if (!formData.clientName.trim()) {
      newErrors.clientName = "Le nom du client est requis";
    }
    if (!formData.clientEmail.trim()) {
      newErrors.clientEmail = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.clientEmail)) {
      newErrors.clientEmail = "Email invalide";
    }
    if (!formData.clientPhone.trim()) {
      newErrors.clientPhone = "Le téléphone est requis";
    }
    if (!formData.serviceType) {
      newErrors.serviceType = "Le type de service est requis";
    }
    if (!formData.date) {
      newErrors.date = "La date est requise";
    }
    if (!formData.startTime) {
      newErrors.startTime = "L'heure de début est requise";
    }
    if (!formData.endTime) {
      newErrors.endTime = "L'heure de fin est requise";
    }

    // Check if end time is after start time
    if (formData.startTime && formData.endTime) {
      const [startHour, startMin] = formData.startTime.split(':').map(Number);
      const [endHour, endMin] = formData.endTime.split(':').map(Number);
      if (endHour < startHour || (endHour === startHour && endMin <= startMin)) {
        newErrors.endTime = "L'heure de fin doit être après l'heure de début";
      }
    }

    // Check capacity (only in create mode)
    if (mode === 'create' && currentSlotCount >= capacity) {
      newErrors.startTime = "Ce créneau est complet";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      onSubmit(formData);
      handleClose();
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      clientName: "",
      clientEmail: "",
      clientPhone: "",
      serviceType: "",
      date: format(new Date(), 'yyyy-MM-dd'),
      startTime: "09:00",
      endTime: "10:00",
      priority: "normal",
      notes: "",
    });
    setErrors({});
    setIsSubmitting(false);
    onClose();
  };

  const isFull = mode === 'create' && currentSlotCount >= capacity;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-neutral-900 border-white/10 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-cyan-400" />
            {mode === 'create' ? 'Nouveau rendez-vous' : 'Modifier le rendez-vous'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Capacity Warning */}
          {isFull && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-400 font-semibold text-sm">Créneau complet</p>
                <p className="text-red-300 text-xs mt-1">
                  Ce créneau horaire a atteint sa capacité maximale ({capacity} rendez-vous).
                </p>
              </div>
            </div>
          )}

          {/* Client Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
              Informations client
            </h3>
            
            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="clientName" className="text-gray-300 flex items-center gap-2 mb-2">
                  <User className="w-4 h-4" />
                  Nom complet *
                </Label>
                <Input
                  id="clientName"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  className="bg-neutral-800 border-white/10 text-white placeholder:text-gray-500"
                  placeholder="Jean Dupont"
                />
                {errors.clientName && (
                  <p className="text-red-400 text-xs mt-1">{errors.clientName}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="clientEmail" className="text-gray-300 flex items-center gap-2 mb-2">
                    <Mail className="w-4 h-4" />
                    Email *
                  </Label>
                  <Input
                    id="clientEmail"
                    type="email"
                    value={formData.clientEmail}
                    onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                    className="bg-neutral-800 border-white/10 text-white placeholder:text-gray-500"
                    placeholder="jean@example.com"
                  />
                  {errors.clientEmail && (
                    <p className="text-red-400 text-xs mt-1">{errors.clientEmail}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="clientPhone" className="text-gray-300 flex items-center gap-2 mb-2">
                    <Phone className="w-4 h-4" />
                    Téléphone *
                  </Label>
                  <Input
                    id="clientPhone"
                    type="tel"
                    value={formData.clientPhone}
                    onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                    className="bg-neutral-800 border-white/10 text-white placeholder:text-gray-500"
                    placeholder="+33 6 12 34 56 78"
                  />
                  {errors.clientPhone && (
                    <p className="text-red-400 text-xs mt-1">{errors.clientPhone}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Appointment Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
              Détails du rendez-vous
            </h3>

            <div>
              <Label htmlFor="serviceType" className="text-gray-300 flex items-center gap-2 mb-2">
                <Briefcase className="w-4 h-4" />
                Type de service *
              </Label>
              <Select
                value={formData.serviceType}
                onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
              >
                <SelectTrigger className="bg-neutral-800 border-white/10 text-white hover:bg-neutral-800/80">
                  <SelectValue placeholder="Sélectionner un service" />
                </SelectTrigger>
                <SelectContent className="bg-neutral-800 border-white/10">
                  {serviceTypes.map((service) => (
                    <SelectItem 
                      key={service} 
                      value={service} 
                      className="text-white hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                    >
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.serviceType && (
                <p className="text-red-400 text-xs mt-1">{errors.serviceType}</p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="date" className="text-gray-300 flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4" />
                  Date *
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="bg-neutral-800 border-white/10 text-white [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                />
                {errors.date && (
                  <p className="text-red-400 text-xs mt-1">{errors.date}</p>
                )}
              </div>

              <div>
                <Label htmlFor="startTime" className="text-gray-300 flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4" />
                  Début *
                </Label>
                <Select
                  value={formData.startTime || undefined}
                  onValueChange={(value) => setFormData({ ...formData, startTime: value })}
                >
                  <SelectTrigger className="bg-neutral-800 border-white/10 text-white hover:bg-neutral-800/80">
                    <SelectValue placeholder="Heure" />
                  </SelectTrigger>
                  <SelectContent className="bg-neutral-800 border-white/10 max-h-[300px]">
                    {timeSlots.map((slot) => (
                      <SelectItem 
                        key={slot.value} 
                        value={slot.value} 
                        className="text-white hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                      >
                        {slot.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.startTime && (
                  <p className="text-red-400 text-xs mt-1">{errors.startTime}</p>
                )}
              </div>

              <div>
                <Label htmlFor="endTime" className="text-gray-300 flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4" />
                  Fin *
                </Label>
                <Select
                  value={formData.endTime || undefined}
                  onValueChange={(value) => setFormData({ ...formData, endTime: value })}
                >
                  <SelectTrigger className="bg-neutral-800 border-white/10 text-white hover:bg-neutral-800/80">
                    <SelectValue placeholder="Heure" />
                  </SelectTrigger>
                  <SelectContent className="bg-neutral-800 border-white/10 max-h-[300px]">
                    {timeSlots.map((slot) => (
                      <SelectItem 
                        key={slot.value} 
                        value={slot.value} 
                        className="text-white hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                      >
                        {slot.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.endTime && (
                  <p className="text-red-400 text-xs mt-1">{errors.endTime}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="priority" className="text-gray-300 flex items-center gap-2 mb-2">
                <AlertCircle className="w-4 h-4" />
                Priorité
              </Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value as 'normal' | 'urgent' })}
              >
                <SelectTrigger className="bg-neutral-800 border-white/10 text-white hover:bg-neutral-800/80">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-neutral-800 border-white/10">
                  <SelectItem value="normal" className="text-white hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                    Normal
                  </SelectItem>
                  <SelectItem value="urgent" className="text-white hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                    Urgent
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="notes" className="text-gray-300 mb-2 block">
                Notes
              </Label>
              <textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full min-h-[100px] bg-neutral-800 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                placeholder="Notes additionnelles..."
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
              className="border-white/10 text-gray-300 hover:bg-white/5"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || isFull}
              className="bg-cyan-500 hover:bg-cyan-600 text-white"
            >
              {isSubmitting ? 'Enregistrement...' : mode === 'create' ? 'Créer le rendez-vous' : 'Enregistrer les modifications'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
