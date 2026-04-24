"use client";

import { useState, useMemo, useEffect } from 'react';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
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

function TasksPageContent() {
  const { tasks, moveTask, fetchTasks, deleteAllTasks, isLoading, error } = useTaskStore();
  const { isConnected } = useTaskEvents(); // Real-time sync
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [filterPriority, setFilterPriority] = useState<TaskPriority | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'all'>('all');
  const [filterSearch, setFilterSearch] = useState('');

  // Load tasks on mount
  useEffect(() => {
    console.log('Fetching tasks...');
    fetchTasks();
  }, [fetchTasks]);

  // Show error toast if there's an error
  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Group tasks by assignee
  const columns: { id: TeamMember; title: string }[] = [
    { id: 'unassigned', title: 'Backlog / Non assigné' },
    { id: 'achraf', title: 'Zone Achraf' },
    { id: 'ahmed', title: 'Zone Ahmed' },
    { id: 'simox', title: 'Zone Simox' },
  ];

  // Apply filters
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // Priority filter
      if (filterPriority !== 'all' && task.priority !== filterPriority) {
        return false;
      }
      
      // Status filter
      if (filterStatus !== 'all' && task.status !== filterStatus) {
        return false;
      }
      
      // Search filter
      if (filterSearch) {
        const searchLower = filterSearch.toLowerCase();
        return (
          task.title.toLowerCase().includes(searchLower) ||
          task.description?.toLowerCase().includes(searchLower) ||
          task.projectName?.toLowerCase().includes(searchLower) ||
          task.projectId?.toLowerCase().includes(searchLower) ||
          task.createdBy?.toLowerCase().includes(searchLower)
        );
      }
      
      return true;
    });
  }, [tasks, filterPriority, filterStatus, filterSearch]);

  const tasksByColumn = useMemo(() => {
    return columns.reduce((acc, column) => {
      acc[column.id] = filteredTasks.filter(task => task.assignedTo === column.id);
      return acc;
    }, {} as Record<TeamMember, Task[]>);
  }, [filteredTasks]);

  const hasActiveFilters = filterPriority !== 'all' || filterStatus !== 'all' || filterSearch !== '';

  const clearFilters = () => {
    setFilterPriority('all');
    setFilterStatus('all');
    setFilterSearch('');
    toast.info('Filtres réinitialisés');
  };

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find(t => t.id === event.active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveTask(null);
      return;
    }

    const taskId = active.id as string;
    const newAssignee = over.id as TeamMember;

    // Check if it's a valid team member
    if (!['unassigned', 'achraf', 'ahmed', 'simox'].includes(newAssignee)) {
      setActiveTask(null);
      return;
    }

    const task = tasks.find(t => t.id === taskId);
    if (task && task.assignedTo !== newAssignee) {
      try {
        await moveTask(taskId, newAssignee);
        toast.success(`Tâche assignée à ${newAssignee === 'unassigned' ? 'Backlog' : newAssignee}`);
      } catch (error) {
        toast.error('Erreur lors du déplacement de la tâche');
      }
    }

    setActiveTask(null);
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
  };

  const handleClearAll = async () => {
    if (confirm('Êtes-vous sûr de vouloir supprimer TOUTES les tâches ? Cette action est irréversible.')) {
      try {
        await deleteAllTasks();
        toast.success('Toutes les tâches ont été supprimées');
      } catch (error) {
        toast.error('Erreur lors de la suppression des tâches');
      }
    }
  };

  const handleRefresh = async () => {
    try {
      await fetchTasks();
      toast.success('Tâches et statuts temporels rafraîchis');
    } catch (error) {
      toast.error('Erreur lors du rafraîchissement');
    }
  };

  // Loading state
  if (isLoading && tasks.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-gray-400">Chargement des tâches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-white">Gestion des Tâches</h1>
            {/* Real-time sync indicator */}
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs ${
              isConnected 
                ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                : 'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              {isConnected ? <Wifi size={14} /> : <WifiOff size={14} />}
              {isConnected ? 'Synchronisé' : 'Déconnecté'}
            </div>
          </div>
          <p className="text-gray-400 mt-1">
            Kanban Board - {tasks.length} tâche{tasks.length !== 1 ? 's' : ''} au total
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={handleRefresh}
            variant="outline"
            disabled={isLoading}
            className="bg-white/5 border-white/10 text-white hover:bg-white/10"
            title="Rafraîchir les tâches"
          >
            <RefreshCw size={20} className={isLoading ? 'animate-spin' : ''} />
          </Button>
          {tasks.length > 0 && (
            <Button
              onClick={handleClearAll}
              variant="outline"
              disabled={isLoading}
              className="bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20"
            >
              <Trash2 size={20} className="mr-2" />
              Tout Supprimer
            </Button>
          )}
          <Button
            onClick={() => setShowFilters(!showFilters)}
            variant="outline"
            className={`${
              hasActiveFilters 
                ? 'bg-blue-500/20 border-blue-500/40 text-blue-400' 
                : 'bg-white/5 border-white/10 text-white'
            } hover:bg-white/10`}
          >
            <Filter size={20} className="mr-2" />
            Filtrer
            {hasActiveFilters && (
              <span className="ml-2 w-5 h-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center">
                {[filterPriority !== 'all', filterStatus !== 'all', filterSearch !== ''].filter(Boolean).length}
              </span>
            )}
          </Button>
          <Button
            onClick={() => setCreateModalOpen(true)}
            disabled={isLoading}
            className="bg-white text-black hover:bg-white/90"
          >
            <Plus size={20} className="mr-2" />
            Nouvelle Tâche
          </Button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold text-lg">Filtres</h3>
            <div className="flex gap-2">
              {hasActiveFilters && (
                <Button
                  onClick={clearFilters}
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-white"
                >
                  <X size={16} className="mr-1" />
                  Réinitialiser
                </Button>
              )}
              <Button
                onClick={() => setShowFilters(false)}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
              >
                <X size={16} />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Rechercher</label>
              <input
                type="text"
                value={filterSearch}
                onChange={(e) => setFilterSearch(e.target.value)}
                placeholder="Titre, description, projet, créateur..."
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-white/20"
              />
            </div>

            {/* Priority Filter */}
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Priorité</label>
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value as TaskPriority | 'all')}
                className="w-full px-3 py-2 bg-neutral-900 border border-white/10 rounded-lg text-white focus:outline-none focus:border-white/20 cursor-pointer"
                style={{ colorScheme: 'dark' }}
              >
                <option value="all" className="bg-neutral-900 text-white">Toutes</option>
                <option value="high" className="bg-neutral-900 text-white">🔥 Haute</option>
                <option value="medium" className="bg-neutral-900 text-white">⚡ Moyenne</option>
                <option value="low" className="bg-neutral-900 text-white">💚 Basse</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Statut</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as TaskStatus | 'all')}
                className="w-full px-3 py-2 bg-neutral-900 border border-white/10 rounded-lg text-white focus:outline-none focus:border-white/20 cursor-pointer"
                style={{ colorScheme: 'dark' }}
              >
                <option value="all" className="bg-neutral-900 text-white">Tous</option>
                <option value="not_started" className="bg-neutral-900 text-white">Pas commencé</option>
                <option value="in_progress" className="bg-neutral-900 text-white">En cours</option>
                <option value="completed" className="bg-neutral-900 text-white">Terminé</option>
                <option value="validated" className="bg-neutral-900 text-white">Validé</option>
              </select>
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 text-sm text-gray-400">
            {filteredTasks.length} tâche{filteredTasks.length !== 1 ? 's' : ''} trouvée{filteredTasks.length !== 1 ? 's' : ''}
            {hasActiveFilters && ` sur ${tasks.length} au total`}
          </div>
        </div>
      )}

      {/* Kanban Board */}
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {columns.map((column) => (
            <TaskColumn
              key={column.id}
              id={column.id}
              title={column.title}
              tasks={tasksByColumn[column.id] || []}
              onTaskClick={handleTaskClick}
            />
          ))}
        </div>

        {/* Drag Overlay */}
        <DragOverlay>
          {activeTask ? (
            <div className="rotate-3 scale-105">
              <TaskCard task={activeTask} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Modals */}
      <CreateTaskModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
      />

      <TaskDetailsModal
        task={selectedTask}
        open={!!selectedTask}
        onClose={() => setSelectedTask(null)}
      />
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
