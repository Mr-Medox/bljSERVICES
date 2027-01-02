"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import ProjectCard, { ProjectCardData } from "@/components/ProjectCard";

interface ProjectRaw {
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
  featured?: boolean;
}

interface PortfolioClientProps {
  projects: ProjectRaw[];
}

export default function PortfolioClient({ projects }: PortfolioClientProps) {
  const { t, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");

  // Scroll state for filter fade indicators
  const filterScrollRef = useRef<HTMLDivElement>(null);
  const [scrollState, setScrollState] = useState({ canScrollLeft: false, canScrollRight: true });

  const updateScrollState = useCallback(() => {
    const el = filterScrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setScrollState({
      canScrollLeft: scrollLeft > 4,
      canScrollRight: scrollLeft + clientWidth < scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateScrollState();
    // Re-check on resize (e.g. orientation change)
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const handleFilterScroll = useCallback(() => {
    updateScrollState();
  }, [updateScrollState]);

  const filterOptions = [
    { id: "all", label: t('portfolio.filter.all') },
    { id: "website", label: t('portfolio.filter.website') },
    { id: "e-commerce", label: t('portfolio.filter.ecommerce') },
    { id: "app", label: t('portfolio.filter.app') },
    { id: "other", label: t('portfolio.filter.other') }
  ];

  // Transform projects to match ProjectCardData with both category languages
  const transformedProjects: ProjectCardData[] = projects.map(project => ({
    title: project.title,
    category: language === 'fr' ? project.category.fr : project.category.en,
    category_fr: project.category.fr,
    category_en: project.category.en,
    type: project.type,
    image: project.image,
    slug: project.slug,
    url: project.url,
    deployment_type: project.deployment_type,
    featured: project.featured,
  }));

  const MAX_HOMEPAGE_PROJECTS = 6;

  const filteredProjects = transformedProjects
    .filter((project) => activeFilter === "all" || project.type === activeFilter)
    .slice(0, MAX_HOMEPAGE_PROJECTS);

  // Show message if no projects
  const hasProjects = filteredProjects.length > 0;

  return (
    <section id="portfolio" className="py-6 md:py-8 bg-black text-white relative scroll-mt-[72px] overflow-x-clip">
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
              {language === 'fr' ? 'Nos Récentes' : 'Our Recent'} <br className="hidden md:block"/>{t('portfolio.titleAccent')}
            </h2>
          </div>

          {/* Filter Buttons - Horizontal scroll with fade indicators on mobile */}
          <div className="relative self-stretch -mx-4 md:mx-0 mt-6 md:mt-0">
            {/* Left fade indicator */}
            <div
              className={`absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none md:hidden transition-opacity duration-300 ${
                scrollState.canScrollLeft ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {/* Right fade indicator */}
            <div
              className={`absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none md:hidden transition-opacity duration-300 ${
                scrollState.canScrollRight ? 'opacity-100' : 'opacity-0'
              }`}
            />

            <div
              ref={filterScrollRef}
              onScroll={handleFilterScroll}
              className="overflow-x-auto scrollbar-hide px-4 md:px-0"
            >
              <div className="flex items-center gap-2 w-max md:w-auto">
                {filterOptions.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-3 md:px-5 py-1.5 md:py-2.5 rounded-full text-[11px] md:text-sm font-bold tracking-wide transition-all duration-300 whitespace-nowrap ${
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
        <motion.div layout className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full">
          {!hasProjects ? (
            <div className="col-span-full flex items-center justify-center min-h-[40vh]">
              <p className="text-gray-400 text-lg">
                {language === 'fr' ? 'Aucun projet disponible pour le moment' : 'No projects available at the moment'}
              </p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={`${project.title}-${idx}`}
                  project={project}
                  index={idx}
                  height="h-[400px] xl:h-[450px]"
                  lang={language as "fr" | "en"}
                />
              ))}
            </AnimatePresence>
          )}
        </motion.div>

        {/* Mobile: Card-by-card carousel with snap scroll */}
        <div className="md:hidden relative -mx-4">
          {!hasProjects ? (
            <div className="flex items-center justify-center min-h-[400px] px-6">
              <p className="text-gray-400 text-base">
                {language === 'fr' ? 'Aucun projet disponible pour le moment' : 'No projects available at the moment'}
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
                      <div
                        key={`${project.title}-${idx}`}
                        className="snap-center snap-always block"
                        style={{ width: 'calc(100vw - 48px)' }}
                      >
                        <ProjectCard
                          project={project}
                          index={idx}
                          height="h-[420px]"
                          lang={language as "fr" | "en"}
                        />
                      </div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Pagination dots */}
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

        {/* View All link — responsive */}
        {hasProjects && (
          <>
            {/* Desktop version */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden md:flex justify-center mt-10"
            >
              <Link
                href="/portfolio"
                id="portfolio-view-all"
                className="flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 text-sm font-semibold text-gray-300 hover:text-white hover:border-white/50 transition-all duration-300 group"
              >
                {language === 'fr' ? 'Voir tous les projets' : 'View all projects'}
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>

            {/* Mobile version — full-width prominent CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="md:hidden flex justify-center mt-8 px-2"
            >
              <Link
                href="/portfolio"
                id="portfolio-view-all-mobile"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full border border-white/15 bg-white/5 text-sm font-semibold text-gray-300 active:bg-white/10 transition-all duration-300 group"
              >
                {language === 'fr' ? 'Voir tous les projets' : 'View all projects'}
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
