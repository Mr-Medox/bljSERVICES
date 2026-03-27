"use client";

import { useState, useMemo } from "react";
import { Plus, Target as TargetIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Objective } from "@/lib/types/admin";
import { getObjectives, createObjective, updateObjective, deleteObjective, toggleObjectiveComplete } from "@/lib/api/objectives";
import ObjectiveCard from "@/components/admin/objectives/ObjectiveCard";
import ObjectiveFormModal from "@/components/admin/objectives/ObjectiveFormModal";
import { triggerConfetti } from "@/lib/utils/confetti";

type StatusFilter = "all" | "pending" | "in_progress" | "completed";

export default function ObjectivesPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingObjective, setEditingObjective] = useState<Objective | null>(null);
  const queryClient = useQueryClient();

  // Fetch objectives
  const { data: objectives = [], isLoading } = useQuery({
    queryKey: ["objectives"],
    queryFn: getObjectives,
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: createObjective,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["objectives"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      toast.success("Objective created successfully");
      setIsModalOpen(false);
    },
    onError: () => {
      toast.error("Failed to create objective");
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Objective> }) => updateObjective(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["objectives"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      toast.success("Objective updated successfully");
      setIsModalOpen(false);
      setEditingObjective(null);
    },
    onError: () => {
      toast.error("Failed to update objective");
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: deleteObjective,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["objectives"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      toast.success("Objective deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete objective");
    },
  });

  // Toggle complete mutation
  const toggleCompleteMutation = useMutation({
    mutationFn: toggleObjectiveComplete,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["objectives"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      if (data.status === "completed") {
        triggerConfetti();
        toast.success("🎉 Objective completed! Great job!");
      } else {
        toast.success("Objective marked as incomplete");
      }
    },
    onError: () => {
      toast.error("Failed to toggle objective");
    },
  });

  // Filter objectives
  const filteredObjectives = useMemo(() => {
    let filtered = [...objectives];

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(obj => obj.status === statusFilter);
    }

    // Sort: pending/in_progress first, then by priority, then by target date
    filtered.sort((a, b) => {
      // Completed last
      if (a.status === "completed" && b.status !== "completed") return 1;
      if (a.status !== "completed" && b.status === "completed") return -1;

      // Priority order
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
      if (priorityDiff !== 0) return priorityDiff;

      // Target date (overdue first)
      if (a.targetDate && b.targetDate) {
        return new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime();
      }
      if (a.targetDate) return -1;
      if (b.targetDate) return 1;

      return 0;
    });

    return filtered;
  }, [objectives, statusFilter]);

  const handleCreateObjective = () => {
    setEditingObjective(null);
    setIsModalOpen(true);
  };

  const handleEditObjective = (objective: Objective) => {
    setEditingObjective(objective);
    setIsModalOpen(true);
  };

  const handleSaveObjective = (objectiveData: Partial<Objective>) => {
    if (editingObjective) {
      updateMutation.mutate({ id: editingObjective.id, data: objectiveData });
    } else {
      createMutation.mutate(objectiveData);
    }
  };

  const handleDeleteObjective = (objective: Objective) => {
    if (confirm(`Are you sure you want to delete "${objective.title}"?`)) {
      deleteMutation.mutate(objective.id);
    }
  };

  const handleToggleComplete = (objective: Objective) => {
    toggleCompleteMutation.mutate(objective.id);
  };

  const stats = {
    total: objectives.length,
    pending: objectives.filter(o => o.status === "pending").length,
    inProgress: objectives.filter(o => o.status === "in_progress").length,
    completed: objectives.filter(o => o.status === "completed").length,
    overdue: objectives.filter(o => o.isOverdue && o.status !== "completed").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white mb-2">Objectives</h1>
          <p className="text-gray-400">
            Track your goals and progress • {filteredObjectives.length} {filteredObjectives.length === 1 ? 'objective' : 'objectives'}
          </p>
        </div>
        <Button
          onClick={handleCreateObjective}
          disabled={createMutation.isPending || updateMutation.isPending}
          className="bg-white text-black hover:bg-gray-200 font-bold"
        >
          <Plus size={20} className="mr-2" />
          Create Objective
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-white">{stats.total}</div>
          <div className="text-sm text-gray-400">Total</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-amber-400">{stats.pending}</div>
          <div className="text-sm text-gray-400">Pending</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-blue-400">{stats.inProgress}</div>
          <div className="text-sm text-gray-400">In Progress</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-emerald-400">{stats.completed}</div>
          <div className="text-sm text-gray-400">Completed</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-red-400">{stats.overdue}</div>
          <div className="text-sm text-gray-400">Overdue</div>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={statusFilter === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter("all")}
          className={statusFilter === "all" ? "bg-white text-black" : "border-white/20 text-gray-400"}
        >
          All ({stats.total})
        </Button>
        <Button
          variant={statusFilter === "pending" ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter("pending")}
          className={statusFilter === "pending" ? "bg-white text-black" : "border-white/20 text-gray-400"}
        >
          Pending ({stats.pending})
        </Button>
        <Button
          variant={statusFilter === "in_progress" ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter("in_progress")}
          className={statusFilter === "in_progress" ? "bg-white text-black" : "border-white/20 text-gray-400"}
        >
          In Progress ({stats.inProgress})
        </Button>
        <Button
          variant={statusFilter === "completed" ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter("completed")}
          className={statusFilter === "completed" ? "bg-white text-black" : "border-white/20 text-gray-400"}
        >
          Completed ({stats.completed})
        </Button>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          <p className="text-gray-400 mt-4">Loading objectives...</p>
        </div>
      )}

      {/* Objectives Grid */}
      {!isLoading && filteredObjectives.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredObjectives.map((objective) => (
            <ObjectiveCard
              key={objective.id}
              objective={objective}
              onEdit={handleEditObjective}
              onDelete={handleDeleteObjective}
              onToggleComplete={handleToggleComplete}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && filteredObjectives.length === 0 && (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4">
            <TargetIcon className="w-8 h-8 text-gray-600" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            {statusFilter !== "all" ? "No objectives in this status" : "No objectives yet"}
          </h3>
          <p className="text-gray-400 mb-6">
            {statusFilter !== "all"
              ? "Try selecting a different status"
              : "Create your first objective to start tracking your goals"}
          </p>
          {statusFilter === "all" && (
            <Button onClick={handleCreateObjective} className="bg-white text-black hover:bg-gray-200">
              <Plus size={20} className="mr-2" />
              Create Objective
            </Button>
          )}
        </div>
      )}

      {/* Objective Form Modal */}
      <ObjectiveFormModal
        objective={editingObjective}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingObjective(null);
        }}
        onSave={handleSaveObjective}
      />
    </div>
  );
}
