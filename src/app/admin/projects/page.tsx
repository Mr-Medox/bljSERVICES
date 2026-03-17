"use client";

import { useState, useMemo } from "react";
import { Plus, Search, Grid3x3, List, Filter, Star, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockProjects, isMockMode } from "@/lib/mockData";
import { Project } from "@/lib/types/admin";
import ProjectsGrid from "@/components/admin/projects/ProjectsGrid";
import ProjectsTable from "@/components/admin/projects/ProjectsTable";
import ProjectFormModal from "@/components/admin/projects/ProjectFormModal";
import { useToast } from "@/hooks/use-toast";

type ViewMode = "grid" | "table";
type FilterType = "all" | "featured" | "published" | "draft";

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [filter, setFilter] = useState<FilterType>("all");
  const [sortBy, setSortBy] = useState("date");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const useMock = isMockMode();
  const { toast } = useToast();

  // Filter and search projects
  const filteredProjects = useMemo(() => {
    let filtered = [...mockProjects];

    // Apply search
    if (search) {
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.category.en.toLowerCase().includes(search.toLowerCase()) ||
        project.category.fr.toLowerCase().includes(search.toLowerCase()) ||
        project.tags?.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
      );
    }

    // Apply filter
    if (filter === "featured") {
      filtered = filtered.filter(p => p.featured);
    } else if (filter === "published") {
      filtered = filtered.filter(p => p.published !== false);
    } else if (filter === "draft") {
      filtered = filtered.filter(p => p.published === false);
    }

    // Apply sorting
    if (sortBy === "date") {
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === "title") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "order") {
      filtered.sort((a, b) => a.order - b.order);
    }

    return filtered;
  }, [search, filter, sortBy]);

  const handleCreateProject = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleSaveProject = (projectData: Partial<Project>) => {
    if (editingProject) {
      toast({
        title: "Project Updated",
        description: "Your project has been updated successfully.",
      });
    } else {
      toast({
        title: "Project Created",
        description: "Your new project has been created successfully.",
      });
    }
    setIsModalOpen(false);
    setEditingProject(null);
  };

  const handleDeleteProject = (project: Project) => {
    if (confirm(`Are you sure you want to delete "${project.title}"?`)) {
      toast({
        title: "Project Deleted",
        description: "The project has been removed from your portfolio.",
        variant: "destructive",
      });
    }
  };

  const handleToggleFeatured = (project: Project) => {
    toast({
      title: project.featured ? "Removed from Featured" : "Marked as Featured",
      description: `"${project.title}" has been ${project.featured ? "removed from" : "added to"} featured projects.`,
    });
  };

  const handleTogglePublished = (project: Project) => {
    const isPublished = project.published !== false;
    toast({
      title: isPublished ? "Project Unpublished" : "Project Published",
      description: `"${project.title}" is now ${isPublished ? "hidden from" : "visible on"} your portfolio.`,
    });
  };

  const handleDuplicate = (project: Project) => {
    toast({
      title: "Project Duplicated",
      description: `A copy of "${project.title}" has been created.`,
    });
  };

  const stats = {
    total: mockProjects.length,
    featured: mockProjects.filter(p => p.featured).length,
    published: mockProjects.filter(p => p.published !== false).length,
    draft: mockProjects.filter(p => p.published === false).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white mb-2">
            Portfolio Projects {useMock && <span className="text-amber-500 text-lg">(Demo Mode)</span>}
          </h1>
          <p className="text-gray-400">
            Manage and showcase your best work • {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>
        <Button
          onClick={handleCreateProject}
          className="bg-white text-black hover:bg-gray-200 font-bold"
        >
          <Plus size={20} className="mr-2" />
          Create Project
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-white">{stats.total}</div>
          <div className="text-sm text-gray-400">Total Projects</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-blue-400">{stats.featured}</div>
          <div className="text-sm text-gray-400">Featured</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-green-400">{stats.published}</div>
          <div className="text-sm text-gray-400">Published</div>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-white/10">
          <div className="text-2xl font-black text-amber-400">{stats.draft}</div>
          <div className="text-sm text-gray-400">Drafts</div>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <Input
            placeholder="Search by title, category, or tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 bg-neutral-900 border-white/10 text-white"
          />
        </div>

        {/* Filter */}
        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
            className={filter === "all" ? "bg-white text-black" : "border-white/20 text-gray-400"}
          >
            All
          </Button>
          <Button
            variant={filter === "featured" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("featured")}
            className={filter === "featured" ? "bg-white text-black" : "border-white/20 text-gray-400"}
          >
            <Star size={16} className="mr-1" />
            Featured
          </Button>
          <Button
            variant={filter === "published" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("published")}
            className={filter === "published" ? "bg-white text-black" : "border-white/20 text-gray-400"}
          >
            <Eye size={16} className="mr-1" />
            Published
          </Button>
          <Button
            variant={filter === "draft" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("draft")}
            className={filter === "draft" ? "bg-white text-black" : "border-white/20 text-gray-400"}
          >
            <EyeOff size={16} className="mr-1" />
            Drafts
          </Button>
        </div>

        {/* Sort */}
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[180px] bg-neutral-900 border-white/10 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Sort by Date</SelectItem>
            <SelectItem value="title">Sort by Title</SelectItem>
            <SelectItem value="order">Sort by Order</SelectItem>
          </SelectContent>
        </Select>

        {/* View Toggle */}
        <div className="flex gap-1 p-1 rounded-lg bg-neutral-900 border border-white/10">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("grid")}
            className={viewMode === "grid" ? "bg-white text-black" : "text-gray-400"}
          >
            <Grid3x3 size={18} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("table")}
            className={viewMode === "table" ? "bg-white text-black" : "text-gray-400"}
          >
            <List size={18} />
          </Button>
        </div>
      </div>

      {/* Projects Display */}
      {viewMode === "grid" ? (
        <ProjectsGrid
          projects={filteredProjects}
          onEdit={handleEditProject}
          onDelete={handleDeleteProject}
          onToggleFeatured={handleToggleFeatured}
          onTogglePublished={handleTogglePublished}
          onDuplicate={handleDuplicate}
        />
      ) : (
        <ProjectsTable
          projects={filteredProjects}
          pagination={undefined}
          onPageChange={() => {}}
        />
      )}

      {/* Project Form Modal */}
      <ProjectFormModal
        project={editingProject}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProject(null);
        }}
        onSave={handleSaveProject}
      />
    </div>
  );
}
