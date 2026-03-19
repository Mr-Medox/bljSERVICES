"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { LogOut, Loader2 } from "lucide-react";

interface LogoutConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  userName?: string;
  isLoading?: boolean;
}

export default function LogoutConfirmModal({ 
  open, 
  onClose, 
  onConfirm,
  userName,
  isLoading = false
}: LogoutConfirmModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm bg-neutral-900 border-white/10 text-white p-6">
        {/* Icon */}
        <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
          <LogOut className="w-6 h-6 text-red-400" />
        </div>

        {/* Content */}
        <div className="text-center space-y-2 mb-6">
          <DialogTitle className="text-xl font-bold text-white">Logout</DialogTitle>
          <p className="text-sm text-gray-400">
            Are you sure you want to sign out{userName ? ` as ${userName}` : ''}?
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            onClick={onClose}
            variant="outline"
            className="flex-1 border-white/10 text-white hover:bg-white/5"
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 animate-spin" size={16} />
                Logging out...
              </>
            ) : (
              "Logout"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
