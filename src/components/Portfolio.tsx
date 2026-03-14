"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Parapharmacie Digital",
    category: "E-Commerce / Santé",
    image: "/portfolio_parapharmacie.png",
  },
  {
    title: "Supermarché Express",
    category: "Application de Livraison",
    image: "/portfolio_supermarche.png",
  },
  {
    title: "Centre Anti-Poux Premium",
    category: "Site Vitrine Médical",
    image: "/portfolio_antipoux.png",
  },
  {
    title: "Couture & Vogue",
    category: "Boutique Vêtements de Luxe",
    image: "/portfolio_boutique.png",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-black text-white relative scroll-mt-20">
      <div className="container px-6 max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-end gap-8"
        >
          <div className="space-y-4 max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-gray-300 font-medium text-xs tracking-widest uppercase mb-4">
              Notre Portefeuille
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Nos Récentes <br className="hidden md:block"/>Réalisations.
            </h2>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group cursor-pointer relative"
            >
              <div className="relative h-[350px] sm:h-[450px] w-full overflow-hidden rounded-[2rem] bg-neutral-900 border border-white/10 group-hover:border-white/30 transition-all">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100 grayscale hover:grayscale-0"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black flex justify-end via-black/40 to-transparent opacity-90 transition-opacity" />
                
                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                  <div className="flex justify-between items-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div>
                      <span className="text-sm font-medium text-gray-300 mb-3 block tracking-widest uppercase">{project.category}</span>
                      <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{project.title}</h3>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-xl">
                      <ArrowUpRight size={24} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
