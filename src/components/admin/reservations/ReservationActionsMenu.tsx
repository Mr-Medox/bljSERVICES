"use client";

import { useState } from "react";
import { Reservation } from "@/lib/types/admin";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  MoreVertical,
  Eye,
  Edit,
  CheckCircle2,
  XCircle,
  Archive,
  Trash2,
  RotateCcw,
} from "lucide-react";

interface ReservationActionsMenuProps {
  reservation: Reservation;
  onAction: (action: string, reservation: Reservation) => void;
}

export default function ReservationActionsMenu({
  reservation,
  onAction,
}: ReservationActionsMenuProps) {
  const [showArchiveDialog, setShowArchiveDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleAction = (action: string) => {
    if (action === 'archive') {
      setShowArchiveDialog(true);
    } else if (action === 'delete') {
      setShowDeleteDialog(true);
    } else {
      onAction(action, reservation);
    }
  };

  const confirmArchive = () => {
    onAction('archive', reservation);
    setShowArchiveDialog(false);
  };

  const confirmDelete = () => {
    onAction('delete', reservation);
    setShowDeleteDialog(false);
  };

  const isArchived = reservation.status === 'archived';
  const isPending = reservation.status === 'pending';
  const isConfirmed = reservation.status === 'confirmed';
  const isCompleted = reservation.status === 'completed';

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500/20">
          <MoreVertical className="w-4 h-4 text-gray-400" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-48 bg-neutral-900 border-white/10 text-white"
        >
          {/* View Details */}
          <DropdownMenuItem
            onClick={() => handleAction('view-details')}
            className="flex items-center gap-2 cursor-pointer focus:bg-white/5 focus:text-white"
          >
            <Eye className="w-4 h-4 text-cyan-400" />
            <span>View Details</span>
          </DropdownMenuItem>

          {/* Edit - Only for non-completed */}
          {!isCompleted && !isArchived && (
            <DropdownMenuItem
              onClick={() => handleAction('edit')}
              className="flex items-center gap-2 cursor-pointer focus:bg-white/5 focus:text-white"
            >
              <Edit className="w-4 h-4 text-blue-400" />
              <span>Edit</span>
            </DropdownMenuItem>
          )}

          {/* Quick Status Actions */}
          {isPending && (
            <>
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem
                onClick={() => handleAction('confirm')}
                className="flex items-center gap-2 cursor-pointer focus:bg-emerald-500/10 focus:text-emerald-400"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Confirm</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleAction('cancel')}
                className="flex items-center gap-2 cursor-pointer focus:bg-red-500/10 focus:text-red-400"
              >
                <XCircle className="w-4 h-4 text-red-400" />
                <span>Cancel</span>
              </DropdownMenuItem>
            </>
          )}

          {isConfirmed && (
            <>
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem
                onClick={() => handleAction('complete')}
                className="flex items-center gap-2 cursor-pointer focus:bg-blue-500/10 focus:text-blue-400"
              >
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>Mark Complete</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleAction('cancel')}
                className="flex items-center gap-2 cursor-pointer focus:bg-red-500/10 focus:text-red-400"
              >
                <XCircle className="w-4 h-4 text-red-400" />
                <span>Cancel</span>
              </DropdownMenuItem>
            </>
          )}

          <DropdownMenuSeparator className="bg-white/10" />

          {/* Archive / Restore */}
          {isArchived ? (
            <DropdownMenuItem
              onClick={() => handleAction('restore')}
              className="flex items-center gap-2 cursor-pointer focus:bg-white/5 focus:text-white"
            >
              <RotateCcw className="w-4 h-4 text-purple-400" />
              <span>Restore</span>
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem
              onClick={() => handleAction('archive')}
              className="flex items-center gap-2 cursor-pointer focus:bg-white/5 focus:text-white"
            >
              <Archive className="w-4 h-4 text-amber-400" />
              <span>Archive</span>
            </DropdownMenuItem>
          )}

          {/* Delete */}
          <DropdownMenuItem
            onClick={() => handleAction('delete')}
            className="flex items-center gap-2 cursor-pointer focus:bg-red-500/10 focus:text-red-400"
          >
            <Trash2 className="w-4 h-4 text-red-400" />
            <span>Delete</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Archive Confirmation Dialog */}
      <AlertDialog open={showArchiveDialog} onOpenChange={setShowArchiveDialog}>
        <AlertDialogContent className="bg-neutral-900 border-white/10 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-white">
              <Archive className="w-5 h-5 text-amber-400" />
              Archive Reservation?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              This will hide the reservation from the active list. You can restore it later from the archived view.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmArchive}
              className="bg-amber-500 hover:bg-amber-600 text-white"
            >
              Archive
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="bg-neutral-900 border-white/10 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-white">
              <Trash2 className="w-5 h-5 text-red-400" />
              Delete Reservation?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              This action cannot be undone. All reservation data will be permanently removed from the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              Delete Forever
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
