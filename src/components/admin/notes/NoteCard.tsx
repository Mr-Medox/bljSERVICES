"use client";

import { MoreVertical, Edit, Trash2, Pin, PinOff } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Note } from "@/lib/types/admin";
import { formatDistanceToNow } from "date-fns";

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (note: Note) => void;
  onTogglePin: (note: Note) => void;
}

const categoryColors = {
  general: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  client: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  project: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  reminder: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  idea: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

export default function NoteCard({ note, onEdit, onDelete, onTogglePin }: NoteCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-neutral-900 border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all duration-300"
    >
      {/* Pin Badge */}
      {note.isPinned && (
        <div className="absolute top-4 right-4">
          <Pin size={16} className="text-amber-400 fill-amber-400" />
        </div>
      )}

      {/* Content */}
      <div className="space-y-4">
        {/* Title */}
        <h3 className="text-lg font-bold text-white line-clamp-2 pr-6">
          {note.title}
        </h3>

        {/* Content Preview */}
        <p className="text-sm text-gray-400 line-clamp-3">
          {note.content}
        </p>

        {/* Category Badge */}
        <div>
          <Badge className={`text-xs font-medium border ${categoryColors[note.category]}`}>
            {note.category}
          </Badge>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <span className="text-xs text-gray-500">
            {formatDistanceToNow(new Date(note.createdAt), { addSuffix: true })}
          </span>

          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center justify-center h-8 w-8 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
              <MoreVertical size={16} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-neutral-900 border-white/10">
              <DropdownMenuItem
                onClick={() => onEdit(note)}
                className="text-white hover:bg-white/10"
              >
                <Edit size={14} className="mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onTogglePin(note)}
                className="text-white hover:bg-white/10"
              >
                {note.isPinned ? (
                  <>
                    <PinOff size={14} className="mr-2" />
                    Unpin
                  </>
                ) : (
                  <>
                    <Pin size={14} className="mr-2" />
                    Pin
                  </>
                )}
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem
                onClick={() => onDelete(note)}
                className="text-red-400 hover:bg-red-500/10"
              >
                <Trash2 size={14} className="mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Hover Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl"></div>
    </motion.div>
  );
}
