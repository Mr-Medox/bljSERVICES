"use client";

import { useState } from "react";
import Image from "next/image";
import { MoreVertical, Edit, Trash2, Star, Eye, Copy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Project } from "@/lib/types/admin";

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
  onToggleFeatured: (id: string) => void;
  onDuplicate?: (project: Project) => void;
}

export default function ProjectCard({
  project,
  onEdit,
  onDelete,
  onToggleFeatured,
  onDuplicate,
}: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="group relative bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-300 hover:scale-[1.02]">
      {/* Image */}
      <div className="relative h-64 w-full overflow-hidden bg-neutral-800">
        {!imageError ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            unoptimized
            className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">
            <span className="text-sm">No image</span>
          </div>
        )}
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-blue-500 text-white border-0">
              <Star size={12} className="mr-1 fill-white" />
              Featured
            </Badge>
          </div>
        )}

        {/* Quick Actions on Hover */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            size="sm"
            variant="secondary"
            className="bg-white/90 hover:bg-white text-black"
            onClick={() => onEdit(project)}
          >
            <Edit size={14} className="mr-1" />
            Edit
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Title & Category */}
        <div>
          <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">
            {project.title}
          </h3>
          <p className="text-sm text-gray-400 uppercase tracking-wider">
            {project.category.en}
          </p>
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge
            variant={project.type === "e-commerce" ? "default" : "secondary"}
            className="text-xs"
          >
            {project.type}
          </Badge>
          <Badge variant="outline" className="text-xs text-gray-400">
            Order: {project.order}
          </Badge>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              className="text-gray-400 hover:text-white"
              onClick={() => onToggleFeatured(project.id)}
            >
              <Star
                size={16}
                className={project.featured ? "fill-blue-500 text-blue-500" : ""}
              />
            </Button>
            {project.url && (
              <Button
                size="sm"
                variant="ghost"
                className="text-gray-400 hover:text-white"
                onClick={() => {
                  let url = project.url;
                  if (project.deployment_type === "offline" && url) {
                    url = url.replace("https://public.api.bljservices.com/storage", "http://localhost:8000/storage");
                  }
                  window.open(url, "_blank");
                }}
              >
                <Eye size={16} />
              </Button>
            )}
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center justify-center h-8 w-8 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
              <MoreVertical size={16} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-neutral-900 border-white/10">
              <DropdownMenuItem
                onClick={() => onEdit(project)}
                className="text-white hover:bg-white/10"
              >
                <Edit size={14} className="mr-2" />
                Edit
              </DropdownMenuItem>
              {onDuplicate && (
                <DropdownMenuItem
                  onClick={() => onDuplicate(project)}
                  className="text-white hover:bg-white/10"
                >
                  <Copy size={14} className="mr-2" />
                  Duplicate
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem
                onClick={() => onDelete(project.id)}
                className="text-red-400 hover:bg-red-500/10"
              >
                <Trash2 size={14} className="mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
