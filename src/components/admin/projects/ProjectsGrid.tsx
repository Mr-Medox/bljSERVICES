"use client";

import { AnimatePresence } from "framer-motion";
import { Project } from "@/lib/types/admin";
import ProjectCard from "./ProjectCard";

interface ProjectsGridProps {
  projects: Project[];
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
  onToggleFeatured: (project: Project) => void;
  onTogglePublished: (project: Project) => void;
  onDuplicate: (project: Project) => void;
}

export default function ProjectsGrid({
  projects,
  onEdit,
  onDelete,
  onToggleFeatured,
  onTogglePublished,
  onDuplicate,
}: ProjectsGridProps) {
  if (projects.length === 0) {
    return (
      <div className="bg-neutral-900 border border-white/10 rounded-2xl p-16 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <div className="text-6xl">📁</div>
          <h3 className="text-xl font-bold text-white">No projects found</h3>
          <p className="text-gray-400">
            Create your first project to showcase your portfolio
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <AnimatePresence mode="popLayout">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleFeatured={onToggleFeatured}
            onTogglePublished={onTogglePublished}
            onDuplicate={onDuplicate}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
