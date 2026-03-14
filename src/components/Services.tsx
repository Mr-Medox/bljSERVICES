"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  MonitorPlay,
  TrendingUp,
  Search,
  Film,
  Palette,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "Website Development",
    description:
      "Conception de sièges sociaux digitaux de haute performance avec des technologies de pointe.",
    icon: MonitorPlay,
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=1200",
    gradient: "from-blue-950/60 via-black/30",
  },
  {
    title: "Meta & TikTok Ads",
    description:
      "Stratégies d'acquisition virales conçues pour une conversion immédiate et un ROI mesurable.",
    icon: TrendingUp,
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1200",
    gradient: "from-rose-950/60 via-black/30",
  },
  {
    title: "SEO Optimization",
    description:
      "Visibilité organique pérenne pour transformer votre site en un canal d'acquisition automatique.",
    icon: Search,
    image:
      "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?auto=format&fit=crop&q=80&w=1200",
    gradient: "from-emerald-950/60 via-black/30",
  },
  {
    title: "Reels Video Editing",
    description:
      "Storytelling dynamique format court pour captiver l'attention en moins de 3 secondes.",
    icon: Film,
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200",
    gradient: "from-amber-950/60 via-black/30",
  },
  {
    title: "Brand Identity",
    description:
      "Création d'univers graphiques exclusifs qui imposent le respect et la préférence de marque.",
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1200",
    gradient: "from-purple-950/60 via-black/30",
  },
];

export default function Services() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-neutral-950 text-white relative border-t border-white/5 scroll-mt-10 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] rounded-full bg-white/[0.025] blur-[130px]" />
      </div>

      <div className="container px-6 max-w-[1400px] mx-auto space-y-16 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row justify-between items-end gap-8"
        >
          <div className="space-y-4 max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-gray-300 font-medium text-xs tracking-widest uppercase mb-2">
              Expertises
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight leading-tight">
              Nos Services <br className="hidden md:block" />
              Premium.
            </h2>
          </div>
        </motion.div>

        {/* ──────────────────────────────────────────────────
            DESKTOP — Pure CSS accordion, ZERO JS on hover
        ────────────────────────────────────────────────── */}
        {!isMobile && (
          <div className="srv-track w-full flex flex-row gap-4 h-[650px] rounded-[3.5rem] overflow-hidden bg-black border border-white/10 p-4 shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="srv-card relative flex flex-col cursor-pointer overflow-hidden rounded-[2.8rem]"
                style={{ height: "100%" }}
              >
                {/* ── BG image layer ── */}
                <div className="absolute inset-0 w-full h-full overflow-hidden z-0 bg-neutral-900">
                  <div
                    className="srv-bg absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${service.image})` }}
                  />
                  {/* Colour gradient */}
                  <div
                    className={`srv-overlay absolute inset-0 bg-gradient-to-t ${service.gradient} to-transparent`}
                  />
                  {/* Deep bottom darkening */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  {/* Noise */}
                  <div className="absolute inset-0 opacity-[0.12] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
                </div>

                {/* ── Content ── */}
                <div className="relative z-20 flex flex-col h-full p-10 justify-end">

                  {/* Icon */}
                  <div className="mb-8">
                    <div className="srv-icon w-16 h-16 rounded-[1.5rem] backdrop-blur-xl flex items-center justify-center border border-white/20 shadow-2xl">
                      <service.icon size={28} strokeWidth={2.5} />
                    </div>
                  </div>

                  {/* Title — collapsed (rotated sideways) */}
                  <div className="srv-title-collapsed absolute bottom-36 left-10 whitespace-nowrap origin-bottom-left">
                    <span className="font-black tracking-tighter text-white text-xl md:text-2xl">
                      {service.title}
                    </span>
                  </div>

                  {/* Title — active (normal) */}
                  <div className="srv-title-active">
                    <h3 className="font-black tracking-tighter text-white text-4xl md:text-5xl lg:text-6xl mb-5 leading-none">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <div className="srv-desc">
                      <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-xl pb-7 font-medium">
                        {service.description}
                      </p>
                    </div>

                    {/* CTA */}
                    <div className="srv-cta inline-block">
                      <button className="inline-flex items-center gap-3 text-black bg-white rounded-full px-8 py-4 font-black text-sm uppercase tracking-widest shadow-2xl hover:bg-gray-100 active:scale-95 transition-all duration-200 group">
                        <span>En savoir plus</span>
                        <ArrowUpRight
                          size={20}
                          className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ──────────────────────────────────────────────────
            MOBILE — Stacked cards, fade+slide-in on scroll
        ────────────────────────────────────────────────── */}
        {isMobile && (
          <div className="flex flex-col gap-4">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col overflow-hidden rounded-[2.2rem] min-h-[240px] cursor-pointer"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center scale-105"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} to-black/10`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 opacity-[0.1] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />

                <div className="relative z-10 flex flex-col h-full p-7 justify-end">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-xl mb-4">
                    <service.icon size={22} strokeWidth={2.5} className="text-black" />
                  </div>
                  <h3 className="font-black tracking-tighter text-white text-2xl mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed max-w-sm">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
