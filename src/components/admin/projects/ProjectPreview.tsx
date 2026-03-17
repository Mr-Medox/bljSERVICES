"use client";

import Image from "next/image";
import { ArrowUpRight, Star, Eye } from "lucide-react";
import { Project } from "@/lib/types/admin";
import { Badge } from "@/components/ui/badge";

interface ProjectPreviewProps {
  project: Project;
}

export default function ProjectPreview({ project }: ProjectPreviewProps) {
  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-white">Live Preview</h3>
        <p className="text-sm text-gray-400">
          How your project will appear on the website
        </p>
      </div>

      {/* Portfolio Grid Card Preview */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
          Portfolio Grid View
        </p>
        <div className="relative h-[350px] w-full overflow-hidden rounded-[2rem] bg-neutral-900 border border-white/10">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title || "Preview"}
              fill
              className="object-cover opacity-80 grayscale"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-600">
              <span className="text-6xl">🖼️</span>
            </div>
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-8">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-sm font-medium text-gray-300 mb-3 block tracking-widest uppercase">
                  {project.category?.en || "Category"}
                </span>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {project.title || "Project Title"}
                </h3>
              </div>
              <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-xl">
                <ArrowUpRight size={24} />
              </div>
            </div>
          </div>

          {/* Status Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {project.featured && (
              <Badge className="bg-blue-500 text-white border-0">
                <Star size={12} className="mr-1 fill-white" />
                Featured
              </Badge>
            )}
            {project.published !== false && (
              <Badge className="bg-green-500 text-white border-0">
                <Eye size={12} className="mr-1" />
                Published
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Compact Card Preview */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
          Admin Card View
        </p>
        <div className="relative h-[280px] w-full overflow-hidden rounded-2xl bg-neutral-900 border border-white/10">
          <div className="relative h-[180px] w-full overflow-hidden bg-neutral-800">
            {project.image ? (
              <Image
                src={project.image}
                alt={project.title || "Preview"}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-600">
                <span className="text-4xl">🖼️</span>
              </div>
            )}
          </div>
          
          <div className="p-4 space-y-2">
            <h3 className="text-lg font-bold text-white line-clamp-1">
              {project.title || "Project Title"}
            </h3>
            <div className="flex items-center gap-2 text-sm">
              <Badge variant="outline" className="text-gray-400 border-white/20">
                {project.category?.en || "Category"}
              </Badge>
              <Badge variant="outline" className="text-gray-400 border-white/20">
                {project.type || "website"}
              </Badge>
            </div>
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 pt-1">
                {project.tags.slice(0, 3).map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Project Details */}
      <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
          Project Details
        </p>
        <div className="space-y-2 text-sm">
          {project.clientName && (
            <div className="flex justify-between">
              <span className="text-gray-400">Client:</span>
              <span className="text-white font-medium">{project.clientName}</span>
            </div>
          )}
          {project.completionDate && (
            <div className="flex justify-between">
              <span className="text-gray-400">Completed:</span>
              <span className="text-white font-medium">{project.completionDate}</span>
            </div>
          )}
          {project.duration && (
            <div className="flex justify-between">
              <span className="text-gray-400">Duration:</span>
              <span className="text-white font-medium">{project.duration}</span>
            </div>
          )}
          {project.url && (
            <div className="flex justify-between">
              <span className="text-gray-400">URL:</span>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 font-medium truncate max-w-[200px]"
              >
                {project.url}
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Description Preview */}
      {(project.description?.en || project.description?.fr) && (
        <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
            Description
          </p>
          <div className="space-y-3">
            {project.description?.en && (
              <div>
                <p className="text-xs text-gray-500 mb-1">🇬🇧 English</p>
                <p className="text-sm text-gray-300 line-clamp-3">
                  {project.description.en}
                </p>
              </div>
            )}
            {project.description?.fr && (
              <div>
                <p className="text-xs text-gray-500 mb-1">🇫🇷 Français</p>
                <p className="text-sm text-gray-300 line-clamp-3">
                  {project.description.fr}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
