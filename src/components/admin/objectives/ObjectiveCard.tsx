"use client";

import { MoreVertical, Edit, Trash2, CheckCircle2, Circle, AlertCircle, Flag } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Objective } from "@/lib/types/admin";
import { format, formatDistanceToNow } from "date-fns";

interface ObjectiveCardProps {
  objective: Objective;
  onEdit: (objective: Objective) => void;
  onDelete: (objective: Objective) => void;
  onToggleComplete: (objective: Objective) => void;
}

const statusColors = {
  pending: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  in_progress: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  completed: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
};

const priorityConfig = {
  low: { color: "text-gray-400", icon: Flag },
  medium: { color: "text-amber-400", icon: Flag },
  high: { color: "text-red-400", icon: Flag },
};

export default function ObjectiveCard({ objective, onEdit, onDelete, onToggleComplete }: ObjectiveCardProps) {
  const PriorityIcon = priorityConfig[objective.priority].icon;
  const isOverdue = objective.isOverdue && objective.status !== "completed";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`group relative bg-neutral-900 border rounded-2xl p-6 hover:border-white/30 transition-all duration-300 ${
        isOverdue ? "border-red-500/30" : "border-white/10"
      }`}
    >
      {/* Overdue Badge */}
      {isOverdue && (
        <div className="absolute top-4 right-4">
          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
            <AlertCircle size={12} className="mr-1" />
            Overdue
          </Badge>
        </div>
      )}

      {/* Content */}
      <div className="space-y-4">
        {/* Title with Checkbox */}
        <div className="flex items-start gap-3">
          <button
            onClick={() => onToggleComplete(objective)}
            className="mt-1 flex-shrink-0"
          >
            {objective.status === "completed" ? (
              <CheckCircle2 size={20} className="text-emerald-400 fill-emerald-400" />
            ) : (
              <Circle size={20} className="text-gray-600 hover:text-gray-400 transition-colors" />
            )}
          </button>
          <h3 className={`text-lg font-bold flex-1 ${
            objective.status === "completed" ? "text-gray-500 line-through" : "text-white"
          }`}>
            {objective.title}
          </h3>
        </div>

        {/* Description */}
        {objective.description && (
          <p className="text-sm text-gray-400 line-clamp-2 pl-8">
            {objective.description}
          </p>
        )}

        {/* Badges */}
        <div className="flex items-center gap-2 flex-wrap pl-8">
          <Badge className={`text-xs font-medium border ${statusColors[objective.status]}`}>
            {objective.status.replace("_", " ")}
          </Badge>
          <Badge className="text-xs font-medium border border-white/20 text-gray-400 flex items-center gap-1">
            <PriorityIcon size={12} className={priorityConfig[objective.priority].color} />
            {objective.priority}
          </Badge>
        </div>

        {/* Target Date */}
        {objective.targetDate && (
          <div className="pl-8">
            <p className={`text-xs ${isOverdue ? "text-red-400" : "text-gray-500"}`}>
              Target: {format(new Date(objective.targetDate), "MMM dd, yyyy")}
            </p>
          </div>
        )}

        {/* Completed Date */}
        {objective.completedAt && (
          <div className="pl-8">
            <p className="text-xs text-emerald-400">
              ✓ Completed {formatDistanceToNow(new Date(objective.completedAt), { addSuffix: true })}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <span className="text-xs text-gray-500">
            Created {formatDistanceToNow(new Date(objective.createdAt), { addSuffix: true })}
          </span>

          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center justify-center h-8 w-8 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
              <MoreVertical size={16} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-neutral-900 border-white/10">
              <DropdownMenuItem
                onClick={() => onEdit(objective)}
                className="text-white hover:bg-white/10"
              >
                <Edit size={14} className="mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onToggleComplete(objective)}
                className="text-white hover:bg-white/10"
              >
                {objective.status === "completed" ? (
                  <>
                    <Circle size={14} className="mr-2" />
                    Mark Incomplete
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={14} className="mr-2" />
                    Mark Complete
                  </>
                )}
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem
                onClick={() => onDelete(objective)}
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
      <div className={`absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl ${
        objective.status === "completed"
          ? "bg-gradient-to-r from-emerald-500 to-green-500"
          : "bg-gradient-to-r from-purple-500 to-blue-500"
      }`}></div>
    </motion.div>
  );
}
