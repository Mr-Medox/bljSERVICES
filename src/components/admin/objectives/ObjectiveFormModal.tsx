"use client";

import { useState, useEffect } from "react";
import { X, Calendar as CalendarIcon } from "lucide-react";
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
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Objective } from "@/lib/types/admin";
import { format } from "date-fns";

interface ObjectiveFormModalProps {
  objective?: Objective | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (objective: Partial<Objective>) => void;
}

export default function ObjectiveFormModal({ objective, isOpen, onClose, onSave }: ObjectiveFormModalProps) {
  const [formData, setFormData] = useState<Partial<Objective>>({
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
    targetDate: undefined,
  });
  const [date, setDate] = useState<Date | undefined>(undefined);

  useEffect(() => {
    if (objective) {
      setFormData(objective);
      setDate(objective.targetDate ? new Date(objective.targetDate) : undefined);
    } else {
      setFormData({
        title: "",
        description: "",
        status: "pending",
        priority: "medium",
        targetDate: undefined,
      });
      setDate(undefined);
    }
  }, [objective, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSave = {
      ...formData,
      targetDate: date ? format(date, "yyyy-MM-dd") : undefined,
    };
    onSave(dataToSave);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="objective-modal-title"
    >
      <div className="w-full max-w-2xl bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 id="objective-modal-title" className="text-2xl font-black text-white">
              {objective ? "Edit Objective" : "Create New Objective"}
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              {objective ? "Update objective details" : "Set a new goal to achieve"}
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
              placeholder="e.g., Launch new website"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="bg-neutral-800 border-white/10 text-white"
              required
            />
          </div>

          {/* Description */}
          <div>
            <Label className="text-white text-sm font-semibold mb-3 block">
              Description (Optional)
            </Label>
            <Textarea
              placeholder="Describe your objective..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="bg-neutral-800 border-white/10 text-white min-h-[100px]"
            />
          </div>

          {/* Status and Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-white text-sm font-semibold mb-3 block">
                Status
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value: Objective["status"]) =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger className="bg-neutral-800 border-white/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-neutral-800 border-white/10">
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-white text-sm font-semibold mb-3 block">
                Priority
              </Label>
              <Select
                value={formData.priority}
                onValueChange={(value: Objective["priority"]) =>
                  setFormData({ ...formData, priority: value })
                }
              >
                <SelectTrigger className="bg-neutral-800 border-white/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-neutral-800 border-white/10">
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Target Date */}
          <div>
            <Label className="text-white text-sm font-semibold mb-3 block">
              Target Date (Optional)
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal bg-neutral-800 border-white/10 text-white hover:bg-neutral-700"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-neutral-800 border-white/10">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            {date && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setDate(undefined)}
                className="mt-2 text-xs text-gray-400 hover:text-white"
              >
                Clear date
              </Button>
            )}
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
            {objective ? "Update Objective" : "Create Objective"}
          </Button>
        </div>
      </div>
    </div>
  );
}
