"use client";

import { useState, useMemo, useEffect } from 'react';
import {
  DndContext, DragEndEvent, DragOverlay, DragStartEvent,
  PointerSensor, useSensor, useSensors
} from '@dnd-kit/core';
import { Button } from '@/components/ui/button';
import { Plus, Filter, Trash2, X, Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { useTaskStore } from '@/lib/store/taskStore';
import { useTaskEvents } from '@/lib/hooks/useTaskEvents';
import { Task, TeamMember, TaskPriority, TaskStatus } from '@/lib/types/tasks';
import TaskColumn from '@/components/admin/tasks/TaskColumn';
import TaskCard from '@/components/admin/tasks/TaskCard';
import CreateTaskModal from '@/components/admin/tasks/CreateTaskModal';
import TaskDetailsModal from '@/components/admin/tasks/TaskDetailsModal';
import AuthGuard from '@/components/admin/AuthGuard';
import { toast } from 'sonner';

/* ─── helpers ─── */
function getPriorityBadge(priority: string) {
  if (priority === 'high')   return { icon: '🔥', label: 'Haute',   cls: 'text-red-400    bg-red-500/10    border-red-500/30'    };
  if (priority === 'medium') return { icon: '⚡', label: 'Moyenne', cls: 'text-orange-400 bg-orange-500/10 border-orange-500/30' };
  return                            { icon: '💚', label: 'Basse',   cls: 'text-green-400  bg-green-500/10  border-green-500/30'  };
}

function getAssigneeName(a: string) {
  return a === 'unassigned' ? 'Non assigné' : a.charAt(0).toUpperCase() + a.slice(1);
}

function fmtDate(d?: string) {
  if (!d) return null;
  return new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
}

/* ─── page ─── */
function TasksPageContent() {
  const { tasks, moveTask, fetchTasks, updateTask, deleteAllTasks, isLoading, error } = useTaskStore();
  const { isConnected } = useTaskEvents();

  const [activeTab,      setActiveTab]      = useState<'kanban' | 'validated'>('kanban');
  const [createOpen,     setCreateOpen]     = useState(false);
  const [selectedTask,   setSelectedTask]   = useState<Task | null>(null);
  const [activeTask,     setActiveTask]     = useState<Task | null>(null);
  const [showFilters,    setShowFilters]    = useState(false);
  const [filterPriority, setFilterPriority] = useState<TaskPriority | 'all'>('all');
  const [filterStatus,   setFilterStatus]   = useState<TaskStatus | 'all'>('all');
  const [filterSearch,   setFilterSearch]   = useState('');

  useEffect(() => { fetchTasks(); }, [fetchTasks]);
  useEffect(() => { if (error) toast.error(error); }, [error]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const columns: { id: TeamMember; title: string }[] = [
    { id: 'unassigned', title: 'Backlog / Non assigné' },
    { id: 'achraf',     title: 'Zone Achraf'           },
    { id: 'ahmed',      title: 'Zone Ahmed'            },
    { id: 'simox',      title: 'Zone Simox'            },
  ];

  /* split validated vs kanban BEFORE applying filters to kanban */
  const validatedTasks = useMemo(() => tasks.filter(t => t.status === 'validated'), [tasks]);
  const activeTasks    = useMemo(() => tasks.filter(t => t.status !== 'validated'), [tasks]);

  const filteredKanban = useMemo(() => {
    return activeTasks.filter(task => {
      if (filterPriority !== 'all' && task.priority !== filterPriority) return false;
      if (filterStatus   !== 'all' && task.status   !== filterStatus)   return false;
      if (filterSearch) {
        const q = filterSearch.toLowerCase();
        return (
          task.title.toLowerCase().includes(q) ||
          task.description?.toLowerCase().includes(q) ||
          task.projectName?.toLowerCase().includes(q) ||
          task.createdBy?.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeTasks, filterPriority, filterStatus, filterSearch]);

  const tasksByColumn = useMemo(() =>
    columns.reduce((acc, col) => {
      acc[col.id] = filteredKanban.filter(t => t.assignedTo === col.id);
      return acc;
    }, {} as Record<TeamMember, Task[]>),
  [filteredKanban]);

  const hasFilters = filterPriority !== 'all' || filterStatus !== 'all' || filterSearch !== '';

  const clearFilters = () => {
    setFilterPriority('all');
    setFilterStatus('all');
    setFilterSearch('');
    toast.info('Filtres réinitialisés');
  };

  const handleDragStart = (e: DragStartEvent) => {
    setActiveTask(tasks.find(t => t.id === e.active.id) || null);
  };

  const handleDragEnd = async ({ active, over }: DragEndEvent) => {
    setActiveTask(null);
    if (!over) return;
    const newAssignee = over.id as TeamMember;
    if (!['unassigned','achraf','ahmed','simox'].includes(newAssignee)) return;
    const task = tasks.find(t => t.id === active.id);
    if (task && task.assignedTo !== newAssignee) {
      try {
        await moveTask(task.id, newAssignee);
        toast.success(`Tâche assignée à ${newAssignee === 'unassigned' ? 'Backlog' : newAssignee}`);
      } catch { toast.error('Erreur lors du déplacement'); }
    }
  };

  const handleClearAll = async () => {
    if (!confirm('Supprimer TOUTES les tâches ? Cette action est irréversible.')) return;
    try { await deleteAllTasks(); toast.success('Toutes les tâches supprimées'); }
    catch { toast.error('Erreur lors de la suppression'); }
  };

  const handleRefresh = async () => {
    try { await fetchTasks(); toast.success('Rafraîchi'); }
    catch { toast.error('Erreur lors du rafraîchissement'); }
  };

  const handleUnvalidate = async (task: Task) => {
    try {
      await updateTask(task.id, { status: 'completed' });
      toast.success(`"${task.title}" remise dans le Kanban`);
    } catch { toast.error('Erreur lors de la dévalidation'); }
  };

  /* loading */
  if (isLoading && tasks.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4" />
          <p className="text-gray-400">Chargement des tâches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* ── HEADER ── */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl font-bold text-white">Gestion des Tâches</h1>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs border ${
              isConnected
                ? 'bg-green-500/20 text-green-400 border-green-500/30'
                : 'bg-red-500/20 text-red-400 border-red-500/30'
            }`}>
              {isConnected ? <Wifi size={14} /> : <WifiOff size={14} />}
              {isConnected ? 'Synchronisé' : 'Déconnecté'}
            </div>
          </div>
          <p className="text-gray-400 mt-1 text-sm">
            {activeTasks.length} tâche{activeTasks.length !== 1 ? 's' : ''} en cours
            {validatedTasks.length > 0 && ` · ${validatedTasks.length} validée${validatedTasks.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Button onClick={handleRefresh} variant="outline" disabled={isLoading}
            className="bg-white/5 border-white/10 text-white hover:bg-white/10" title="Rafraîchir">
            <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} />
          </Button>
          {tasks.length > 0 && (
            <Button onClick={handleClearAll} variant="outline" disabled={isLoading}
              className="bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20">
              <Trash2 size={18} className="mr-2" />Tout Supprimer
            </Button>
          )}
          <Button onClick={() => setShowFilters(!showFilters)} variant="outline"
            className={`${hasFilters ? 'bg-blue-500/20 border-blue-500/40 text-blue-400' : 'bg-white/5 border-white/10 text-white'} hover:bg-white/10`}>
            <Filter size={18} className="mr-2" />Filtrer
            {hasFilters && (
              <span className="ml-2 w-5 h-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center">
                {[filterPriority !== 'all', filterStatus !== 'all', filterSearch !== ''].filter(Boolean).length}
              </span>
            )}
          </Button>
          <Button onClick={() => setCreateOpen(true)} disabled={isLoading}
            className="bg-white text-black hover:bg-white/90">
            <Plus size={18} className="mr-2" />Nouvelle Tâche
          </Button>
        </div>
      </div>

      {/* ── TABS ── */}
      <div className="flex gap-1 p-1 bg-white/5 border border-white/10 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('kanban')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'kanban'
              ? 'bg-white text-black shadow'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          📋 Kanban Board
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
            activeTab === 'kanban' ? 'bg-black/10 text-black' : 'bg-white/10 text-gray-300'
          }`}>{activeTasks.length}</span>
        </button>
        <button
          onClick={() => setActiveTab('validated')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'validated'
              ? 'bg-emerald-500 text-white shadow shadow-emerald-500/30'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          ✅ Tâches Validées
          {validatedTasks.length > 0 && (
            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
              activeTab === 'validated' ? 'bg-white/20 text-white' : 'bg-emerald-500/20 text-emerald-400'
            }`}>{validatedTasks.length}</span>
          )}
        </button>
      </div>

      {/* ── FILTERS PANEL ── */}
      {showFilters && activeTab === 'kanban' && (
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Filtres</h3>
            <div className="flex gap-2">
              {hasFilters && (
                <Button onClick={clearFilters} variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <X size={14} className="mr-1" />Réinitialiser
                </Button>
              )}
              <Button onClick={() => setShowFilters(false)} variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <X size={14} />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-gray-400">Rechercher</label>
              <input type="text" value={filterSearch} onChange={e => setFilterSearch(e.target.value)}
                placeholder="Titre, description, projet..." style={{ colorScheme: 'dark' }}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-white/30" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-gray-400">Priorité</label>
              <select value={filterPriority} onChange={e => setFilterPriority(e.target.value as TaskPriority | 'all')}
                style={{ colorScheme: 'dark' }}
                className="w-full px-3 py-2 bg-neutral-900 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-white/30 cursor-pointer">
                <option value="all">Toutes</option>
                <option value="high">🔥 Haute</option>
                <option value="medium">⚡ Moyenne</option>
                <option value="low">💚 Basse</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-gray-400">Statut</label>
              <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as TaskStatus | 'all')}
                style={{ colorScheme: 'dark' }}
                className="w-full px-3 py-2 bg-neutral-900 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-white/30 cursor-pointer">
                <option value="all">Tous</option>
                <option value="not_started">Pas commencé</option>
                <option value="in_progress">En cours</option>
                <option value="completed">Terminé</option>
              </select>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            {filteredKanban.length} tâche{filteredKanban.length !== 1 ? 's' : ''} affichée{filteredKanban.length !== 1 ? 's' : ''}
            {hasFilters && ` sur ${activeTasks.length}`}
          </p>
        </div>
      )}

      {/* ── KANBAN TAB ── */}
      {activeTab === 'kanban' && (
        <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {columns.map(col => (
              <TaskColumn
                key={col.id}
                id={col.id}
                title={col.title}
                tasks={tasksByColumn[col.id] || []}
                onTaskClick={task => setSelectedTask(task)}
              />
            ))}
          </div>
          <DragOverlay>
            {activeTask ? (
              <div className="rotate-3 scale-105">
                <TaskCard task={activeTask} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}

      {/* ── VALIDATED TAB ── */}
      {activeTab === 'validated' && (
        <div className="space-y-5">
          {validatedTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-[40vh] text-center">
              <div className="text-7xl mb-5">✅</div>
              <h3 className="text-white font-semibold text-xl mb-2">Aucune tâche validée</h3>
              <p className="text-gray-400 text-sm max-w-sm">
                Lorsque vous validez une tâche depuis le Kanban, elle apparaît ici.
              </p>
              <button onClick={() => setActiveTab('kanban')}
                className="mt-6 px-5 py-2.5 rounded-lg bg-white/10 border border-white/10 text-white text-sm hover:bg-white/20 transition-colors">
                ← Retour au Kanban
              </button>
            </div>
          ) : (
            <>
              {/* Summary banner */}
              <div className="flex items-center justify-between px-5 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                  <span className="text-xl">✅</span>
                  {validatedTasks.length} tâche{validatedTasks.length !== 1 ? 's' : ''} validée{validatedTasks.length !== 1 ? 's' : ''}
                </div>
                <span className="text-gray-400 text-xs hidden sm:block">
                  Cliquez sur "↩ Dévalider" pour remettre une tâche dans le Kanban
                </span>
              </div>

              {/* Cards grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {validatedTasks.map(task => {
                  const badge = getPriorityBadge(task.priority);
                  return (
                    <div key={task.id}
                      className="group flex flex-col gap-3 p-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 hover:border-emerald-500/40 transition-all">

                      {/* Title row */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2 min-w-0">
                          <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center text-[11px]">✅</span>
                          <h3 className="text-white font-semibold text-sm line-clamp-2">{task.title}</h3>
                        </div>
                        <span className={`flex-shrink-0 text-[11px] px-2 py-0.5 rounded-full border font-medium ${badge.cls}`}>
                          {badge.icon} {badge.label}
                        </span>
                      </div>

                      {/* Description */}
                      {task.description && (
                        <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed">{task.description}</p>
                      )}

                      {/* Meta chips */}
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-gray-500">
                        {task.projectName && (
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                            {task.projectName}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                          {getAssigneeName(task.assignedTo)}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
                          Par {task.createdBy}
                        </span>
                        {task.dateEnd && (
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                            Fin : {fmtDate(task.dateEnd)}
                          </span>
                        )}
                        {task.dateCreated && (
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                            Créé : {fmtDate(task.dateCreated)}
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 pt-2 border-t border-white/5 mt-auto">
                        <button onClick={() => setSelectedTask(task)}
                          className="flex-1 text-xs px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
                          Voir détails
                        </button>
                        <button onClick={() => handleUnvalidate(task)}
                          className="flex-1 text-xs px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 transition-colors font-semibold">
                          ↩ Dévalider
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* Modals */}
      <CreateTaskModal open={createOpen} onClose={() => setCreateOpen(false)} />
      <TaskDetailsModal task={selectedTask} open={!!selectedTask} onClose={() => setSelectedTask(null)} />
    </div>
  );
}

export default function TasksPage() {
  return (
    <AuthGuard>
      <TasksPageContent />
    </AuthGuard>
  );
}
