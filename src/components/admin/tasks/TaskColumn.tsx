"use client";

import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Task, TeamMember } from '@/lib/types/tasks';
import { getTeamMemberName } from '@/lib/utils/taskUtils';
import { cn } from '@/lib/utils';
import SortableTaskCard from './SortableTaskCard';

interface TaskColumnProps {
  id: TeamMember;
  title: string;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export default function TaskColumn({ id, title, tasks, onTaskClick }: TaskColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: id,
  });

  return (
    <div className="flex flex-col h-full">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 px-4 py-3 bg-white/5 rounded-xl border border-white/10">
        <div>
          <h2 className="text-white font-bold text-lg">{title}</h2>
          <p className="text-gray-400 text-sm">{tasks.length} tâche{tasks.length !== 1 ? 's' : ''}</p>
        </div>
        <div className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
          id === 'unassigned' && "bg-gray-500/20 text-gray-400",
          id === 'achraf' && "bg-blue-500/20 text-blue-400",
          id === 'ahmed' && "bg-green-500/20 text-green-400",
          id === 'simox' && "bg-purple-500/20 text-purple-400"
        )}>
          {tasks.length}
        </div>
      </div>

      {/* Droppable Area */}
      <div
        ref={setNodeRef}
        className={cn(
          "flex-1 p-4 rounded-xl border-2 border-dashed transition-all min-h-[400px]",
          isOver 
            ? "border-white/40 bg-white/10" 
            : "border-white/10 bg-white/5"
        )}
      >
        <SortableContext
          items={tasks.map(t => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {tasks.length === 0 ? (
              <div className="flex items-center justify-center h-32 text-gray-500 text-sm">
                Aucune tâche
              </div>
            ) : (
              tasks.map((task) => (
                <SortableTaskCard
                  key={task.id}
                  task={task}
                  onClick={() => onTaskClick(task)}
                />
              ))
            )}
          </div>
        </SortableContext>
      </div>
    </div>
  );
}
