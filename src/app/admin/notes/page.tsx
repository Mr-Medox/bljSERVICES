"use client";

import { useState, useMemo } from "react";
import { Plus, Search, StickyNote as StickyNoteIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Note } from "@/lib/types/admin";
import { getNotes, createNote, updateNote, deleteNote, toggleNotePin } from "@/lib/api/notes";
import NoteCard from "@/components/admin/notes/NoteCard";
import NoteFormModal from "@/components/admin/notes/NoteFormModal";

type CategoryFilter = "all" | "general" | "client" | "project" | "reminder" | "idea";

export default function NotesPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const queryClient = useQueryClient();

  // Fetch notes
  const { data: notes = [], isLoading } = useQuery({
    queryKey: ["notes"],
    queryFn: getNotes,
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-pinned-notes"] });
      toast.success("Note created successfully");
      setIsModalOpen(false);
    },
    onError: () => {
      toast.error("Failed to create note");
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Note> }) => updateNote(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-pinned-notes"] });
      toast.success("Note updated successfully");
      setIsModalOpen(false);
      setEditingNote(null);
    },
    onError: () => {
      toast.error("Failed to update note");
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-pinned-notes"] });
      toast.success("Note deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete note");
    },
  });

  // Toggle pin mutation
  const togglePinMutation = useMutation({
    mutationFn: toggleNotePin,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-pinned-notes"] });
    },
    onError: () => {
      toast.error("Failed to toggle pin");
    },
  });

  // Filter and search notes
  const filteredNotes = useMemo(() => {
    let filtered = [...notes];

    // Apply category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter(note => note.category === categoryFilter);
    }

    // Apply search
    if (search) {
      filtered = filtered.filter(note =>
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.content.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort: pinned first, then by date
    filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return filtered;
  }, [notes, search, categoryFilter]);

  const handleCreateNote = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleSaveNote = (noteData: Partial<Note>) => {
    if (editingNote) {
      updateMutation.mutate({ id: editingNote.id, data: noteData });
    } else {
      createMutation.mutate(noteData);
    }
  };

  const handleDeleteNote = (note: Note) => {
    if (confirm(`Are you sure you want to delete "${note.title}"?`)) {
      deleteMutation.mutate(note.id);
    }
  };

  const handleTogglePin = (note: Note) => {
    togglePinMutation.mutate(note.id);
  };

  const stats = {
    total: notes.length,
    pinned: notes.filter(n => n.isPinned).length,
    byCategory: {
      general: notes.filter(n => n.category === "general").length,
      client: notes.filter(n => n.category === "client").length,
      project: notes.filter(n => n.category === "project").length,
      reminder: notes.filter(n => n.category === "reminder").length,
      idea: notes.filter(n => n.category === "idea").length,
    },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white mb-2">Notes</h1>
          <p className="text-gray-400">
            Quick notes and reminders • {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
          </p>
        </div>
        <Button
          onClick={handleCreateNote}
          disabled={createMutation.isPending || updateMutation.isPending}
          className="bg-white text-black hover:bg-gray-200 font-bold"
        >
          <Plus size={20} className="mr-2" />
          Create Note
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-white">{stats.total}</div>
          <div className="text-sm text-gray-400">Total</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-amber-400">{stats.pinned}</div>
          <div className="text-sm text-gray-400">Pinned</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-cyan-400">{stats.byCategory.client}</div>
          <div className="text-sm text-gray-400">Client</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-blue-400">{stats.byCategory.project}</div>
          <div className="text-sm text-gray-400">Project</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-amber-400">{stats.byCategory.reminder}</div>
          <div className="text-sm text-gray-400">Reminder</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-purple-400">{stats.byCategory.idea}</div>
          <div className="text-sm text-gray-400">Idea</div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <Input
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 bg-neutral-900 border-white/10 text-white"
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={categoryFilter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setCategoryFilter("all")}
            className={categoryFilter === "all" ? "bg-white text-black" : "border-white/20 text-gray-400"}
          >
            All
          </Button>
          <Button
            variant={categoryFilter === "general" ? "default" : "outline"}
            size="sm"
            onClick={() => setCategoryFilter("general")}
            className={categoryFilter === "general" ? "bg-white text-black" : "border-white/20 text-gray-400"}
          >
            General
          </Button>
          <Button
            variant={categoryFilter === "client" ? "default" : "outline"}
            size="sm"
            onClick={() => setCategoryFilter("client")}
            className={categoryFilter === "client" ? "bg-white text-black" : "border-white/20 text-gray-400"}
          >
            Client
          </Button>
          <Button
            variant={categoryFilter === "project" ? "default" : "outline"}
            size="sm"
            onClick={() => setCategoryFilter("project")}
            className={categoryFilter === "project" ? "bg-white text-black" : "border-white/20 text-gray-400"}
          >
            Project
          </Button>
          <Button
            variant={categoryFilter === "reminder" ? "default" : "outline"}
            size="sm"
            onClick={() => setCategoryFilter("reminder")}
            className={categoryFilter === "reminder" ? "bg-white text-black" : "border-white/20 text-gray-400"}
          >
            Reminder
          </Button>
          <Button
            variant={categoryFilter === "idea" ? "default" : "outline"}
            size="sm"
            onClick={() => setCategoryFilter("idea")}
            className={categoryFilter === "idea" ? "bg-white text-black" : "border-white/20 text-gray-400"}
          >
            Idea
          </Button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          <p className="text-gray-400 mt-4">Loading notes...</p>
        </div>
      )}

      {/* Notes Grid */}
      {!isLoading && filteredNotes.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
              onTogglePin={handleTogglePin}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && filteredNotes.length === 0 && (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4">
            <StickyNoteIcon className="w-8 h-8 text-gray-600" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            {search || categoryFilter !== "all" ? "No notes found" : "No notes yet"}
          </h3>
          <p className="text-gray-400 mb-6">
            {search || categoryFilter !== "all"
              ? "Try adjusting your filters"
              : "Create your first note to get started"}
          </p>
          {!search && categoryFilter === "all" && (
            <Button onClick={handleCreateNote} className="bg-white text-black hover:bg-gray-200">
              <Plus size={20} className="mr-2" />
              Create Note
            </Button>
          )}
        </div>
      )}

      {/* Note Form Modal */}
      <NoteFormModal
        note={editingNote}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSaveNote}
      />
    </div>
  );
}
