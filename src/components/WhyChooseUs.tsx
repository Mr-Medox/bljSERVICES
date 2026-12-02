"use client";

import { motion } from "framer-motion";
import { Zap, ShieldCheck, Heart, UserCheck, Star, Sparkles, Target, Rocket, CheckCircle } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="bg-black text-white relative py-20 md:py-32 lg:py-48 overflow-hidden border-y border-white/5 scroll-mt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#222_0%,_transparent_100%)] opacity-20 pointer-events-none" />

      <div className="container px-4 md:px-6 max-w-7xl mx-auto flex flex-col items-center justify-center relative z-10">
        
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl text-center mb-16 md:mb-24"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-gray-300 font-medium text-xs tracking-widest uppercase mb-6 md:mb-8 shadow-2xl">
              Pourquoi l'Agence BLJ
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[1] mb-8 md:mb-12">
            L'excellence <span className="block text-transparent bg-clip-text bg-gradient-to-br from-gray-200 to-gray-700">Créative</span>
            & Stratégique.
          </h2>
        </motion.div>

        {/* Abstract Metrics / Expertise Flow inside a unified frame */}
        <div className="relative w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center bg-neutral-900/40 p-6 md:p-12 lg:p-20 rounded-[2.5rem] md:rounded-[4rem] border border-white/10 shadow-3xl">
          
          <div className="space-y-8 md:space-y-12">
            {[
              { metric: "Créativité", label: "Des stratégies uniques pour démarquer votre marque.", icon: Sparkles },
              { metric: "Confiance", label: "Transparence et relations solides avec nos clients.", icon: ShieldCheck },
              { metric: "Innovation", label: "Dernières technologies pour faire évoluer votre business.", icon: Rocket },
              { metric: "Simplicité", label: "Stratégies claires pour atteindre vos objectifs.", icon: CheckCircle }
            ].map((item, idx) => (
              <motion.div
                key={item.metric}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-4 md:gap-6 lg:gap-8"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-xl md:rounded-2xl bg-white/5 border-[1.5px] border-white/20 flex items-center justify-center shadow-xl flex-shrink-0">
                  <item.icon size={22} className="text-white z-10 md:w-[24px] md:h-[24px] lg:w-[26px] lg:h-[26px]" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black tracking-tighter text-white">{item.metric}</h3>
                  <p className="text-xs md:text-sm font-medium text-gray-400 uppercase tracking-[0.15em] md:tracking-[0.2em] leading-relaxed">
                    {item.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Frame Content: "Client Satisfait" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full flex items-center justify-center"
          >
            <div className="relative w-full aspect-square max-w-md bg-white text-black p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl overflow-hidden flex flex-col justify-between">
               {/* Abstract background for the client card */}
               <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-gray-100 blur-3xl rounded-full mix-blend-multiply opacity-50" />
               
               <div className="relative z-10">
                 <div className="flex gap-0.5 md:gap-1 mb-4 md:mb-6">
                   {[1, 2, 3, 4, 5].map((s) => (
                     <Star key={s} size={18} fill="black" className="md:w-[22px] md:h-[22px]" />
                   ))}
                 </div>
                 <h4 className="text-xl md:text-2xl lg:text-3xl font-black tracking-tight leading-tight mb-4 md:mb-6">
                   &ldquo;Travail ultra professionnel du début à la fin. Service 10/10, je recommande les yeux fermés !&rdquo;
                 </h4>
                 <div className="w-10 md:w-12 h-0.5 md:h-1 bg-black/20 mb-6 md:mb-8 rounded-full" />
                 <div>
                   <span className="block font-black text-lg md:text-xl">hamza Le H</span>
                   <span className="block text-gray-500 font-bold tracking-widest uppercase text-[10px] md:text-xs">Avis Google Vérifié • 5.0 / 5</span>
                 </div>
               </div>

               <div className="relative z-10 flex justify-end">
                 <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-black flex items-center justify-center">
                    <Star size={24} className="md:w-[32px] md:h-[32px]" />
                 </div>
               </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 w-32 h-32 md:w-40 md:h-40 border border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 w-20 h-20 md:w-24 md:h-24 bg-white/10 blur-[50px] rounded-full" />
          </motion.div>

        </div>

        {/* Massive separator line animated */}
        <motion.div
           initial={{ scaleX: 0 }}
           whileInView={{ scaleX: 1 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.5, ease: "easeInOut" }}
           className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mt-32"
        />

      </div>
    </section>
  );
}
