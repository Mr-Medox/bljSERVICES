"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface Project {
  id: number | string;
  title: string;
  category: {
    fr: string;
    en: string;
  };
  type: string;
  image: string;
  slug?: string;
}

interface PortfolioClientProps {
  projects: Project[];
}

export default function PortfolioClient({ projects }: PortfolioClientProps) {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");

  const filterOptions = [
    { id: "all", label: t('portfolio.filter.all') },
    { id: "website", label: t('portfolio.filter.website') },
    { id: "e-commerce", label: t('portfolio.filter.ecommerce') }
  ];

  // Transform projects to match the expected format for filtering
  const transformedProjects = projects.map(project => ({
    title: project.title,
    category: t('language') === 'fr' ? project.category.fr : project.category.en,
    type: project.type,
    image: project.image,
    slug: project.slug
  }));

  const filteredProjects = transformedProjects.filter(
    (project) => activeFilter === "all" || project.type === activeFilter
  );

  // Show message if no projects
  const hasProjects = filteredProjects.length > 0;

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-black text-white relative scroll-mt-20">
      <div className="container px-6 max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start gap-8"
        >
          <div className="space-y-4 max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-gray-300 font-medium text-xs tracking-widest uppercase mb-4">
              {t('portfolio.title')}
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              {t('language') === 'fr' ? 'Nos Récentes' : 'Our Recent'} <br className="hidden md:block"/>{t('portfolio.titleAccent')}
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 mt-6 md:mt-0">
            {filterOptions.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${
                  activeFilter === filter.id
                    ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105"
                    : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 min-h-[500px]">
          {!hasProjects ? (
            <div className="col-span-full flex items-center justify-center min-h-[400px]">
              <p className="text-gray-400 text-lg">
                {t('language') === 'fr' ? 'Aucun projet disponible pour le moment' : 'No projects available at the moment'}
              </p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
              <Link
                key={project.title}
                href={`/portfolio/${project.slug || 'project'}`}
                className="block"
              >
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ duration: 0.4 }}
                  className="group cursor-pointer relative"
                >
                  <div className="relative h-[350px] sm:h-[450px] w-full overflow-hidden rounded-[2rem] bg-neutral-900 border border-white/10 group-hover:border-white/30 transition-all">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black flex justify-end via-black/40 to-transparent opacity-90 transition-opacity" />
                    
                    <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                      <div className="flex justify-between items-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <div>
                          <span className="text-sm font-medium text-gray-300 mb-3 block tracking-widest uppercase">{project.category}</span>
                          <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{project.title}</h3>
                        </div>
                        <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-xl">
                          <ArrowUpRight size={24} />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
            </AnimatePresence>
          )}
        </motion.div>
      </div>
    </section>
  );
}
