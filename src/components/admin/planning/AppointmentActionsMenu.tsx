"use client";

import { Event } from "@/lib/types/admin";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  MoreVertical,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  Clock,
  Trash2,
  Calendar,
} from "lucide-react";

interface AppointmentActionsMenuProps {
  event: Event;
  onView: () => void;
  onEdit: () => void;
  onConfirm: () => void;
  onCancel: () => void;
  onComplete: () => void;
  onReschedule: () => void;
  onDelete: () => void;
}

export default function AppointmentActionsMenu({
  event,
  onView,
  onEdit,
  onConfirm,
  onCancel,
  onComplete,
  onReschedule,
  onDelete,
}: AppointmentActionsMenuProps) {
  const canConfirm = event.status === 'pending';
  const canComplete = event.status === 'confirmed';
  const canCancel = event.status !== 'cancelled' && event.status !== 'completed';
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="h-7 px-2 text-gray-400 hover:bg-white/5 hover:text-white inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
      >
        <MoreVertical className="w-3.5 h-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-48 bg-neutral-900 border-white/10"
      >
        <DropdownMenuItem
          onClick={onView}
          className="cursor-pointer text-gray-300 hover:text-white hover:bg-white/5"
        >
          <Eye className="w-4 h-4 mr-2" />
          Voir les détails
        </DropdownMenuItem>
        
        <DropdownMenuItem
          onClick={onEdit}
          className="cursor-pointer text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
        >
          <Edit className="w-4 h-4 mr-2" />
          Modifier
        </DropdownMenuItem>
        
        <DropdownMenuItem
          onClick={onReschedule}
          className="cursor-pointer text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
        >
          <Calendar className="w-4 h-4 mr-2" />
          Reprogrammer
        </DropdownMenuItem>
        
        <DropdownMenuSeparator className="bg-white/5" />
        
        {canConfirm && (
          <DropdownMenuItem
            onClick={onConfirm}
            className="cursor-pointer text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Confirmer
          </DropdownMenuItem>
        )}
        
        {canComplete && (
          <DropdownMenuItem
            onClick={onComplete}
            className="cursor-pointer text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
          >
            <Clock className="w-4 h-4 mr-2" />
            Marquer terminé
          </DropdownMenuItem>
        )}
        
        {canCancel && (
          <DropdownMenuItem
            onClick={onCancel}
            className="cursor-pointer text-amber-400 hover:text-amber-300 hover:bg-amber-500/10"
          >
            <XCircle className="w-4 h-4 mr-2" />
            Annuler
          </DropdownMenuItem>
        )}
        
        <DropdownMenuSeparator className="bg-white/5" />
        
        <DropdownMenuItem
          onClick={onDelete}
          className="cursor-pointer text-red-400 hover:text-red-300 hover:bg-red-500/10"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Supprimer
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
