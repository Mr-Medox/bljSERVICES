"use client";

import Image from "next/image";
import { Star, Eye, EyeOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/lib/types/admin";

interface ProjectPreviewProps {
  project: Partial<Project>;
}

export default function ProjectPreview({ project }: ProjectPreviewProps) {
  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-400 uppercase tracking-wider mb-4">
        Live Preview
      </div>

      {/* Preview Card */}
      <div className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden">
        {/* Image */}
        <div className="relative h-48 w-full bg-neutral-800">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title || "Preview"}
              fill
              unoptimized
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              <span className="text-sm">No image uploaded</span>
            </div>
          )}

          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-blue-500 text-white border-0">
                <Star size={12} className="mr-1 fill-white" />
                Featured
              </Badge>
            </div>
          )}

          {/* Published Status */}
          <div className="absolute top-3 right-3">
            <Badge className={project.published !== false ? "bg-green-500" : "bg-gray-500"}>
              {project.published !== false ? (
                <>
                  <Eye size={12} className="mr-1" />
                  Published
                </>
              ) : (
                <>
                  <EyeOff size={12} className="mr-1" />
                  Draft
                </>
              )}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">
              {project.title || "Untitled Project"}
            </h3>
            <p className="text-sm text-gray-400 uppercase tracking-wider">
              {project.category?.en || "No category"}
            </p>
          </div>

          {project.description?.en && (
            <p className="text-sm text-gray-300 line-clamp-3">
              {project.description.en}
            </p>
          )}

          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant={project.type === "e-commerce" ? "default" : "secondary"}>
              {project.type || "website"}
            </Badge>
            <Badge variant="outline" className="text-gray-400">
              Order: {project.order || 0}
            </Badge>
          </div>

          {project.url && (
            <div className="pt-2 border-t border-white/10">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-400 hover:text-blue-300 truncate block"
              >
                {project.url}
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4 bg-neutral-900 border border-white/10 rounded-xl space-y-2">
        <p className="text-xs text-gray-400">
          <strong className="text-white">Slug:</strong>{" "}
          {project.title ? project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : "auto-generated"}
        </p>
        <p className="text-xs text-gray-400">
          <strong className="text-white">Portfolio URL:</strong>{" "}
          /portfolio/{project.title ? project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : "slug"}
        </p>
      </div>
    </div>
  );
}
