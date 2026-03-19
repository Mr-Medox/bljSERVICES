"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { Upload, X, RefreshCw, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  onRemove: () => void;
  onFileChange?: (file: File | null) => void;
}

export default function ImageUpload({ value, onChange, onRemove, onFileChange }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = Array.from(e.dataTransfer.files);
      const imageFile = files.find((file) =>
        file.type.startsWith("image/")
      );

      if (imageFile) {
        await handleFileUpload(imageFile);
      }
    },
    []
  );

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        await handleFileUpload(file);
      }
    },
    []
  );

  const handleFileUpload = async (file: File) => {
    // Validate file size (2MB max)
    if (file.size > 2 * 1024 * 1024) {
      alert("File size must be less than 2MB");
      return;
    }

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 100);

      // Pass file to parent component
      if (onFileChange) {
        onFileChange(file);
      }

      // Create object URL for preview
      const reader = new FileReader();
      reader.onloadend = () => {
        clearInterval(progressInterval);
        setUploadProgress(100);
        onChange(reader.result as string);
        setTimeout(() => {
          setIsUploading(false);
          setUploadProgress(0);
        }, 500);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload image");
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  if (value) {
    return (
      <div className="space-y-4">
        <div className="relative rounded-2xl overflow-hidden bg-neutral-800 border border-white/10">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={value}
              alt="Project image"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
          
          {/* Image Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <p className="text-xs text-gray-300">
              Image uploaded • Recommended: 1200x900px
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <label htmlFor="replace-image">
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="border-white/10 text-white hover:bg-white/10"
              onClick={() => document.getElementById("replace-image")?.click()}
            >
              <RefreshCw size={14} className="mr-2" />
              Replace
            </Button>
          </label>
          <input
            id="replace-image"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileSelect}
          />
          
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="border-white/10 text-red-400 hover:bg-red-500/10"
            onClick={onRemove}
          >
            <X size={14} className="mr-2" />
            Remove
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative rounded-2xl border-2 border-dashed transition-all duration-300 ${
          isDragging
            ? "border-white bg-white/5 scale-[1.02]"
            : "border-white/20 hover:border-white/40"
        }`}
      >
        <label
          htmlFor="file-upload"
          className="flex flex-col items-center justify-center py-16 px-6 cursor-pointer"
        >
          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
            <Upload size={28} className="text-white" />
          </div>
          
          <h3 className="text-lg font-bold text-white mb-2">
            {isDragging ? "Drop image here" : "Drag & Drop Image Here"}
          </h3>
          <p className="text-sm text-gray-400 mb-4">or click to browse</p>
          
          <div className="space-y-1 text-center">
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-white">Recommended:</span> 1200x900px (4:3 ratio)
            </p>
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-white">Max size:</span> 2MB
            </p>
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-white">Formats:</span> JPG, PNG, WebP
            </p>
          </div>
        </label>
        
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileSelect}
          disabled={isUploading}
        />

        {/* Upload Progress */}
        {isUploading && (
          <div className="absolute inset-0 bg-black/80 rounded-2xl flex flex-col items-center justify-center">
            <div className="w-48 h-2 bg-white/10 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-sm text-white">Uploading... {uploadProgress}%</p>
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
        <p className="text-xs font-semibold text-blue-400 mb-2">💡 Tips for best results:</p>
        <ul className="text-xs text-gray-400 space-y-1">
          <li>• Use high-quality images for professional appearance</li>
          <li>• Maintain 4:3 aspect ratio for consistency</li>
          <li>• Images will be optimized automatically</li>
          <li>• Avoid text-heavy images for better mobile display</li>
        </ul>
      </div>
    </div>
  );
}
