"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MonitorPlay, TrendingUp, Share2, Palette, Film } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Services() {
  const { t, language } = useLanguage();
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const services = [
    {
      title: t('services.web.title'),
      description: t('services.web.desc'),
      icon: MonitorPlay,
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200",
      gradient: "from-blue-950/80 via-black/40",
      href: "/services/creation-site-web-casablanca",
    },
    {
      title: t('services.marketing.title'),
      description: t('services.marketing.desc'),
      icon: TrendingUp,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
      gradient: "from-rose-950/80 via-black/40",
      href: "/services/marketing-digital-casablanca",
    },
    {
      title: t('services.social.title'),
      description: t('services.social.desc'),
      icon: Share2,
      image: "https://images.unsplash.com/photo-1683721003111-070bcc053d8b?auto=format&fit=crop&q=80&w=1200",
      gradient: "from-emerald-950/80 via-black/40",
      href: "/services/gestion-reseaux-sociaux-casablanca",
    },
    {
      title: t('services.design.title'),
      description: t('services.design.desc'),
      icon: Palette,
      image: "https://images.unsplash.com/photo-1602576666092-bf6447a729fc?auto=format&fit=crop&q=80&w=1200",
      gradient: "from-amber-950/80 via-black/40",
      href: "/services/design-graphique-casablanca",
    },
    {
      title: t('services.content.title'),
      description: t('services.content.desc'),
      icon: Film,
      image: "https://images.unsplash.com/photo-1678798694643-2b8fddcf900f?auto=format&fit=crop&q=80&w=1200",
      gradient: "from-purple-950/80 via-black/40",
      href: "/services/creation-contenu-video-casablanca",
    },
  ];

  // Track active card on mobile scroll for pagination dots
  useEffect(() => {
    const scrollContainer = document.querySelector('.services-scroll-container');
    if (!scrollContainer) return;

    const handleScroll = (e: Event) => {
      const container = e.target as HTMLElement;
      const cardWidth = container.scrollWidth / services.length;
      const index = Math.round(container.scrollLeft / cardWidth);
      setActiveCardIndex(Math.min(Math.max(0, index), services.length - 1));
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, [services.length]);

  const ctaLabel = language === "fr" ? "Découvrir l'offre" : "Explore service";

  return (
    <section
      id="services"
      className="py-6 md:py-8 bg-neutral-950 text-white relative border-t border-white/5 scroll-mt-[72px] overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] rounded-full bg-white/[0.025] blur-[130px]" />
      </div>

      <div className="container px-4 md:px-6 max-w-[1400px] mx-auto space-y-4 md:space-y-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8"
        >
          <div className="space-y-1 md:space-y-2 max-w-2xl">
            <span className="inline-block py-0.5 px-3 rounded-full bg-white/10 border border-white/20 text-gray-300 font-medium text-xs tracking-widest uppercase">
              Expertises
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black tracking-tight leading-tight">
              {t('services.title')} <br className="hidden md:block" />
              {t('services.titleAccent')}
            </h2>
          </div>
        </motion.div>

        {/* --------------------------------------------------
            DESKTOP - Pure CSS accordion, SSR-friendly
        -------------------------------------------------- */}
        <div className="hidden md:flex srv-track w-full flex-row gap-3 h-[60vh] min-h-[480px] max-h-[600px] rounded-[2.5rem] overflow-hidden bg-black border border-white/10 p-3 shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
          {services.map((service, idx) => (
            <Link
              key={idx}
              href={service.href}
              className="srv-card relative flex flex-col cursor-pointer overflow-hidden rounded-[2rem]"
              style={{ height: "100%" }}
            >
              {/* ── BG image layer ── */}
              <div className="absolute inset-0 w-full h-full overflow-hidden z-0 bg-neutral-900">
                <Image
                  src={service.image}
                  alt={`${service.title} — BLJ Services Agence Digitale Casablanca`}
                  fill
                  sizes="(max-width: 768px) 85vw, 40vw"
                  className="srv-bg object-cover"
                />
                {/* Colour gradient */}
                <div
                  className={`srv-overlay absolute inset-0 bg-gradient-to-t ${service.gradient} to-transparent`}
                />
                {/* Deep bottom darkening */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20" />
                {/* Noise */}
                <div className="absolute inset-0 opacity-[0.12] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
              </div>

              {/* ── Collapsed Title (centered vertically, never clips) ── */}
              <div className="srv-title-collapsed absolute inset-0 z-10 flex items-center justify-center py-8 px-3 pointer-events-none">
                <span className="srv-title-vertical font-black tracking-tight text-white text-lg lg:text-xl xl:text-[22px] leading-none">
                  {service.title}
                </span>
              </div>

              {/* ── Expanded Content ── */}
              <div className="relative z-20 flex flex-col h-full p-7 lg:p-9 justify-between">

                {/* Icon — top-left with extra top margin for clear visibility */}
                <div className="mt-3 lg:mt-4">
                  <div className="srv-icon w-14 h-14 lg:w-16 lg:h-16 rounded-2xl lg:rounded-[1.35rem] backdrop-blur-xl flex items-center justify-center border border-white/20 shadow-2xl">
                    <service.icon size={26} strokeWidth={2.5} className="lg:w-7 lg:h-7" />
                  </div>
                </div>

                {/* Title — active (normal, anchored cleanly at bottom) */}
                <div className="srv-title-active w-[260px] lg:w-[360px] xl:w-[460px]">
                  <h3 className="font-black tracking-tighter text-white text-2xl lg:text-4xl xl:text-5xl mb-3 lg:mb-4 leading-[1.08]">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <div className="srv-desc space-y-3">
                    <p className="text-gray-300 text-sm lg:text-base xl:text-lg leading-relaxed max-w-xl font-medium">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-400">
                      {ctaLabel} <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* --------------------------------------------------
            MOBILE - Card-by-card carousel with snap scroll
        -------------------------------------------------- */}
        <div className="md:hidden relative -mx-4">
          {/* Left fade edge indicator */}
          <div className="absolute left-0 top-0 bottom-12 w-8 bg-gradient-to-r from-neutral-950 to-transparent z-10 pointer-events-none" />
          
          {/* Right fade edge indicator */}
          <div className="absolute right-0 top-0 bottom-12 w-8 bg-gradient-to-l from-neutral-950 to-transparent z-10 pointer-events-none" />

          {/* Scroll container with snap points */}
          <div 
            className="services-scroll-container overflow-x-auto scrollbar-hide px-6 pb-2 snap-x snap-mandatory scroll-smooth"
            style={{ scrollPaddingLeft: '24px' }}
          >
            <div className="flex gap-4 w-max">
              {services.map((service, idx) => (
                <Link
                  key={idx}
                  href={service.href}
                  className="relative flex flex-col overflow-hidden rounded-[2rem] h-[380px] flex-shrink-0 snap-center snap-always active:scale-[0.98] transition-transform"
                  style={{ width: '85vw', maxWidth: '380px' }}
                >
                  <Image
                    src={service.image}
                    alt={`${service.title} — BLJ Services Agence Digitale Casablanca`}
                    fill
                    sizes="85vw"
                    className="object-cover scale-105"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} to-black/10`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute inset-0 opacity-[0.1] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />

                  <div className="relative z-10 flex flex-col h-full p-7 justify-end">
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-xl mb-5">
                      <service.icon size={28} strokeWidth={2.5} className="text-black" />
                    </div>
                    <h3 className="font-black tracking-tighter text-white text-3xl mb-3 leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-gray-300 text-base leading-relaxed mb-3">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400">
                      {ctaLabel} <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Active pagination dots */}
          <div className="flex justify-center gap-2 mt-6">
            {services.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeCardIndex 
                    ? 'w-8 bg-white' 
                    : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
