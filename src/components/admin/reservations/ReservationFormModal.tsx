"use client";

import { useState, useEffect } from "react";
import { Reservation } from "@/lib/types/admin";
import { createReservation, updateReservation } from "@/lib/api/reservations";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Loader2, X, Plus } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

const SERVICE_OPTIONS = [
  "Web Development",
  "E-commerce Development",
  "Mobile App Development",
  "Digital Marketing",
  "SEO Optimization",
  "Social Media Management",
  "Graphic Design",
  "Branding & Identity",
  "Content Creation",
  "Video Production",
  "UI/UX Design",
  "Consulting",
];

interface ReservationFormModalProps {
  open: boolean;
  onClose: () => void;
  reservation?: Reservation | null;
}

export default function ReservationFormModal({
  open,
  onClose,
  reservation,
}: ReservationFormModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form state
  const [clientName, setClientName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [customService, setCustomService] = useState("");
  const [meetingType, setMeetingType] = useState<"google_meet" | "physical">("google_meet");
  const [preferredDate, setPreferredDate] = useState<Date | undefined>();
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Reservation["status"]>("pending");
  const [adminNotes, setAdminNotes] = useState("");

  const isEditMode = !!reservation;

  // Populate form when editing
  useEffect(() => {
    if (reservation) {
      setClientName(reservation.clientName || "");
      setEmail(reservation.email || "");
      setPhone(reservation.phone || "");
      setCompany(reservation.company || "");
      setSelectedServices(reservation.servicesRequested || [reservation.serviceType] || []);
      setMeetingType(reservation.meetingType || "google_meet");
      setPreferredDate(reservation.preferredDate ? new Date(reservation.preferredDate) : undefined);
      setPreferredTime(reservation.preferredTime || "");
      setMessage(reservation.message || "");
      setStatus(reservation.status || "pending");
      setAdminNotes(reservation.adminNotes || "");
    } else {
      // Reset form
      setClientName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setSelectedServices([]);
      setCustomService("");
      setMeetingType("google_meet");
      setPreferredDate(undefined);
      setPreferredTime("");
      setMessage("");
      setStatus("pending");
      setAdminNotes("");
    }
  }, [reservation, open]);

  const addService = (service: string) => {
    if (service && !selectedServices.includes(service)) {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const removeService = (service: string) => {
    setSelectedServices(selectedServices.filter(s => s !== service));
  };

  const addCustomService = () => {
    if (customService.trim() && !selectedServices.includes(customService.trim())) {
      setSelectedServices([...selectedServices, customService.trim()]);
      setCustomService("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedServices.length === 0) {
      toast({
        title: "Error",
        description: "Please select at least one service",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);

    try {
      if (isEditMode && reservation) {
        // Update existing reservation
        await updateReservation(reservation.id, {
          clientName,
          email,
          phone,
          company: company || undefined,
          serviceType: selectedServices[0],
          servicesRequested: selectedServices,
          meetingType,
          preferredDate: preferredDate ? format(preferredDate, "yyyy-MM-dd") : "",
          preferredTime,
          message,
          status,
          adminNotes: adminNotes || undefined,
        });

        toast({
          title: "Success",
          description: "Reservation updated successfully",
        });
      } else {
        // Create new reservation
        await createReservation({
          client_name: clientName,
          email,
          phone,
          company: company || undefined,
          services_requested: selectedServices,
          meeting_type: meetingType,
          message: message || undefined,
        });

        toast({
          title: "Success",
          description: "Reservation created successfully",
        });
      }

      // Refresh reservations list
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
      onClose();
    } catch (error: any) {
      console.error("Reservation error:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || "An error occurred",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-neutral-900 border-white/10 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {isEditMode ? "Edit Reservation" : "New Reservation"}
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            {isEditMode ? "Update reservation details" : "Create a new reservation"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Client Name */}
          <div className="space-y-2">
            <Label htmlFor="clientName">Client Name *</Label>
            <Input
              id="clientName"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              required
              className="bg-white/5 border-white/10 text-white"
            />
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          </div>

          {/* Company */}
          <div className="space-y-2">
            <Label htmlFor="company">Company</Label>
            <Input
              id="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="bg-white/5 border-white/10 text-white"
            />
          </div>

          {/* Services Requested */}
          <div className="space-y-2">
            <Label>Services Requested *</Label>
            
            {/* Selected Services */}
            {selectedServices.length > 0 && (
              <div className="flex flex-wrap gap-2 p-3 bg-white/5 rounded-lg border border-white/10 mb-2">
                {selectedServices.map((service, index) => (
                  <Badge
                    key={index}
                    className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/30 pr-1"
                  >
                    {service}
                    <button
                      type="button"
                      onClick={() => removeService(service)}
                      className="ml-2 hover:bg-cyan-500/40 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}

            {/* Service Selector */}
            <Select onValueChange={addService}>
              <SelectTrigger className="bg-white/5 border-white/10 text-white">
                <SelectValue placeholder="Select a service to add..." />
              </SelectTrigger>
              <SelectContent className="bg-neutral-900 border-white/10 text-white max-h-[200px]">
                {SERVICE_OPTIONS.filter(s => !selectedServices.includes(s)).map((service) => (
                  <SelectItem key={service} value={service}>
                    {service}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Custom Service Input */}
            <div className="flex gap-2 mt-2">
              <Input
                value={customService}
                onChange={(e) => setCustomService(e.target.value)}
                placeholder="Or enter custom service..."
                className="bg-white/5 border-white/10 text-white flex-1"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addCustomService();
                  }
                }}
              />
              <Button
                type="button"
                onClick={addCustomService}
                variant="outline"
                size="icon"
                className="border-white/10 text-white hover:bg-white/5"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Meeting Type */}
          <div className="space-y-2">
            <Label htmlFor="meetingType">Meeting Type</Label>
            <Select value={meetingType} onValueChange={(v: any) => setMeetingType(v)}>
              <SelectTrigger className="bg-white/5 border-white/10 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-neutral-900 border-white/10 text-white">
                <SelectItem value="google_meet">Google Meet</SelectItem>
                <SelectItem value="physical">Physical Meeting</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Preferred Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Preferred Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal bg-white/5 border-white/10 text-white hover:bg-white/10"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {preferredDate ? format(preferredDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-neutral-900 border-white/10">
                  <Calendar
                    mode="single"
                    selected={preferredDate}
                    onSelect={setPreferredDate}
                    initialFocus
                    className="text-white"
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="preferredTime">Preferred Time</Label>
              <Input
                id="preferredTime"
                type="time"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          </div>

          {/* Status (Edit mode only) */}
          {isEditMode && (
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={(v: any) => setStatus(v)}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-neutral-900 border-white/10 text-white">
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="bg-white/5 border-white/10 text-white resize-none"
            />
          </div>

          {/* Admin Notes (Edit mode only) */}
          {isEditMode && (
            <div className="space-y-2">
              <Label htmlFor="adminNotes">Admin Notes</Label>
              <Textarea
                id="adminNotes"
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                rows={3}
                className="bg-white/5 border-white/10 text-white resize-none"
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
              className="border-white/10 text-white hover:bg-white/5"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-cyan-500 hover:bg-cyan-600 text-white"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {isEditMode ? "Update" : "Create"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
