"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Globe } from "lucide-react";

export interface ProjectCardData {
  title: string;
  category: string;
  /** FR category label — used when language is 'fr' */
  category_fr?: string;
  /** EN category label — used when language is 'en' */
  category_en?: string;
  type: string;
  image: string;
  slug?: string;
  url?: string;
  deployment_type?: string;
  featured?: boolean;
}

interface ProjectCardProps {
  project: ProjectCardData;
  index?: number;
  /** Height class, defaults to "h-[420px]" */
  height?: string;
  /** Current language for displaying the right category */
  lang?: "fr" | "en";
}

function getProjectHref(project: ProjectCardData): { href: string; external: boolean } {
  if (project.deployment_type === "online" && project.url) {
    return { href: project.url, external: true };
  }
  if (project.deployment_type === "offline") {
    // For local development, replace the production API domain with localhost
    const url = project.url?.replace("https://public.api.bljservices.com/storage", "http://localhost:8000/storage");
    return { href: url || `/projects/${project.slug || "project"}/index.html`, external: true };
  }
  return { href: `/projects/${project.slug || "project"}/index.html`, external: true };
}

/** Generate a consistent gradient from project title for fallback */
function getGradientForTitle(title: string): string {
  const hash = title.split("").reduce((acc, char) => char.charCodeAt(0) + ((acc << 5) - acc), 0);
  const h1 = Math.abs(hash % 360);
  const h2 = (h1 + 40) % 360;
  return `linear-gradient(135deg, hsl(${h1}, 30%, 15%) 0%, hsl(${h2}, 25%, 8%) 100%)`;
}

function getInitials(title: string): string {
  return title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export default function ProjectCard({
  project,
  index = 0,
  height = "h-[420px]",
  lang = "fr",
}: ProjectCardProps) {
  const { href, external } = getProjectHref(project);
  const [imgError, setImgError] = useState(false);
  const hasImage = project.image && project.image.trim() !== "" && !imgError;

  // Pick the right category label based on current language
  const displayCategory =
    lang === "fr"
      ? project.category_fr ?? project.category
      : project.category_en ?? project.category;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group cursor-pointer relative h-full"
    >
      <Link
        href={href}
        target={external ? "_blank" : "_self"}
        rel={external ? "noopener noreferrer" : ""}
        className="block h-full"
        aria-label={`View project: ${project.title}`}
      >
        <div
          className={`relative overflow-hidden rounded-[2rem] bg-neutral-900 border border-white/10 group-hover:border-white/30 transition-all duration-500 ${height}`}
        >
          {/* Project image OR fallback */}
          {hasImage ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              unoptimized
              onError={() => setImgError(true)}
              className="object-cover transition-all duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100 grayscale group-hover:grayscale-0"
            />
          ) : (
            /* Fallback: subtle gradient + initials */
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: getGradientForTitle(project.title) }}
            >
              <div className="flex flex-col items-center gap-3 opacity-40 group-hover:opacity-60 transition-opacity duration-500">
                <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm">
                  <Globe size={32} className="text-white/50" />
                </div>
                <span className="text-white/40 text-lg font-bold tracking-widest">
                  {getInitials(project.title)}
                </span>
              </div>
            </div>
          )}

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity" />

          {/* Featured badge */}
          {project.featured && (
            <div className="absolute top-5 left-5 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[10px] font-bold tracking-widest uppercase">
                <Sparkles size={10} className="text-white" />
                Featured
              </span>
            </div>
          )}

          {/* Card footer content */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-10">
            <div className="flex justify-between items-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <div className="min-w-0 pr-4">
                <span className="text-sm font-medium text-gray-300 mb-2 block tracking-widest uppercase truncate">
                  {displayCategory}
                </span>
                <h3 className="text-2xl lg:text-3xl font-bold text-white tracking-tight leading-tight">
                  {project.title}
                </h3>
              </div>
              {/* Arrow button — appears on hover */}
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-xl flex-shrink-0 group-hover:scale-110">
                <ArrowUpRight size={20} className="lg:w-[22px] lg:h-[22px]" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
