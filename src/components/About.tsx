"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { t, language } = useLanguage();
  return (
    <section id="about" className="pt-0 pb-8 md:pb-12 bg-black text-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.03] md:opacity-[0.05] select-none mix-blend-overlay overflow-hidden">
        <h2 className="text-[6rem] md:text-[10rem] lg:text-[16rem] xl:text-[22rem] font-black leading-[0.8] tracking-tighter whitespace-nowrap">
          {language === 'fr' ? 'VISION' : 'VISION'}
        </h2>
      </div>

      <div className="container px-4 md:px-6 max-w-7xl mx-auto space-y-6 md:space-y-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 md:gap-10 lg:gap-14 items-center justify-between">
          
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[45%] space-y-8"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black tracking-tight leading-tight">
              {t('about.title')} <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600">
                {t('about.titleAccent')}
              </span>
            </h2>
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-gray-300 font-medium text-xs tracking-widest uppercase">
              {language === 'fr' ? 'Notre Mission' : 'Our Mission'}
            </span>
            <div className="space-y-4 md:space-y-6 text-gray-400 text-base md:text-lg lg:text-xl leading-relaxed font-light">
              <p>
                {language === 'fr' 
                  ? "Basée à Casablanca, BLJ Services est une agence digitale Maroc née d'une conviction simple : la création site web Casablanca doit allier design d'exception, vitesse et rentabilité." 
                  : "Based in Casablanca, BLJ Services is a digital agency in Morocco built on a clear conviction: web creation should combine exceptional design, speed, and measurable ROI."}
              </p>
              <p className="border-l-2 border-white/20 pl-6 italic">
                {language === 'fr'
                  ? '"Nous ne créons pas seulement des sites web, nous bâtissons des quartiers généraux digitaux qui convertissent l\'attention en revenus."'
                  : '"We don\'t build websites, we build digital headquarters that convert attention into revenue."'}
              </p>
              <p>
                {language === 'fr'
                  ? "En tant qu'agence web Casablanca de référence, nous accompagnons PME et marques au Maroc dans la conception de sites vitrines, plateformes e-commerce, campagnes publicitaires et contenus vidéo à fort impact."
                  : "As a leading web agency in Casablanca, we help SMEs and brands across Morocco build showcase websites, e-commerce platforms, ad campaigns, and high-impact video content."}
              </p>
            </div>
            
            <div className="pt-6 md:pt-8 border-t border-white/10 flex flex-wrap gap-8 md:gap-10 mt-8 md:mt-12">
              <div className="flex flex-col gap-1.5 md:gap-2">
                <span className="text-4xl md:text-5xl lg:text-6xl font-black text-white">12+</span>
                <span className="text-xs md:text-sm font-medium text-gray-400 tracking-widest uppercase">{t('about.stats.projects')}</span>
              </div>
              <div className="flex flex-col gap-1.5 md:gap-2">
                <span className="text-4xl md:text-5xl lg:text-6xl font-black text-white">5.0/5</span>
                <span className="text-xs md:text-sm font-medium text-gray-400 tracking-widest uppercase">{t('about.stats.satisfaction')}</span>
              </div>
              <div className="flex flex-col gap-1.5 md:gap-2">
                <span className="text-4xl md:text-5xl lg:text-6xl font-black text-white">#1</span>
                <span className="text-xs md:text-sm font-medium text-gray-400 tracking-widest uppercase">{t('about.stats.location')}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Imagery (Overlapping Layout) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[50%] relative h-[280px] md:h-[360px] lg:h-[440px] flex items-center justify-center pointer-events-none"
          >
            <div className="absolute inset-0 bg-white/5 rounded-[30px] md:rounded-[40px] blur-3xl mix-blend-screen -z-10" />

            <div className="relative w-full h-full rounded-[30px] md:rounded-[40px] overflow-hidden shadow-2xl border border-white/10 group pointer-events-auto">
              {/* This replaces portfolio1.png with an abstract design purely via CSS to look modern */}
              <div className="absolute inset-0 bg-neutral-900 overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1715635846028-f162249377c8?auto=format&fit=crop&q=80&w=1200" 
                  alt="Satisfied Client" 
                  fill 
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" style={{ objectPosition: 'center 40%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              </div>
            </div>


          </motion.div>

        </div>
      </div>
    </section>
  );
}

