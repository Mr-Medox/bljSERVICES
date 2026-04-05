"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Project } from "@/lib/types/admin";
import ImageUpload from "./ImageUpload";
import ProjectPreview from "./ProjectPreview";
import ZipUpload from "./ZipUpload";

interface ProjectFormModalProps {
  project?: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (project: Partial<Project>, zipFile?: File | null, imageFile?: File | null) => void;
}

export default function ProjectFormModal({
  project,
  isOpen,
  onClose,
  onSave,
}: ProjectFormModalProps) {
  const [formData, setFormData] = useState<Partial<Project>>({
    title: "",
    category: { fr: "", en: "" },
    type: "website",
    deployment_type: "offline",
    image: "",
    description: { fr: "", en: "" },
    url: "",
    featured: false,
    order: 0,
  });
  const [zipFile, setZipFile] = useState<File | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    if (project) {
      setFormData(project);
      setZipFile(null);
      setImageFile(null);
    } else {
      setFormData({
        title: "",
        category: { fr: "", en: "" },
        type: "website",
        deployment_type: "offline",
        image: "",
        description: { fr: "", en: "" },
        url: "",
        featured: false,
        order: 0,
      });
      setZipFile(null);
      setImageFile(null);
    }
  }, [project, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData, zipFile, imageFile);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-7xl h-[90vh] bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl font-black text-white">
              {project ? "Edit Project" : "Create New Project"}
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              {project ? "Update project details" : "Add a new project to your portfolio"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <X size={20} className="text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex">
          {/* Form Section - 60% */}
          <div className="w-[60%] overflow-y-auto p-6 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Deployment Type Selector */}
              <div className="p-4 bg-neutral-800 rounded-xl border border-white/10">
                <Label className="text-white text-sm font-semibold mb-3 block">
                  🚀 Project Deployment Type <span className="text-red-400">*</span>
                </Label>
                <div className="space-y-3">
                  <label className="flex items-start gap-3 p-3 rounded-lg border-2 border-white/10 hover:border-white/30 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="deployment_type"
                      value="offline"
                      checked={formData.deployment_type === "offline"}
                      onChange={(e) =>
                        setFormData({ ...formData, deployment_type: "offline" })
                      }
                      className="mt-1 w-4 h-4"
                    />
                    <div className="flex-1">
                      <div className="text-white font-medium">📦 Offline Project (Upload ZIP)</div>
                      <div className="text-sm text-gray-400 mt-1">
                        Host the project on your portfolio by uploading a ZIP file
                      </div>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-3 rounded-lg border-2 border-white/10 hover:border-white/30 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="deployment_type"
                      value="online"
                      checked={formData.deployment_type === "online"}
                      onChange={(e) =>
                        setFormData({ ...formData, deployment_type: "online" })
                      }
                      className="mt-1 w-4 h-4"
                    />
                    <div className="flex-1">
                      <div className="text-white font-medium">🌐 Online Project (External Link)</div>
                      <div className="text-sm text-gray-400 mt-1">
                        Link to a project that's already deployed elsewhere
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* ZIP Upload - Only show for offline projects */}
              {formData.deployment_type === "offline" && (
                <div>
                  <Label className="text-white text-sm font-semibold mb-3 block">
                    📦 Project ZIP File {!project && <span className="text-red-400">*</span>}
                  </Label>
                  <ZipUpload
                    value={zipFile}
                    onChange={setZipFile}
                    onRemove={() => setZipFile(null)}
                  />
                </div>
              )}

              {/* Image Upload */}
              <div>
                <Label className="text-white text-sm font-semibold mb-3 block">
                  📸 Project Thumbnail
                </Label>
                <ImageUpload
                  value={formData.image}
                  onChange={(url) => setFormData({ ...formData, image: url })}
                  onRemove={() => setFormData({ ...formData, image: "" })}
                  onFileChange={setImageFile}
                />
              </div>

              {/* Project Title */}
              <div>
                <Label className="text-white text-sm font-semibold mb-3 block">
                  📝 Project Title <span className="text-red-400">*</span>
                </Label>
                <Input
                  placeholder="e.g., E-Commerce Platform"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="bg-neutral-800 border-white/10 text-white"
                  required
                />
              </div>

              {/* Category - Bilingual */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-white text-sm font-semibold mb-3 block">
                    Category (English) <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    placeholder="e.g., E-Commerce / Health"
                    value={formData.category?.en || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category: { ...formData.category!, en: e.target.value },
                      })
                    }
                    className="bg-neutral-800 border-white/10 text-white"
                    required
                  />
                </div>
                <div>
                  <Label className="text-white text-sm font-semibold mb-3 block">
                    Category (Français) <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    placeholder="e.g., E-Commerce / Santé"
                    value={formData.category?.fr || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category: { ...formData.category!, fr: e.target.value },
                      })
                    }
                    className="bg-neutral-800 border-white/10 text-white"
                    required
                  />
                </div>
              </div>

              {/* Type */}
              <div>
                <Label className="text-white text-sm font-semibold mb-3 block">
                  Project Type
                </Label>
                <Select
                  value={formData.type}
                  onValueChange={(value: "website" | "e-commerce" | "app" | "other") =>
                    setFormData({ ...formData, type: value })
                  }
                >
                  <SelectTrigger className="bg-neutral-800 border-white/10 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-neutral-800 border-white/10">
                    <SelectItem value="website">Website</SelectItem>
                    <SelectItem value="e-commerce">E-Commerce</SelectItem>
                    <SelectItem value="app">App</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Description - Bilingual */}
              <div className="space-y-4">
                <Label className="text-white text-sm font-semibold block">
                  📋 Description (Optional)
                </Label>
                <div>
                  <Label className="text-gray-400 text-xs mb-2 block">English</Label>
                  <Textarea
                    placeholder="Describe the project in English..."
                    value={formData.description?.en || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: { ...formData.description!, en: e.target.value },
                      })
                    }
                    className="bg-neutral-800 border-white/10 text-white min-h-[100px]"
                  />
                </div>
                <div>
                  <Label className="text-gray-400 text-xs mb-2 block">Français</Label>
                  <Textarea
                    placeholder="Décrivez le projet en français..."
                    value={formData.description?.fr || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: { ...formData.description!, fr: e.target.value },
                      })
                    }
                    className="bg-neutral-800 border-white/10 text-white min-h-[100px]"
                  />
                </div>
              </div>

              {/* Project URL */}
              <div>
                <Label className="text-white text-sm font-semibold mb-3 block">
                  🔗 External Project URL {formData.deployment_type === "online" && <span className="text-red-400">*</span>}
                </Label>
                <Input
                  type="url"
                  placeholder="https://example.com"
                  value={formData.url || ""}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="bg-neutral-800 border-white/10 text-white"
                  required={formData.deployment_type === "online"}
                />
                <p className="text-xs text-gray-400 mt-1">
                  {formData.deployment_type === "online" 
                    ? "Required: The live URL where your project is deployed"
                    : "Optional: Link to external URL (overrides ZIP project)"}
                </p>
              </div>

              {/* Settings */}
              <div className="space-y-4 p-4 bg-neutral-800 rounded-xl border border-white/10">
                <Label className="text-white text-sm font-semibold block">
                  ⚙️ Display Settings
                </Label>
                
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) =>
                      setFormData({ ...formData, featured: e.target.checked })
                    }
                    className="w-4 h-4 rounded border-white/20 bg-neutral-700"
                  />
                  <Label htmlFor="featured" className="text-white text-sm cursor-pointer">
                    ⭐ Featured Project (Show prominently)
                  </Label>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="published"
                    checked={formData.published !== false}
                    onChange={(e) =>
                      setFormData({ ...formData, published: e.target.checked })
                    }
                    className="w-4 h-4 rounded border-white/20 bg-neutral-700"
                  />
                  <Label htmlFor="published" className="text-white text-sm cursor-pointer">
                    👁️ Published (Visible on portfolio)
                  </Label>
                </div>

                <div>
                  <Label className="text-white text-sm mb-2 block">
                    Display Order
                  </Label>
                  <Input
                    type="number"
                    min="0"
                    value={formData.order}
                    onChange={(e) =>
                      setFormData({ ...formData, order: parseInt(e.target.value) || 0 })
                    }
                    className="bg-neutral-700 border-white/10 text-white w-32"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Lower numbers appear first
                  </p>
                </div>
              </div>
            </form>
          </div>

          {/* Preview Section - 40% */}
          <div className="w-[40%] bg-black border-l border-white/10 p-6 overflow-y-auto">
            <ProjectPreview project={formData as Project} />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-white/10">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="border-white/10 text-white hover:bg-white/10"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-white text-black hover:bg-gray-200"
          >
            {project ? "Update Project" : "Create Project"}
          </Button>
        </div>
      </div>
    </div>
  );
}

