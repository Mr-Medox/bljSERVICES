"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Note } from "@/lib/types/admin";

interface NoteFormModalProps {
  note?: Note | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (note: Partial<Note>) => void;
}

export default function NoteFormModal({ note, isOpen, onClose, onSave }: NoteFormModalProps) {
  const [formData, setFormData] = useState<Partial<Note>>({
    title: "",
    content: "",
    category: "general",
    isPinned: false,
  });

  useEffect(() => {
    if (note) {
      setFormData(note);
    } else {
      setFormData({
        title: "",
        content: "",
        category: "general",
        isPinned: false,
      });
    }
  }, [note, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="note-modal-title"
    >
      <div className="w-full max-w-2xl bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 id="note-modal-title" className="text-2xl font-black text-white">
              {note ? "Edit Note" : "Create New Note"}
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              {note ? "Update note details" : "Add a new note"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <X size={20} className="text-white" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Title */}
          <div>
            <Label className="text-white text-sm font-semibold mb-3 block">
              Title <span className="text-red-400">*</span>
            </Label>
            <Input
              placeholder="e.g., Client Follow-up"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="bg-neutral-800 border-white/10 text-white"
              required
            />
          </div>

          {/* Content */}
          <div>
            <Label className="text-white text-sm font-semibold mb-3 block">
              Content <span className="text-red-400">*</span>
            </Label>
            <Textarea
              placeholder="Write your note here..."
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="bg-neutral-800 border-white/10 text-white min-h-[200px]"
              required
            />
          </div>

          {/* Category */}
          <div>
            <Label className="text-white text-sm font-semibold mb-3 block">
              Category
            </Label>
            <Select
              value={formData.category}
              onValueChange={(value: Note["category"]) =>
                setFormData({ ...formData, category: value })
              }
            >
              <SelectTrigger className="bg-neutral-800 border-white/10 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-neutral-800 border-white/10">
                <SelectItem value="general">General</SelectItem>
                <SelectItem value="client">Client</SelectItem>
                <SelectItem value="project">Project</SelectItem>
                <SelectItem value="reminder">Reminder</SelectItem>
                <SelectItem value="idea">Idea</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Pin Checkbox */}
          <div className="flex items-center gap-3 p-4 bg-neutral-800 rounded-xl border border-white/10">
            <input
              type="checkbox"
              id="pinned"
              checked={formData.isPinned}
              onChange={(e) => setFormData({ ...formData, isPinned: e.target.checked })}
              className="w-4 h-4 rounded border-white/20 bg-neutral-700"
            />
            <Label htmlFor="pinned" className="text-white text-sm cursor-pointer">
              📌 Pin this note (Show on dashboard)
            </Label>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-white/10">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="border-white/10 text-white hover:bg-white/10"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-white text-black hover:bg-gray-200"
          >
            {note ? "Update Note" : "Create Note"}
          </Button>
        </div>
      </div>
    </div>
  );
}
