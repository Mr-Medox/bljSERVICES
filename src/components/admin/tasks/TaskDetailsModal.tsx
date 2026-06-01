"use client";

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Task, TeamMember, TaskPriority, TaskStatus } from '@/lib/types/tasks';
import { useTaskStore } from '@/lib/store/taskStore';
import { toast } from 'sonner';
import { 
  getTaskTimeStatusColor, 
  getPriorityIcon,
  getStatusLabel,
  formatDate,
  getDaysRemaining,
  calculateTaskTimeStatus
} from '@/lib/utils/taskUtils';
import { Calendar, User, Clock, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskDetailsModalProps {
  task: Task | null;
  open: boolean;
  onClose: () => void;
}

export default function TaskDetailsModal({ task, open, onClose }: TaskDetailsModalProps) {
  const { updateTask, deleteTask, updateTaskStatus } = useTaskStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Partial<Task>>({});

  if (!task) return null;

  const currentTimeStatus = calculateTaskTimeStatus(task.dateCreated, task.dateEnd);
  const daysRemaining = getDaysRemaining(task.dateEnd);

  const handleEdit = () => {
    setEditData({
      title: task.title,
      description: task.description,
      projectId: task.projectId,
      assignedTo: task.assignedTo,
      priority: task.priority,
      status: task.status,
      dateEnd: task.dateEnd,
    });
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await updateTask(task.id, editData);
      toast.success('Tâche mise à jour');
      setIsEditing(false);
    } catch (error) {
      toast.error('Erreur lors de la mise à jour');
    }
  };

  const handleDelete = async () => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      try {
        await deleteTask(task.id);
        toast.success('Tâche supprimée');
        onClose();
      } catch (error) {
        toast.error('Erreur lors de la suppression');
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-neutral-950 border-white/10 text-white max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-3">
            {getPriorityIcon(task.priority)} {task.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Time Status Banner */}
          <div className={cn(
            "p-4 rounded-xl border-2",
            getTaskTimeStatusColor(currentTimeStatus)
          )}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span className="font-medium">
                  {currentTimeStatus === 'healthy' && 'Statut: Sain 🟢'}
                  {currentTimeStatus === 'warning' && 'Statut: Attention 🟠'}
                  {currentTimeStatus === 'overdue' && 'Statut: En retard 🔴'}
                  {currentTimeStatus === 'no_deadline' && 'Statut: Pas de deadline ⚪'}
                </span>
              </div>
              {daysRemaining !== null && (
                <span className="text-sm">
                  {daysRemaining < 0 
                    ? `${Math.abs(daysRemaining)} jours en retard` 
                    : `${daysRemaining} jours restants`
                  }
                </span>
              )}
            </div>
          </div>

          {isEditing ? (
            /* Edit Mode */
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Titre</Label>
                <Input
                  value={editData.title || ''}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={editData.description || ''}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  className="bg-white/5 border-white/10 text-white"
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Assigner à</Label>
                  <Select
                    value={editData.assignedTo}
                    onValueChange={(value: TeamMember) => setEditData({ ...editData, assignedTo: value })}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-950 border-white/10">
                      <SelectItem value="unassigned">Non assigné</SelectItem>
                      <SelectItem value="achraf">Achraf</SelectItem>
                      <SelectItem value="ahmed">Ahmed</SelectItem>
                      <SelectItem value="simox">Simox</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Statut</Label>
                  <Select
                    value={editData.status}
                    onValueChange={(value: TaskStatus) => setEditData({ ...editData, status: value })}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-950 border-white/10">
                      <SelectItem value="not_started">Pas commencé</SelectItem>
                      <SelectItem value="in_progress">En cours</SelectItem>
                      <SelectItem value="completed">Terminé</SelectItem>
                      <SelectItem value="validated">Validé</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Priorité</Label>
                  <Select
                    value={editData.priority}
                    onValueChange={(value: TaskPriority) => setEditData({ ...editData, priority: value })}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-950 border-white/10">
                      <SelectItem value="low">💚 Basse</SelectItem>
                      <SelectItem value="medium">⚡ Moyenne</SelectItem>
                      <SelectItem value="high">🔥 Haute</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Date de fin</Label>
                  <Input
                    type="datetime-local"
                    value={editData.dateEnd || ''}
                    onChange={(e) => setEditData({ ...editData, dateEnd: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setIsEditing(false)}
                  variant="outline"
                  className="flex-1 bg-white/5 border-white/10 text-white hover:bg-white/10"
                >
                  Annuler
                </Button>
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-white text-black hover:bg-white/90"
                >
                  Sauvegarder
                </Button>
              </div>
            </div>
          ) : (
            /* View Mode */
            <div className="space-y-4">
              {/* Description */}
              {task.description && (
                <div>
                  <Label className="text-gray-400">Description</Label>
                  <p className="text-white mt-1">{task.description}</p>
                </div>
              )}

              {/* Project */}
              {task.projectId && (
                <div>
                  <Label className="text-gray-400">Projet</Label>
                  <p className="text-white mt-1">{task.projectName || task.projectId}</p>
                </div>
              )}

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-400">Statut</Label>
                  <p className="text-white mt-1">{getStatusLabel(task.status)}</p>
                </div>
                <div>
                  <Label className="text-gray-400">Priorité</Label>
                  <p className="text-white mt-1">
                    {getPriorityIcon(task.priority)} {task.priority === 'high' ? 'Haute' : task.priority === 'medium' ? 'Moyenne' : 'Basse'}
                  </p>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar size={16} className="text-gray-400" />
                  <div>
                    <p className="text-gray-400">Créé le</p>
                    <p className="text-white">{formatDate(task.dateCreated)}</p>
                  </div>
                </div>
                {task.dateEnd && (
                  <div className="flex items-center gap-2 text-sm">
                    <Clock size={16} className="text-gray-400" />
                    <div>
                      <p className="text-gray-400">Deadline</p>
                      <p className="text-white">{formatDate(task.dateEnd)}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Created By */}
              <div className="flex items-center gap-2 text-sm">
                <User size={16} className="text-gray-400" />
                <div>
                  <p className="text-gray-400">Créé par</p>
                  <p className="text-white">{task.createdBy}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 pt-4">
                {/* Validate button — only shown if not already validated */}
                {task.status !== 'validated' && (
                  <Button
                    onClick={async () => {
                      try {
                        await updateTaskStatus(task.id, 'validated');
                        toast.success('Tâche validée ✅ — déplacée dans Tâches Validées');
                        onClose();
                      } catch {
                        toast.error('Erreur lors de la validation');
                      }
                    }}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
                  >
                    ✅ Valider cette tâche
                  </Button>
                )}
                <div className="flex gap-3">
                  <Button
                    onClick={handleEdit}
                    className="flex-1 bg-white text-black hover:bg-white/90"
                  >
                    Modifier
                  </Button>
                  <Button
                    onClick={handleDelete}
                    variant="outline"
                    className="bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
