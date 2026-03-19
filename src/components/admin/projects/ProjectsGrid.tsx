"use client";

import { Project } from "@/lib/types/admin";
import ProjectCard from "./ProjectCard";

interface ProjectsGridProps {
  projects: Project[];
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
  onToggleFeatured: (project: Project) => void;
  onTogglePublished: (project: Project) => void;
  onDuplicate?: (project: Project) => void;
}

export default function ProjectsGrid({
  projects,
  onEdit,
  onDelete,
  onToggleFeatured,
  onDuplicate,
}: ProjectsGridProps) {
  if (projects.length === 0) {
    return (
      <div className="bg-neutral-900 border border-white/10 rounded-2xl p-12 text-center">
        <p className="text-gray-400 text-lg">No projects found</p>
        <p className="text-gray-500 text-sm mt-2">Create your first project to get started</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onEdit={onEdit}
          onDelete={(id) => onDelete(project)}
          onToggleFeatured={(id) => onToggleFeatured(project)}
          onDuplicate={onDuplicate}
        />
      ))}
    </div>
  );
}
