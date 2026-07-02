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
  url?: string;
  deployment_type?: string;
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
    slug: project.slug,
    url: project.url,
    deployment_type: project.deployment_type
  }));

  const filteredProjects = transformedProjects.filter(
    (project) => activeFilter === "all" || project.type === activeFilter
  );

  // Show message if no projects
  const hasProjects = filteredProjects.length > 0;

  return (
    <section id="portfolio" className="py-6 md:py-8 bg-black text-white relative scroll-mt-[72px]">
      <div className="container px-4 md:px-6 max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start gap-8"
        >
          <div className="space-y-1 md:space-y-2 max-w-2xl">
            <span className="inline-block py-0.5 px-3 rounded-full bg-white/10 border border-white/20 text-gray-300 font-medium text-xs tracking-widest uppercase">
              {t('portfolio.title')}
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black tracking-tight leading-tight">
              {t('language') === 'fr' ? 'Nos Récentes' : 'Our Recent'} <br className="hidden md:block"/>{t('portfolio.titleAccent')}
            </h2>
          </div>

          {/* Filter Buttons - Horizontal scroll on mobile */}
          <div className="relative -mx-4 md:mx-0 mt-6 md:mt-0">
            <div className="overflow-x-auto scrollbar-hide px-4 md:px-0">
              <div className="flex items-center gap-2 w-max md:w-auto">
                {filterOptions.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-4 md:px-5 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-bold tracking-wide transition-all duration-300 whitespace-nowrap ${
                      activeFilter === filter.id
                        ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105"
                        : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Desktop Grid */}
        <motion.div layout className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6" style={{ minHeight: '55vh', maxHeight: '65vh' }}>
          {!hasProjects ? (
            <div className="col-span-full flex items-center justify-center" style={{ minHeight: '45vh' }}>
              <p className="text-gray-400 text-lg">
                {t('language') === 'fr' ? 'Aucun projet disponible pour le moment' : 'No projects available at the moment'}
              </p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
              <Link
                key={project.title}
                href={project.deployment_type === 'online' && project.url ? project.url : `/portfolio/${project.slug || 'project'}`}
                target={project.deployment_type === 'online' && project.url ? "_blank" : "_self"}
                rel={project.deployment_type === 'online' && project.url ? "noopener noreferrer" : ""}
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
                  <div className="relative overflow-hidden rounded-[2rem] bg-neutral-900 border border-white/10 group-hover:border-white/30 transition-all" style={{ height: '45vh', maxHeight: '420px', minHeight: '280px' }}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black flex justify-end via-black/40 to-transparent opacity-90 transition-opacity" />
                    
                    <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-10">
                      <div className="flex justify-between items-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <div>
                          <span className="text-sm font-medium text-gray-300 mb-3 block tracking-widest uppercase">{project.category}</span>
                          <h3 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">{project.title}</h3>
                        </div>
                        <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-xl flex-shrink-0">
                          <ArrowUpRight size={20} className="lg:w-[24px] lg:h-[24px]" />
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

        {/* Mobile: Card-by-card carousel with snap scroll */}
        <div className="md:hidden relative -mx-6">
          {!hasProjects ? (
            <div className="flex items-center justify-center min-h-[400px] px-6">
              <p className="text-gray-400 text-base">
                {t('language') === 'fr' ? 'Aucun projet disponible pour le moment' : 'No projects available at the moment'}
              </p>
            </div>
          ) : (
            <>
              <div 
                className="overflow-x-auto scrollbar-hide px-6 pb-2 snap-x snap-mandatory scroll-smooth"
                style={{ scrollPaddingLeft: '24px' }}
              >
                <div className="flex gap-6 w-max">
                  <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project, idx) => (
                      <Link
                        key={project.title}
                        href={project.deployment_type === 'online' && project.url ? project.url : `/portfolio/${project.slug || 'project'}`}
                        target={project.deployment_type === 'online' && project.url ? "_blank" : "_self"}
                        rel={project.deployment_type === 'online' && project.url ? "noopener noreferrer" : ""}
                        className="block snap-center snap-always"
                        style={{ width: 'calc(100vw - 48px)' }}
                      >
                        <motion.div
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.4 }}
                          className="group cursor-pointer relative h-full"
                        >
                          <div className="relative h-[420px] w-full overflow-hidden rounded-[2rem] bg-neutral-900 border border-white/10 active:border-white/30 transition-all">
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              unoptimized
                              className="object-cover transition-transform duration-700 group-active:scale-105 opacity-90 group-active:opacity-100"
                            />
                            
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
                            
                            <div className="absolute inset-0 flex flex-col justify-end p-7">
                              <div className="flex justify-between items-end">
                                <div>
                                  <span className="text-xs font-medium text-gray-300 mb-3 block tracking-widest uppercase">{project.category}</span>
                                  <h3 className="text-2xl font-bold text-white tracking-tight">{project.title}</h3>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-xl flex-shrink-0">
                                  <ArrowUpRight size={20} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </Link>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Active pagination dots */}
              <div className="flex justify-center gap-2 mt-6">
                {filteredProjects.map((_, idx) => (
                  <div 
                    key={idx} 
                    className="w-2 h-2 rounded-full bg-white/30 transition-all"
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
