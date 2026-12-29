"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import MeetingModal from "./MeetingModal";
import { 
  ArrowUpRight, ShieldCheck, Briefcase, Zap, Search, 
  Sparkles, Target, Rocket, CheckCircle 
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();
  const [isFlipped, setIsFlipped] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [hasAutoFlipped, setHasAutoFlipped] = useState(false);
  const [userHasInteracted, setUserHasInteracted] = useState(false);

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-flip sequence (once only)
  useEffect(() => {
    if (hasAutoFlipped || userHasInteracted) return;

    const initialDelay = setTimeout(() => {
      setIsFlipped(true);
      setHasAutoFlipped(true);

      // Flip back after 4 seconds
      const flipBackDelay = setTimeout(() => {
        setIsFlipped(false);
      }, 4000);

      return () => clearTimeout(flipBackDelay);
    }, 3000);

    return () => clearTimeout(initialDelay);
  }, [hasAutoFlipped, userHasInteracted]);

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center pt-24 md:pt-32 pb-8 md:pb-20 overflow-hidden bg-black selection:bg-white/20">
      {/* Dynamic Background Noise / Gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_#171717_0%,_transparent_65%)]" />
        {/* Soft Golden/Amber Glow for premium touch */}
        <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-amber-500/[0.03] rounded-full blur-[150px] mix-blend-screen" />
        {/* Deep Indigo Glow */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-600/[0.04] rounded-full blur-[120px] mix-blend-screen" />
        {/* Soft Emerald accent */}
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-500/[0.03] rounded-full blur-[150px] mix-blend-screen" />
      </div>

      <div className="container relative z-10 px-4 sm:px-6 max-w-7xl w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-12 lg:gap-8 h-full mt-8 md:mt-0">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[55%] space-y-6 lg:space-y-8 text-center lg:text-left"
          >
            {/* Local SEO & Authority Badge — Premium Dark Luxury Pill */}
            <div className="inline-flex mx-auto lg:mx-0 p-[1px] rounded-full bg-gradient-to-r from-amber-500/40 via-white/25 to-amber-500/40 shadow-[0_0_25px_rgba(245,158,11,0.12)] group/badge">
              <div className="relative overflow-hidden inline-flex items-center py-2 px-5 rounded-full bg-neutral-950/90 backdrop-blur-xl">
                <div className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/badge:animate-shine pointer-events-none" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-amber-200">
                  {t('hero.badge')}
                </span>
              </div>
            </div>

            {/* Title - Always visible */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-black tracking-tighter text-white flex flex-col leading-tight">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                {t('hero.title').split(',')[0]}
              </span>
              {t('hero.title').split(',')[1] && <span>{t('hero.title').split(',')[1]}</span>}
              <span className="block italic font-light text-transparent bg-clip-text bg-gradient-to-r from-white/95 to-white/40 mt-2 md:mt-3 lg:mt-5 text-2xl sm:text-3xl md:text-4xl lg:text-5xl drop-shadow-[0_2px_10px_rgba(255,255,255,0.05)]">
                {t('hero.titleAccent')}
              </span>
              <span className="block not-italic font-semibold tracking-wide text-amber-300/90 text-xs sm:text-sm md:text-base mt-3">
                {t('hero.seoSubtitle')}
              </span>
            </h1>

            {/* Description - Responsive & legible on mobile */}
            <p className="text-gray-400 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed border-l-0 lg:border-l-[3px] border-white/20 pl-0 lg:pl-6 text-xs sm:text-sm md:text-base lg:text-lg">
              {t('hero.description')}
            </p>

            {/* Desktop CTAs - Hidden on mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="hidden md:flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 !mt-4 lg:!mt-6"
            >
              <a
                href="#services"
                className="inline-flex items-center justify-center w-full sm:w-auto rounded-full h-11 md:h-12 px-6 sm:px-8 md:px-10 text-sm font-bold bg-transparent text-white border border-white/20 hover:bg-white/5 transition-all hover:scale-105 active:scale-95 duration-300"
              >
                {t('hero.cta_explorer')}
              </a>
              <div className="w-full sm:w-auto relative z-50">
                <MeetingModal 
                  buttonText={t('hero.cta_talk')} 
                  className="relative overflow-hidden group inline-flex items-center justify-center whitespace-nowrap text-sm bg-white text-black hover:bg-gray-100 h-11 md:h-12 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.15)] font-bold px-8 md:px-10 transition-all hover:scale-105 active:scale-95 duration-300 w-full sm:w-auto"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Interactive Hero Visual (Creative Hover Card with Framer Motion) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[40%] relative flex justify-center items-center min-h-[360px] md:min-h-[380px] lg:h-[460px]"
          >
            <div 
              className="relative w-full max-w-[320px] sm:max-w-[320px] md:max-w-[380px] h-[360px] sm:h-[380px] md:h-[450px] cursor-pointer group"
              style={{ perspective: 1200 }}
              onMouseEnter={!isMobile ? () => {
                setUserHasInteracted(true);
                setIsFlipped(true);
              } : undefined}
              onMouseLeave={!isMobile ? () => setIsFlipped(false) : undefined}
              onClick={isMobile ? () => {
                setUserHasInteracted(true);
                setIsFlipped(!isFlipped);
              } : undefined}
            >
              <motion.div 
                className="w-full h-full relative"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ 
                  rotateY: isFlipped ? 180 : 0,
                  scale: isFlipped ? 1 : 1
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Front Side */}
                <motion.div 
                  className="absolute inset-0 bg-black backdrop-blur-3xl rounded-[2rem] sm:rounded-[2.5rem] flex items-center justify-center overflow-hidden border border-white/10 group-hover:border-white/20 transition-colors duration-500 shadow-2xl"
                  style={{ backfaceVisibility: "hidden" }}
                  animate={{
                    borderColor: hasAutoFlipped 
                      ? ["rgba(255,255,255,0.1)", "rgba(255,255,255,0.15)", "rgba(255,255,255,0.1)"]
                      : "rgba(255,255,255,0.1)"
                  }}
                  transition={{
                    duration: 3,
                    repeat: hasAutoFlipped && !userHasInteracted ? Infinity : 0,
                    ease: "easeInOut"
                  }}
                >
                  {/* Creative Battery/Energy Image Background */}
                  <div 
                    className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1722289016701-7661d52f38c5?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-1000 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 pointer-events-none" />
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay pointer-events-none" />
                  
                  {/* Glass Shine Effect */}
                  <div className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none" />
                  
                  {/* Minimal rotation indicator */}
                  <motion.div 
                    className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hasAutoFlipped ? 0.3 : 0 }}
                    whileHover={{ opacity: 0.6 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-white"
                      animate={{ rotate: hasAutoFlipped ? 0 : 360 }}
                      transition={{ 
                        duration: 2, 
                        repeat: hasAutoFlipped ? 0 : Infinity,
                        ease: "linear" 
                      }}
                    >
                      <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
                    </motion.svg>
                  </motion.div>
                  
                  <div className="relative z-10 flex flex-col items-center justify-center text-center p-6 sm:p-8 -translate-y-12 sm:-translate-y-16">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-[1.1] mb-4 sm:mb-6 tracking-tight uppercase drop-shadow-2xl whitespace-pre-line">
                      {t('hero.core_principle')}
                    </h3>
                    <div className="w-12 sm:w-16 h-1 sm:h-1.5 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
                  </div>
                </motion.div>

                {/* Back Side (Enriched with User Content) */}
                <div 
                  className="absolute inset-0 bg-neutral-950 text-white border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-5 lg:p-6 flex flex-col justify-center overflow-hidden shadow-2xl"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  <div className="absolute -top-20 -right-20 w-48 sm:w-64 h-48 sm:h-64 bg-white/5 blur-3xl rounded-full pointer-events-none" />
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col gap-3 sm:gap-4">
                    {/* Créativité */}
                    <div className="flex items-start gap-3 sm:gap-4 group/item cursor-default">
                      <div className="mt-0.5 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover/item:scale-110 group-hover/item:bg-white/10 transition-all duration-300">
                        <Sparkles size={16} className="text-white sm:w-[18px] sm:h-[18px]" />
                      </div>
                      <div>
                        <h4 className="text-[13px] sm:text-[15px] font-black uppercase tracking-tight mb-0.5 text-white/90">{t('hero.principles.creativity.title')}</h4>
                        <p className="text-gray-400 text-[11px] sm:text-[13px] leading-snug font-medium line-clamp-2 sm:line-clamp-none">
                          {t('hero.principles.creativity.desc')}
                        </p>
                      </div>
                    </div>
                    
                    {/* Résultats */}
                    <div className="flex items-start gap-3 sm:gap-4 group/item cursor-default">
                      <div className="mt-0.5 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover/item:scale-110 group-hover/item:bg-white/10 transition-all duration-300">
                        <Target size={16} className="text-white sm:w-[18px] sm:h-[18px]" />
                      </div>
                      <div>
                        <h4 className="text-[13px] sm:text-[15px] font-black uppercase tracking-tight mb-0.5 text-white/90">{t('hero.principles.results.title')}</h4>
                        <p className="text-gray-400 text-[11px] sm:text-[13px] leading-snug font-medium line-clamp-2 sm:line-clamp-none">
                          {t('hero.principles.results.desc')}
                        </p>
                      </div>
                    </div>

                    {/* Confiance */}
                    <div className="flex items-start gap-3 sm:gap-4 group/item cursor-default">
                      <div className="mt-0.5 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover/item:scale-110 group-hover/item:bg-white/10 transition-all duration-300">
                        <ShieldCheck size={16} className="text-white sm:w-[18px] sm:h-[18px]" />
                      </div>
                      <div>
                        <h4 className="text-[13px] sm:text-[15px] font-black uppercase tracking-tight mb-0.5 text-white/90">{t('hero.principles.trust.title')}</h4>
                        <p className="text-gray-400 text-[11px] sm:text-[13px] leading-snug font-medium line-clamp-2 sm:line-clamp-none">
                          {t('hero.principles.trust.desc')}
                        </p>
                      </div>
                    </div>

                    {/* Innovation */}
                    <div className="flex items-start gap-3 sm:gap-4 group/item cursor-default">
                      <div className="mt-0.5 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover/item:scale-110 group-hover/item:bg-white/10 transition-all duration-300">
                        <Rocket size={16} className="text-white sm:w-[18px] sm:h-[18px]" />
                      </div>
                      <div>
                        <h4 className="text-[13px] sm:text-[15px] font-black uppercase tracking-tight mb-0.5 text-white/90">{t('hero.principles.innovation.title')}</h4>
                        <p className="text-gray-400 text-[11px] sm:text-[13px] leading-snug font-medium line-clamp-2 sm:line-clamp-none">
                          {t('hero.principles.innovation.desc')}
                        </p>
                      </div>
                    </div>

                    {/* Simplicité */}
                    <div className="flex items-start gap-3 sm:gap-4 group/item cursor-default">
                      <div className="mt-0.5 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover/item:scale-110 group-hover/item:bg-white/10 transition-all duration-300">
                        <CheckCircle size={16} className="text-white sm:w-[18px] sm:h-[18px]" />
                      </div>
                      <div>
                        <h4 className="text-[13px] sm:text-[15px] font-black uppercase tracking-tight mb-0.5 text-white/90">{t('hero.principles.simplicity.title')}</h4>
                        <p className="text-gray-400 text-[11px] sm:text-[13px] leading-snug font-medium line-clamp-2 sm:line-clamp-none">
                          {t('hero.principles.simplicity.desc')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Mobile CTAs - Stacked beautifully on mobile, giving direct access to booking */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="md:hidden w-full px-4 flex flex-col gap-3 z-20"
          >
            <div className="w-full relative z-50">
              <MeetingModal 
                buttonText={t('hero.cta_talk')} 
                className="relative overflow-hidden group flex items-center justify-center whitespace-nowrap text-sm bg-white text-black hover:bg-gray-100 h-12 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.15)] font-bold px-8 transition-all hover:scale-105 active:scale-95 duration-300 w-full"
              />
            </div>
            <a
              href="#services"
              className="flex items-center justify-center w-full rounded-full h-12 text-sm font-bold bg-transparent text-white border border-white/20 hover:bg-white/5 shadow-xl transition-all active:scale-95 duration-300"
            >
              {t('hero.cta_explorer')}
            </a>
          </motion.div>

        </div>
      </div>

      {/* Scrolling Text Marquee - Hidden on mobile, now with beautiful edge fading mask */}
      <div 
        className="hidden md:block absolute bottom-0 w-full overflow-hidden border-y border-white/5 py-4 bg-black/50 backdrop-blur-sm z-20"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)"
        }}
      >
        <motion.div
          animate={{ x: [0, -1035] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap opacity-40 hover:opacity-100 transition-opacity"
        >
          {Array(10).fill(t('hero.marquee')).map((text, i) => (
            <span key={i} className="mx-8 text-sm font-bold tracking-[0.3em] text-transparent custom-stroke bg-clip-text">
              {text}
            </span>
          ))}
        </motion.div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .custom-stroke {
          -webkit-text-stroke: 1px rgba(255,255,255,0.4);
          color: transparent;
        }
        @keyframes shine {
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shine {
          animation: shine 1.2s ease-in-out;
        }
      `}} />
    </section>
  );
}
