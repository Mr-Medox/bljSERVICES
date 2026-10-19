"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Layers, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import ProjectCard, { ProjectCardData } from "@/components/ProjectCard";
import MeetingModal from "@/components/MeetingModal";

/* ─── Types ─── */
interface PortfolioPageClientProps {
  projects: ProjectCardData[];
  totalCount: number;
}

const ITEMS_PER_PAGE = 9;

const FILTER_IDS = ["all", "website", "e-commerce", "app", "other"] as const;
type FilterId = (typeof FILTER_IDS)[number];

const filterKeyMap: Record<FilterId, string> = {
  all: "portfolio.filter.all",
  website: "portfolio.filter.website",
  "e-commerce": "portfolio.filter.ecommerce",
  app: "portfolio.filter.app",
  other: "portfolio.filter.other",
};

/* ─── Helpers ─── */
function matchesFilter(type: string | undefined, filterId: FilterId): boolean {
  if (filterId === "all") return true;
  const normalized = (type ?? "").toLowerCase().trim();
  if (filterId === "e-commerce")
    return normalized === "e-commerce" || normalized === "ecommerce";
  return normalized === filterId;
}

/* ─── Variants ─── */
const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const heroChildVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

/* ─── Component ─── */
export default function PortfolioPageClient({
  projects,
  totalCount,
}: PortfolioPageClientProps) {
  const { t, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterSticky, setIsFilterSticky] = useState(false);
  const filterBarRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects = projects.filter((p) =>
    matchesFilter(p.type, activeFilter)
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset to page 1 when filter changes
  const handleFilterChange = useCallback((id: FilterId) => {
    setActiveFilter(id);
    setCurrentPage(1);
  }, []);

  // Navigate to page with smooth scroll
  const goToPage = useCallback((page: number) => {
    setCurrentPage(page);
    // Wait for React to render new content, then scroll with navbar offset
    setTimeout(() => {
      filterBarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }, []);

  // Generate page numbers with ellipsis
  const getPageNumbers = useCallback((): (number | "...")[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | "...")[] = [1];
    if (currentPage > 3) pages.push("...");
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
    return pages;
  }, [totalPages, currentPage]);

  // Track when filter bar becomes sticky
  useEffect(() => {
    const el = filterBarRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsFilterSticky(!entry.isIntersecting),
      { threshold: 1, rootMargin: "-73px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Parallax for hero
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.4]);
  const heroY = useTransform(scrollY, [0, 300], [0, 40]);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* ─── COMPACT HERO ─── */}
      <motion.section
        style={{ opacity: heroOpacity, y: heroY }}
        className="pt-32 pb-8 md:pt-40 md:pb-12 px-4 relative"
      >
        {/* Subtle radial glow behind hero */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.12 }}
            className="space-y-4"
          >
            {/* Badge */}
            <motion.span
              variants={heroChildVariants}
              className="inline-flex items-center py-1.5 px-4 rounded-full bg-white/[0.06] border border-white/[0.12] text-gray-400 font-medium text-[10px] tracking-[0.2em] uppercase backdrop-blur-sm"
            >
              {t("portfolio.page.badge")}
            </motion.span>

            {/* H1 — full title on one line */}
            <motion.h1
              variants={heroChildVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"
            >
              {t("portfolio.page.title")}
            </motion.h1>

            {/* Subtitle + project count */}
            <motion.div
              variants={heroChildVariants}
              className="flex flex-col sm:flex-row sm:items-end gap-3 pt-1"
            >
              <p className="text-gray-400 text-base md:text-lg max-w-lg leading-relaxed">
                {t("portfolio.page.subtitle")}
              </p>
              {totalCount > 0 && (
                <span className="flex-shrink-0 text-xs font-semibold text-gray-600 sm:ml-auto tabular-nums tracking-wide">
                  {totalCount} {language === "fr" ? "projets" : "projects"}
                </span>
              )}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* ─── SENTINEL (for sticky detection) ─── */}
      <div ref={filterBarRef} className="h-0 scroll-mt-[80px]" aria-hidden />

      {/* ─── STICKY FILTER BAR ─── */}
      <div
        className={`sticky top-[72px] z-30 transition-all duration-300 ${
          isFilterSticky
            ? "bg-black/90 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Filter pills */}
            <div className="relative -mx-4 md:mx-0 flex-1 min-w-0">
              <div className="overflow-x-auto scrollbar-hide px-4 md:px-0">
                <div className="flex items-center gap-2 w-max md:w-auto">
                  {FILTER_IDS.map((id) => {
                    const isActive = activeFilter === id;
                    const count = id === "all"
                      ? projects.length
                      : projects.filter((p) => matchesFilter(p.type, id)).length;

                    return (
                      <button
                        key={id}
                        id={`portfolio-filter-${id}`}
                        onClick={() => handleFilterChange(id)}
                        className={`relative px-4 md:px-5 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-bold tracking-wide transition-all duration-300 whitespace-nowrap ${
                          isActive
                            ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.15)] scale-[1.03]"
                            : "bg-white/[0.04] text-gray-500 hover:text-white hover:bg-white/[0.08]"
                        }`}
                      >
                        {t(filterKeyMap[id])}
                        {/* Count badge — only shown for non-all filters with items */}
                        {id !== "all" && count > 0 && (
                          <span
                            className={`ml-1.5 text-[10px] font-semibold tabular-nums ${
                              isActive ? "text-black/50" : "text-gray-600"
                            }`}
                          >
                            {count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Result count (right side, desktop only) */}
            <div className="hidden md:flex items-center gap-2 text-xs text-gray-600 tabular-nums flex-shrink-0">
              <SlidersHorizontal size={12} className="text-gray-700" />
              <span>
                {filteredProjects.length} {t("portfolio.page.resultCount")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── PROJECT GRID ─── */}
      <section className="py-8 md:py-12 px-4">
        <div className="max-w-7xl mx-auto" ref={gridRef}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-center justify-center py-28 gap-5"
              >
                <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center">
                  <Layers size={28} className="text-gray-600" />
                </div>
                <div className="text-center space-y-1">
                  <p className="text-gray-400 text-lg font-medium">
                    {t("portfolio.page.empty")}
                  </p>
                  <button
                    onClick={() => handleFilterChange("all")}
                    className="text-sm text-gray-600 hover:text-white transition-colors underline underline-offset-4"
                  >
                    {language === "fr" ? "Voir tous les projets" : "View all projects"}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                layout
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="flex md:grid flex-row md:flex-none overflow-x-auto md:overflow-visible scrollbar-hide snap-x snap-mandatory scroll-smooth grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 pb-4 md:pb-0"
              >
                {paginatedProjects.map((project, idx) => (
                  <div key={project.slug ?? project.title} className="snap-center snap-always shrink-0 w-[85vw] md:w-auto">
                    <ProjectCard
                      project={project}
                      index={idx}
                      height="h-[400px] md:h-[420px]"
                      lang={language as "fr" | "en"}
                    />
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ─── PAGINATION BAR ─── */}
          {totalPages > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex items-center justify-center gap-2 pt-10 pb-4"
            >
              {/* Previous */}
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label={language === "fr" ? "Page précédente" : "Previous page"}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all duration-300 ${
                  currentPage === 1
                    ? "opacity-30 pointer-events-none bg-white/[0.02] text-gray-700"
                    : "bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                <ChevronLeft size={14} />
                <span className="hidden sm:inline">
                  {language === "fr" ? "Précédent" : "Previous"}
                </span>
              </button>

              {/* Page numbers */}
              <div className="flex items-center gap-1.5">
                {getPageNumbers().map((page, i) =>
                  page === "..." ? (
                    <span
                      key={`ellipsis-${i}`}
                      className="w-10 h-10 flex items-center justify-center text-gray-600 text-sm select-none"
                    >
                      ···
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      aria-label={`Page ${page}`}
                      aria-current={currentPage === page ? "page" : undefined}
                      className={`w-10 h-10 rounded-full text-sm font-bold transition-all duration-300 ${
                        currentPage === page
                          ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.15)] scale-[1.05]"
                          : "bg-white/[0.04] text-gray-500 hover:text-white hover:bg-white/[0.08]"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>

              {/* Next */}
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label={language === "fr" ? "Page suivante" : "Next page"}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all duration-300 ${
                  currentPage === totalPages
                    ? "opacity-30 pointer-events-none bg-white/[0.02] text-gray-700"
                    : "bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                <span className="hidden sm:inline">
                  {language === "fr" ? "Suivant" : "Next"}
                </span>
                <ChevronRight size={14} />
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* ─── CTA BAND ─── */}
      <section className="border-t border-white/[0.06] bg-neutral-950 relative overflow-hidden">
        {/* Subtle background accent */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-white/[0.01] rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8 relative">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight">
              {t("portfolio.page.cta.title")}
            </h2>
            <p className="text-gray-500 text-base md:text-lg max-w-md">
              {t("portfolio.page.cta.subtitle")}
            </p>
          </div>

          <div className="flex-shrink-0">
            <MeetingModal
              buttonText={language === "fr" ? "Parlons-en →" : "Let's talk →"}
              className="px-7 py-3.5 rounded-full bg-white text-black font-bold text-sm tracking-wide hover:bg-gray-100 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.25)] hover:scale-[1.03] inline-flex items-center gap-2"
            />
          </div>
        </div>
      </section>
    </div>
  );
}