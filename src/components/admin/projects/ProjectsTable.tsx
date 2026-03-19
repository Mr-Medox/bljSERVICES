"use client";

import Image from "next/image";
import { Edit, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Project } from "@/lib/types/admin";
import { PaginationMeta } from "@/lib/types/api";

interface ProjectsTableProps {
  projects: Project[];
  pagination?: PaginationMeta;
  onPageChange: (page: number) => void;
  onEdit?: (project: Project) => void;
  onDelete?: (project: Project) => void;
}

export default function ProjectsTable({ projects, pagination, onPageChange, onEdit, onDelete }: ProjectsTableProps) {
  if (projects.length === 0) {
    return (
      <div className="bg-neutral-900 border border-white/10 rounded-2xl p-12 text-center">
        <p className="text-gray-400 text-lg">No projects found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-gray-400">Image</TableHead>
              <TableHead className="text-gray-400">Title</TableHead>
              <TableHead className="text-gray-400">Category</TableHead>
              <TableHead className="text-gray-400">Type</TableHead>
              <TableHead className="text-gray-400">Status</TableHead>
              <TableHead className="text-gray-400 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id} className="border-white/10 hover:bg-white/5">
                <TableCell>
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-neutral-800">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={64}
                      height={64}
                      unoptimized
                      className="object-cover w-full h-full"
                    />
                  </div>
                </TableCell>
                <TableCell className="font-medium text-white">{project.title}</TableCell>
                <TableCell className="text-gray-400">{project.category.en}</TableCell>
                <TableCell>
                  <Badge variant={project.type === "e-commerce" ? "default" : "secondary"}>
                    {project.type}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={project.featured ? "default" : "outline"}>
                    {project.featured ? "Featured" : "Regular"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="text-gray-400 hover:text-white"
                      onClick={() => onEdit?.(project)}
                    >
                      <Edit size={16} />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="text-red-400 hover:text-red-300"
                      onClick={() => onDelete?.(project)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination && pagination.last_page > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">
            Showing {pagination.from} to {pagination.to} of {pagination.total} results
          </p>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={pagination.current_page === 1}
              onClick={() => onPageChange(pagination.current_page - 1)}
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={pagination.current_page === pagination.last_page}
              onClick={() => onPageChange(pagination.current_page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
