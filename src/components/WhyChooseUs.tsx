"use client";

import { motion } from "framer-motion";
import { Zap, ShieldCheck, Heart, UserCheck, Star, Sparkles, Target, Rocket, CheckCircle } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="bg-black text-white relative py-24 sm:py-48 overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#222_0%,_transparent_100%)] opacity-20 pointer-events-none" />

      <div className="container px-6 max-w-7xl mx-auto flex flex-col items-center justify-center relative z-10">
        
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl text-center mb-24"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-gray-300 font-medium text-xs tracking-widest uppercase mb-8 shadow-2xl">
              Pourquoi l'Agence BLJ
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1] mb-12">
            L'excellence <span className="block text-transparent bg-clip-text bg-gradient-to-br from-gray-200 to-gray-700">Créative</span>
            & Stratégique.
          </h2>
        </motion.div>

        {/* Abstract Metrics / Expertise Flow inside a unified frame */}
        <div className="relative w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-neutral-900/40 p-12 md:p-20 rounded-[4rem] border border-white/10 shadow-3xl">
          
          <div className="space-y-12">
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
                className="flex items-center gap-8"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border-[1.5px] border-white/20 flex items-center justify-center shadow-xl">
                  <item.icon size={26} className="text-white z-10" />
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tighter text-white">{item.metric}</h3>
                  <p className="text-sm font-medium text-gray-400 uppercase tracking-[0.2em] leading-relaxed">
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
            <div className="relative w-full aspect-square max-w-md bg-white text-black p-12 rounded-[3.5rem] shadow-2xl overflow-hidden flex flex-col justify-between">
               {/* Abstract background for the client card */}
               <div className="absolute top-0 right-0 w-64 h-64 bg-gray-100 blur-3xl rounded-full mix-blend-multiply opacity-50" />
               
               <div className="relative z-10">
                 <div className="flex gap-1 mb-6">
                   {[1, 2, 3, 4, 5].map((s) => (
                     <Star key={s} size={22} fill="black" />
                   ))}
                 </div>
                 <h4 className="text-3xl font-black tracking-tight leading-tight mb-6">
                   &ldquo;Une expertise rare qui a transformé notre vision en succès digital.&rdquo;
                 </h4>
                 <div className="w-12 h-1 bg-black/20 mb-8 rounded-full" />
                 <div>
                   <span className="block font-black text-xl">Client Satisfait</span>
                   <span className="block text-gray-500 font-bold tracking-widest uppercase text-xs">Directrice de MISSPO</span>
                 </div>
               </div>

               <div className="relative z-10 flex justify-end">
                 <div className="w-16 h-16 rounded-full border-2 border-black flex items-center justify-center">
                    <Star size={32} />
                 </div>
               </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/10 blur-[50px] rounded-full" />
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
