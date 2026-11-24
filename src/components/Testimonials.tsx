"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ShieldCheck, ArrowUpRight, MessageSquareQuote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface Review {
  name: string;
  role: string;
  commentFr: string;
  commentEn: string;
  stars: number;
  date: string;
  service: string;
}

const reviews: Review[] = [
  {
    name: "hamza Le H",
    role: "Avis vérifié Google",
    commentFr: "Travail ultra professionnel du début à la fin. Ce qui m'a le plus marqué et que j'ai vraiment kiffé, c'est la planification avant de commencer le moindre truc. Rien n'est laissé au hasard : une architecture technique et organisationnelle clean et carrée, et surtout, une communication au top entre le client et l'équipe. On sent tout de suite qu'on est avec des pros qui maîtrisent leur sujet. الله يبارك، service is 10/10. Je recommande les yeux fermés ! 🚀",
    commentEn: "Ultra professional work from start to finish. What impressed me the most was the planning before starting anything. Clean technical architecture, and above all, top-notch communication. 10/10 service, highly recommended! 🚀",
    stars: 5,
    date: "Il y a quelques jours",
    service: "Architecture & Dév",
  },
  {
    name: "Ahmed Saifeddine",
    role: "Avis vérifié Google",
    commentFr: "Superbe travail avec l'équipe BLJ Services !",
    commentEn: "Superb work with the BLJ Services team!",
    stars: 5,
    date: "Il y a quelques jours",
    service: "Service Client",
  },
  {
    name: "J.Mohammed",
    role: "Avis vérifié Google",
    commentFr: "Superbe travail avec l'équipe BLJ Services !",
    commentEn: "Superb work with the BLJ Services team!",
    stars: 5,
    date: "Il y a quelques jours",
    service: "Agence Web",
  },
  {
    name: "Achraf Lahrouchi",
    role: "Avis vérifié Google",
    commentFr: "Excellente agence digitale",
    commentEn: "Excellent digital agency",
    stars: 5,
    date: "Il y a quelques jours",
    service: "Agence Digitale",
  },
];

export default function Testimonials() {
  const { language } = useLanguage();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section
      id="avis"
      className="py-16 md:py-24 bg-black text-white relative border-t border-white/5 overflow-hidden scroll-mt-20"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] rounded-full bg-amber-500/[0.025] blur-[140px]" />
      </div>

      <div className="container px-4 md:px-6 max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold tracking-widest uppercase text-amber-400">
              <ShieldCheck size={14} />
              <span>Avis Google Vérifiés • 5.0 / 5.0</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              {language === "fr" ? "Ce que disent nos clients" : "What our clients say"}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 font-light text-2xl sm:text-3xl md:text-4xl mt-1">
                {language === "fr" ? "La confiance avant tout." : "Trust above all."}
              </span>
            </h2>
          </div>

          {/* Rating Summary Badge */}
          <div className="p-4 rounded-2xl bg-neutral-900/80 border border-white/10 flex items-center gap-4 shrink-0 shadow-xl">
            <div className="text-3xl font-black text-white">5.0</div>
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {language === "fr" ? "Basé sur les avis Google" : "Based on Google reviews"}
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Grid with Unified Height */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {reviews.map((rev, idx) => {
            const isLong = rev.commentFr.length > 110;
            const isExpanded = expandedIndex === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-3xl bg-neutral-950 border border-white/10 flex flex-col justify-between hover:border-amber-500/30 transition-all duration-300 hover:-translate-y-1 group h-full relative"
              >
                <div className="space-y-4">
                  {/* Header card with Stars and quote */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(rev.stars)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <MessageSquareQuote size={18} className="text-white/20 group-hover:text-amber-400/50 transition-colors" />
                  </div>

                  {/* Comment with toggle for long reviews */}
                  <div className="relative">
                    <p className={`text-gray-300 text-sm leading-relaxed font-light transition-all ${
                      isLong && !isExpanded ? "line-clamp-4" : ""
                    }`}>
                      "{language === "fr" ? rev.commentFr : rev.commentEn}"
                    </p>

                    {isLong && (
                      <button
                        onClick={() => toggleExpand(idx)}
                        className="mt-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors inline-block focus:outline-none"
                      >
                        {isExpanded 
                          ? (language === "fr" ? "Voir moins ▲" : "Show less ▲")
                          : (language === "fr" ? "Voir plus ▼" : "Show more ▼")}
                      </button>
                    )}
                  </div>
                </div>

                {/* Author Info */}
                <div className="pt-4 mt-6 border-t border-white/5 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-sm">{rev.name}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-amber-300 border border-white/10 font-medium">
                      {rev.service}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{rev.role}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA to leave or view Google Reviews */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <span className="text-xs sm:text-sm text-gray-400">
            {language === "fr" 
              ? "Vous avez collaboré avec nous ? Partagez votre expérience :" 
              : "Have you worked with us? Share your experience:"}
          </span>
          <a
            href="https://g.page/r/CS3vt8XpRcBVEAI/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <span>{language === "fr" ? "Voir notre fiche & Laisser un avis Google" : "View our profile & Leave a Google review"}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

      </div>
    </section>
  );
}
