"use client";

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CreateTaskInput, TeamMember, TaskPriority } from '@/lib/types/tasks';
import { useTaskStore } from '@/lib/store/taskStore';
import { useAuthStore } from '@/lib/store/authStore';
import { toast } from 'sonner';
import { X } from 'lucide-react';

interface CreateTaskModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CreateTaskModal({ open, onClose }: CreateTaskModalProps) {
  const { user } = useAuthStore();
  const addTask = useTaskStore((state) => state.addTask);

  const [formData, setFormData] = useState<CreateTaskInput>({
    title: '',
    description: '',
    projectId: '',
    assignedTo: 'unassigned',
    priority: 'medium',
    dateEnd: '',
    tags: [],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error('Le titre est requis');
      return;
    }

    try {
      await addTask(formData);
      toast.success('Tâche créée avec succès');
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        projectId: '',
        assignedTo: 'unassigned',
        priority: 'medium',
        dateEnd: '',
        tags: [],
      });
      
      onClose();
    } catch (error) {
      toast.error('Erreur lors de la création de la tâche');
    }
  };

  const handleSkipDeadline = () => {
    setFormData({ ...formData, dateEnd: '' });
    toast.info('Date de fin ignorée');
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-neutral-950 border-white/10 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Créer une nouvelle tâche</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-white">
              Titre de la tâche <span className="text-red-400">*</span>
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ex: Intégration API de paiement"
              className="bg-white/5 border-white/10 text-white"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-white">
              Description
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Détails de la tâche..."
              className="bg-white/5 border-white/10 text-white min-h-[100px]"
              rows={4}
            />
          </div>

          {/* Project ID (Optional - for now just text input) */}
          <div className="space-y-2">
            <Label htmlFor="projectId" className="text-white">
              Projet associé (optionnel)
            </Label>
            <Input
              id="projectId"
              value={formData.projectId}
              onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
              placeholder="Nom du projet"
              className="bg-white/5 border-white/10 text-white"
            />
          </div>

          {/* Assigned To */}
          <div className="space-y-2">
            <Label htmlFor="assignedTo" className="text-white">
              Assigner à
            </Label>
            <Select
              value={formData.assignedTo}
              onValueChange={(value: TeamMember) => setFormData({ ...formData, assignedTo: value })}
            >
              <SelectTrigger className="bg-white/5 border-white/10 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-neutral-950 border-white/10">
                <SelectItem value="unassigned">Non assigné (Backlog)</SelectItem>
                <SelectItem value="achraf">Achraf (Lead Dev)</SelectItem>
                <SelectItem value="ahmed">Ahmed</SelectItem>
                <SelectItem value="simox">Simox</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <Label htmlFor="priority" className="text-white">
              Priorité
            </Label>
            <Select
              value={formData.priority}
              onValueChange={(value: TaskPriority) => setFormData({ ...formData, priority: value })}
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

          {/* Deadline */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="dateEnd" className="text-white">
                Date de fin (optionnel)
              </Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleSkipDeadline}
                className="text-gray-400 hover:text-white"
              >
                <X size={16} className="mr-1" />
                Ignorer
              </Button>
            </div>
            <Input
              id="dateEnd"
              type="datetime-local"
              value={formData.dateEnd}
              onChange={(e) => setFormData({ ...formData, dateEnd: e.target.value })}
              className="bg-white/5 border-white/10 text-white"
            />
            <p className="text-xs text-gray-500">
              Si aucune date n'est définie, la tâche sera en mode neutre (gris)
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 bg-white/5 border-white/10 text-white hover:bg-white/10"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-white text-black hover:bg-white/90"
            >
              Créer la tâche
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
