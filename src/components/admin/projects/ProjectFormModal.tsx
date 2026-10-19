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

  useEffect(() => {
    if (formData.deployment_type === "offline" && formData.title) {
      const slug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      
      const expectedUrl = `https://public.api.bljservices.com/storage/projects/${slug}/index.html`;
      
      if (formData.url !== expectedUrl) {
        setFormData(prev => ({
          ...prev,
          url: expectedUrl
        }));
      }
    }
  }, [formData.title, formData.deployment_type, formData.url]);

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
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Label className="text-white text-sm font-semibold">
                    Project Deployment Type
                  </Label>
                  <span className="px-2 py-0.5 text-xs font-medium bg-red-500/10 text-red-400 rounded">
                    Required
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {/* Offline Option */}
                  <label
                    className={`relative flex flex-col p-5 rounded-xl cursor-pointer transition-all duration-200 ${
                      formData.deployment_type === "offline"
                        ? "border-2 border-blue-500 bg-blue-500/5 ring-2 ring-blue-500/20"
                        : "border border-white/10 hover:border-white/30 hover:bg-white/5"
                    }`}
                  >
                    <input
                      type="radio"
                      name="deployment_type"
                      value="offline"
                      checked={formData.deployment_type === "offline"}
                      onChange={() =>
                        setFormData({ ...formData, deployment_type: "offline" })
                      }
                      className="sr-only"
                    />
                    
                    {/* Icon */}
                    <div className="mb-3">
                      <svg
                        className={`w-6 h-6 ${
                          formData.deployment_type === "offline"
                            ? "text-blue-400"
                            : "text-gray-400"
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                        />
                      </svg>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="text-white font-semibold text-sm mb-1">
                        Offline Project
                      </div>
                      <div className="text-xs text-gray-400 leading-relaxed">
                        Upload ZIP file to host on your portfolio
                      </div>
                    </div>

                    {/* Selected Indicator */}
                    {formData.deployment_type === "offline" && (
                      <div className="absolute top-3 right-3">
                        <svg
                          className="w-5 h-5 text-blue-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </label>

                  {/* Online Option */}
                  <label
                    className={`relative flex flex-col p-5 rounded-xl cursor-pointer transition-all duration-200 ${
                      formData.deployment_type === "online"
                        ? "border-2 border-blue-500 bg-blue-500/5 ring-2 ring-blue-500/20"
                        : "border border-white/10 hover:border-white/30 hover:bg-white/5"
                    }`}
                  >
                    <input
                      type="radio"
                      name="deployment_type"
                      value="online"
                      checked={formData.deployment_type === "online"}
                      onChange={() =>
                        setFormData({ ...formData, deployment_type: "online" })
                      }
                      className="sr-only"
                    />
                    
                    {/* Icon */}
                    <div className="mb-3">
                      <svg
                        className={`w-6 h-6 ${
                          formData.deployment_type === "online"
                            ? "text-blue-400"
                            : "text-gray-400"
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                        />
                      </svg>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="text-white font-semibold text-sm mb-1">
                        Online Project
                      </div>
                      <div className="text-xs text-gray-400 leading-relaxed">
                        Link to already deployed project
                      </div>
                    </div>

                    {/* Selected Indicator */}
                    {formData.deployment_type === "online" && (
                      <div className="absolute top-3 right-3">
                        <svg
                          className="w-5 h-5 text-blue-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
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
                  disabled={formData.deployment_type === "offline"}
                />
                <p className="text-xs text-gray-400 mt-1">
                  {formData.deployment_type === "online" 
                    ? "Required: The live URL where your project is deployed"
                    : "Auto-generated URL for offline projects"}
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

