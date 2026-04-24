"use client";

import { Task } from '@/lib/types/tasks';
import { 
  getTaskTimeStatusColor, 
  getTaskTimeStatusBg,
  getPriorityIcon,
  getPriorityLabel,
  getStatusLabel,
  formatDate,
  getDaysRemaining,
  calculateTaskTimeStatus
} from '@/lib/utils/taskUtils';
import { cn } from '@/lib/utils';
import { Clock, Calendar, User, Trash2 } from 'lucide-react';
import { useTaskStore } from '@/lib/store/taskStore';
import { toast } from 'sonner';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

export default function TaskCard({ task, onClick }: TaskCardProps) {
  const deleteTask = useTaskStore((state) => state.deleteTask);

  // Recalculate time status in real-time (no useMemo to always recalculate)
  const currentTimeStatus = calculateTaskTimeStatus(task.dateCreated, task.dateEnd);
  const daysRemaining = getDaysRemaining(task.dateEnd);

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    
    if (confirm(`Supprimer la tâche "${task.title}" ?`)) {
      try {
        await deleteTask(task.id);
        toast.success('Tâche supprimée');
      } catch (error) {
        toast.error('Erreur lors de la suppression');
      }
    }
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative p-4 rounded-xl border-2 transition-all cursor-pointer",
        "hover:shadow-lg hover:scale-[1.02]",
        getTaskTimeStatusColor(currentTimeStatus),
        getTaskTimeStatusBg(currentTimeStatus)
      )}
    >
      {/* Priority Badge */}
      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-black border-2 border-white/20 flex items-center justify-center text-lg">
        {getPriorityIcon(task.priority)}
      </div>

      {/* Delete Button - Shows on hover */}
      <button
        onClick={handleDelete}
        className="absolute -top-2 -left-2 w-8 h-8 rounded-full bg-red-500/90 border-2 border-red-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 hover:bg-red-600 z-10"
        title="Supprimer la tâche"
      >
        <Trash2 size={14} className="text-white" />
      </button>

      {/* Title */}
      <h3 className="text-white font-semibold text-sm mb-2 pr-6 line-clamp-2">
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-gray-400 text-xs mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Project Name */}
      {task.projectName && (
        <div className="flex items-center gap-1 text-xs text-blue-400 mb-2">
          <span className="w-2 h-2 rounded-full bg-blue-400"></span>
          <span>{task.projectName}</span>
        </div>
      )}

      {/* Status Badge */}
      <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/10 text-xs text-white mb-3">
        <span className={cn(
          "w-2 h-2 rounded-full",
          task.status === 'not_started' && "bg-gray-400",
          task.status === 'in_progress' && "bg-blue-400",
          task.status === 'completed' && "bg-green-400",
          task.status === 'validated' && "bg-purple-400"
        )}></span>
        {getStatusLabel(task.status)}
      </div>

      {/* Footer Info */}
      <div className="space-y-2">
        {/* Deadline */}
        {task.dateEnd && (
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 text-gray-400">
              <Calendar size={12} />
              <span>{formatDate(task.dateEnd)}</span>
            </div>
            {daysRemaining !== null && (
              <div className={cn(
                "font-medium",
                daysRemaining < 0 && "text-red-400",
                daysRemaining >= 0 && daysRemaining <= 2 && "text-orange-400",
                daysRemaining > 2 && "text-green-400"
              )}>
                {daysRemaining < 0 
                  ? `${Math.abs(daysRemaining)}j en retard` 
                  : `${daysRemaining}j restants`
                }
              </div>
            )}
          </div>
        )}

        {/* Created By */}
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <User size={12} />
          <span>Par {task.createdBy}</span>
        </div>

        {/* Priority Label */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            Priorité: {getPriorityLabel(task.priority)}
          </span>
        </div>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 rounded-xl bg-white/0 group-hover:bg-white/5 transition-colors pointer-events-none"></div>
    </div>
  );
}
