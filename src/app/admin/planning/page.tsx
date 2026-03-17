"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Event } from "@/lib/types/admin";
import { mockEvents, mockMessageTemplates, isMockMode } from "@/lib/mockData";
import DateNavigation from "@/components/admin/planning/DateNavigation";
import TimeSlotRow from "@/components/admin/planning/TimeSlotRow";
import AppointmentDetailsModal from "@/components/admin/planning/AppointmentDetailsModal";
import AppointmentFormModal, { AppointmentFormData } from "@/components/admin/planning/AppointmentFormModal";
import ConfirmDialog from "@/components/admin/planning/ConfirmDialog";
import { Calendar, Sparkles, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { isSameDay, format } from "date-fns";

export default function PlanningPage() {
  const useMock = isMockMode();
  const queryClient = useQueryClient();
  
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [prefilledHour, setPrefilledHour] = useState<number | undefined>();
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    title: string;
    description: string;
    onConfirm: () => void;
    variant?: 'danger' | 'warning' | 'info';
  }>({
    open: false,
    title: '',
    description: '',
    onConfirm: () => {},
  });
  
  const { data: events, isLoading } = useQuery({
    queryKey: ["events"],
    queryFn: useMock ? async () => mockEvents : async () => [],
  });
  
  const { data: templates } = useQuery({
    queryKey: ["message-templates"],
    queryFn: useMock ? async () => mockMessageTemplates : async () => [],
  });

  // Mutations
  const createMutation = useMutation({
    mutationFn: async (data: AppointmentFormData) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newEvent: Event = {
        id: `event-${Date.now()}`,
        title: `Rendez-vous avec ${data.clientName}`,
        description: data.notes,
        startDate: `${data.date}T${data.startTime}:00`,
        endDate: `${data.date}T${data.endTime}:00`,
        type: 'meeting',
        clientName: data.clientName,
        clientEmail: data.clientEmail,
        clientPhone: data.clientPhone,
        serviceType: data.serviceType,
        status: 'pending',
        priority: data.priority,
        notes: data.notes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      return newEvent;
    },
    onSuccess: (newEvent) => {
      queryClient.setQueryData(['events'], (old: Event[] = []) => [...old, newEvent]);
      toast.success("Rendez-vous créé", {
        description: "Le rendez-vous a été créé avec succès.",
      });
    },
    onError: () => {
      toast.error("Erreur", {
        description: "Une erreur est survenue lors de la création du rendez-vous.",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: AppointmentFormData }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const updatedEvent: Event = {
        ...selectedEvent!,
        title: `Rendez-vous avec ${data.clientName}`,
        description: data.notes,
        startDate: `${data.date}T${data.startTime}:00`,
        endDate: `${data.date}T${data.endTime}:00`,
        clientName: data.clientName,
        clientEmail: data.clientEmail,
        clientPhone: data.clientPhone,
        serviceType: data.serviceType,
        priority: data.priority,
        notes: data.notes,
        updatedAt: new Date().toISOString(),
      };
      
      return updatedEvent;
    },
    onSuccess: (updatedEvent) => {
      queryClient.setQueryData(['events'], (old: Event[] = []) =>
        old.map(e => e.id === updatedEvent.id ? updatedEvent : e)
      );
      toast.success("Rendez-vous modifié", {
        description: "Le rendez-vous a été modifié avec succès.",
      });
    },
    onError: () => {
      toast.error("Erreur", {
        description: "Une erreur est survenue lors de la modification du rendez-vous.",
      });
    },
  });

  const statusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: Event['status'] }) => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return { id, status };
    },
    onSuccess: ({ id, status }) => {
      queryClient.setQueryData(['events'], (old: Event[] = []) =>
        old.map(e => e.id === id ? { ...e, status, updatedAt: new Date().toISOString() } : e)
      );
      
      const statusLabels = {
        confirmed: 'confirmé',
        cancelled: 'annulé',
        completed: 'terminé',
        pending: 'en attente',
        scheduled: 'programmé',
      };
      
      toast.success("Statut mis à jour", {
        description: `Le rendez-vous a été marqué comme ${statusLabels[status]}.`,
      });
    },
    onError: () => {
      toast.error("Erreur", {
        description: "Une erreur est survenue lors de la mise à jour du statut.",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return id;
    },
    onSuccess: (id) => {
      queryClient.setQueryData(['events'], (old: Event[] = []) =>
        old.filter(e => e.id !== id)
      );
      toast.success("Rendez-vous supprimé", {
        description: "Le rendez-vous a été supprimé avec succès.",
      });
    },
    onError: () => {
      toast.error("Erreur", {
        description: "Une erreur est survenue lors de la suppression du rendez-vous.",
      });
    },
  });
  
  // Filter events for selected date
  const dayEvents = events?.filter(event => 
    isSameDay(new Date(event.startDate), selectedDate)
  ) || [];
  
  // Group events by hour
  const getEventsForHour = (hour: number) => {
    return dayEvents.filter(event => {
      const eventHour = new Date(event.startDate).getHours();
      return eventHour === hour;
    });
  };
  
  // Working hours (8 AM to 8 PM)
  const workingHours = Array.from({ length: 12 }, (_, i) => i + 8);
  const slotCapacity = 3;
  
  // Stats
  const stats = {
    total: events?.length || 0,
    today: events?.filter(e => isSameDay(new Date(e.startDate), new Date())).length || 0,
    confirmed: events?.filter(e => e.status === 'confirmed').length || 0,
    pending: events?.filter(e => e.status === 'pending').length || 0,
  };
  
  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setShowDetailsModal(true);
  };
  
  const handleOpenCreateForm = (hour?: number) => {
    setFormMode('create');
    setPrefilledHour(hour);
    setSelectedEvent(null);
    setShowFormModal(true);
  };
  
  const handleOpenEditForm = (event: Event) => {
    setFormMode('edit');
    setSelectedEvent(event);
    setShowFormModal(true);
    setShowDetailsModal(false);
  };
  
  const handleFormSubmit = async (data: AppointmentFormData) => {
    if (formMode === 'create') {
      await createMutation.mutateAsync(data);
    } else if (selectedEvent) {
      await updateMutation.mutateAsync({ id: selectedEvent.id, data });
    }
    setShowFormModal(false);
  };
  
  const handleConfirm = (event: Event) => {
    setConfirmDialog({
      open: true,
      title: 'Confirmer le rendez-vous',
      description: `Êtes-vous sûr de vouloir confirmer le rendez-vous avec ${event.clientName} ?`,
      variant: 'info',
      onConfirm: () => {
        statusMutation.mutate({ id: event.id, status: 'confirmed' });
        setConfirmDialog({ ...confirmDialog, open: false });
      },
    });
  };
  
  const handleCancel = (event: Event) => {
    setConfirmDialog({
      open: true,
      title: 'Annuler le rendez-vous',
      description: `Êtes-vous sûr de vouloir annuler le rendez-vous avec ${event.clientName} ?`,
      variant: 'warning',
      onConfirm: () => {
        statusMutation.mutate({ id: event.id, status: 'cancelled' });
        setConfirmDialog({ ...confirmDialog, open: false });
        setShowDetailsModal(false);
      },
    });
  };
  
  const handleComplete = (event: Event) => {
    statusMutation.mutate({ id: event.id, status: 'completed' });
    setShowDetailsModal(false);
  };
  
  const handleReschedule = (event: Event) => {
    handleOpenEditForm(event);
  };
  
  const handleDelete = (event: Event) => {
    setConfirmDialog({
      open: true,
      title: 'Supprimer le rendez-vous',
      description: `Êtes-vous sûr de vouloir supprimer définitivement le rendez-vous avec ${event.clientName} ? Cette action est irréversible.`,
      variant: 'danger',
      onConfirm: () => {
        deleteMutation.mutate(event.id);
        setConfirmDialog({ ...confirmDialog, open: false });
        setShowDetailsModal(false);
      },
    });
  };
  
  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-20 bg-neutral-900" />
        <Skeleton className="h-96 bg-neutral-900" />
      </div>
    );
  }
  
  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-blue-500/10 rounded-3xl blur-3xl"></div>
        <div className="relative flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-8 h-8 text-purple-400" />
              <h1 className="text-4xl font-black text-white">Planning</h1>
              {useMock && (
                <span className="px-3 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-sm font-medium flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Demo Mode
                </span>
              )}
            </div>
            <p className="text-gray-400">Gérez vos rendez-vous et votre emploi du temps</p>
          </div>
          <Button 
            onClick={() => handleOpenCreateForm()}
            className="bg-cyan-500 hover:bg-cyan-600 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nouveau rendez-vous
          </Button>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-neutral-900/50 border border-white/5 rounded-xl p-4 hover:border-white/10 transition-colors">
          <div className="text-2xl font-black text-white mb-1">{stats.total}</div>
          <div className="text-xs text-gray-400 font-medium">Total rendez-vous</div>
        </div>
        <div className="bg-neutral-900/50 border border-cyan-500/20 rounded-xl p-4 hover:border-cyan-500/30 transition-colors">
          <div className="text-2xl font-black text-cyan-400 mb-1">{stats.today}</div>
          <div className="text-xs text-gray-400 font-medium">Aujourd'hui</div>
        </div>
        <div className="bg-neutral-900/50 border border-emerald-500/20 rounded-xl p-4 hover:border-emerald-500/30 transition-colors">
          <div className="text-2xl font-black text-emerald-400 mb-1">{stats.confirmed}</div>
          <div className="text-xs text-gray-400 font-medium">Confirmés</div>
        </div>
        <div className="bg-neutral-900/50 border border-amber-500/20 rounded-xl p-4 hover:border-amber-500/30 transition-colors">
          <div className="text-2xl font-black text-amber-400 mb-1">{stats.pending}</div>
          <div className="text-xs text-gray-400 font-medium">En attente</div>
        </div>
      </div>
      
      {/* Date Navigation */}
      <DateNavigation
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        events={events || []}
      />
      
      {/* Schedule Grid */}
      <div className="bg-neutral-900/50 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-white/5 bg-neutral-900/50">
          <h2 className="text-lg font-bold text-white">
            {format(selectedDate, 'EEEE dd MMMM yyyy', { locale: require('date-fns/locale/fr').fr })}
          </h2>
          <p className="text-sm text-gray-400">
            {dayEvents.length} rendez-vous programmé{dayEvents.length > 1 ? 's' : ''}
          </p>
        </div>
        
        <div className="max-h-[600px] overflow-y-auto">
          {workingHours.map((hour) => (
            <TimeSlotRow
              key={hour}
              hour={hour}
              events={getEventsForHour(hour)}
              capacity={slotCapacity}
              onAddAppointment={() => handleOpenCreateForm(hour)}
              onEventClick={handleEventClick}
              onWhatsApp={(event) => {
                setSelectedEvent(event);
                setShowDetailsModal(true);
              }}
              onEdit={handleOpenEditForm}
              onConfirm={handleConfirm}
              onCancel={handleCancel}
              onComplete={handleComplete}
              onReschedule={handleReschedule}
              onDelete={handleDelete}
            />
          ))}
        </div>
        
        {/* Empty State */}
        {dayEvents.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-gray-600" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Aucun rendez-vous</h3>
            <p className="text-gray-400 text-sm mb-4">
              Aucun rendez-vous programmé pour cette journée
            </p>
            <Button 
              onClick={() => handleOpenCreateForm()}
              className="bg-cyan-500 hover:bg-cyan-600 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un rendez-vous
            </Button>
          </div>
        )}
      </div>
      
      {/* Appointment Details Modal */}
      <AppointmentDetailsModal
        event={selectedEvent}
        open={showDetailsModal}
        onClose={() => {
          setShowDetailsModal(false);
          setSelectedEvent(null);
        }}
        onEdit={() => selectedEvent && handleOpenEditForm(selectedEvent)}
        onComplete={() => selectedEvent && handleComplete(selectedEvent)}
        onCancel={() => selectedEvent && handleCancel(selectedEvent)}
        templates={templates || []}
      />
      
      {/* Appointment Form Modal */}
      <AppointmentFormModal
        open={showFormModal}
        onClose={() => {
          setShowFormModal(false);
          setSelectedEvent(null);
          setPrefilledHour(undefined);
        }}
        onSubmit={handleFormSubmit}
        mode={formMode}
        event={selectedEvent}
        prefilledDate={selectedDate}
        prefilledHour={prefilledHour}
        capacity={slotCapacity}
        currentSlotCount={prefilledHour ? getEventsForHour(prefilledHour).length : 0}
      />
      
      {/* Confirm Dialog */}
      <ConfirmDialog
        open={confirmDialog.open}
        onClose={() => setConfirmDialog({ ...confirmDialog, open: false })}
        onConfirm={confirmDialog.onConfirm}
        title={confirmDialog.title}
        description={confirmDialog.description}
        variant={confirmDialog.variant}
      />
    </div>
  );
}
