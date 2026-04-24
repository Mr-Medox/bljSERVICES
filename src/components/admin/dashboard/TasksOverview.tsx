"use client";

import { useTaskStore } from '@/lib/store/taskStore';
import { calculateTaskTimeStatus } from '@/lib/utils/taskUtils';
import { ListTodo, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';
import { useMemo } from 'react';

/**
 * Tasks Overview Widget for Dashboard
 * Shows quick stats about tasks
 */
export default function TasksOverview() {
  const tasks = useTaskStore((state) => state.tasks);

  const stats = useMemo(() => {
    const total = tasks.length;
    const overdue = tasks.filter(t => 
      calculateTaskTimeStatus(t.dateCreated, t.dateEnd) === 'overdue'
    ).length;
    const warning = tasks.filter(t => 
      calculateTaskTimeStatus(t.dateCreated, t.dateEnd) === 'warning'
    ).length;
    const completed = tasks.filter(t => 
      t.status === 'completed' || t.status === 'validated'
    ).length;
    const inProgress = tasks.filter(t => t.status === 'in_progress').length;

    return { total, overdue, warning, completed, inProgress };
  }, [tasks]);

  return (
    <Link 
      href="/admin/tasks"
      className="block p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
            <ListTodo size={20} className="text-blue-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold">Tâches</h3>
            <p className="text-gray-400 text-sm">{stats.total} au total</p>
          </div>
        </div>
        <div className="text-2xl group-hover:translate-x-1 transition-transform">
          →
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Overdue */}
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
          <div className="flex items-center gap-2 mb-1">
            <AlertCircle size={14} className="text-red-400" />
            <span className="text-red-400 text-xs font-medium">En retard</span>
          </div>
          <p className="text-white text-2xl font-bold">{stats.overdue}</p>
        </div>

        {/* Warning */}
        <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
          <div className="flex items-center gap-2 mb-1">
            <Clock size={14} className="text-orange-400" />
            <span className="text-orange-400 text-xs font-medium">Attention</span>
          </div>
          <p className="text-white text-2xl font-bold">{stats.warning}</p>
        </div>

        {/* In Progress */}
        <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
          <div className="flex items-center gap-2 mb-1">
            <Clock size={14} className="text-blue-400" />
            <span className="text-blue-400 text-xs font-medium">En cours</span>
          </div>
          <p className="text-white text-2xl font-bold">{stats.inProgress}</p>
        </div>

        {/* Completed */}
        <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle size={14} className="text-green-400" />
            <span className="text-green-400 text-xs font-medium">Terminées</span>
          </div>
          <p className="text-white text-2xl font-bold">{stats.completed}</p>
        </div>
      </div>
    </Link>
  );
}
