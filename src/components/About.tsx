"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-32 sm:py-48 bg-black text-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.05] select-none mix-blend-overlay overflow-hidden">
        <h2 className="text-[10rem] md:text-[16rem] lg:text-[22rem] font-black leading-[0.8] tracking-tighter whitespace-nowrap">
          VISION
        </h2>
      </div>

      <div className="container px-6 max-w-7xl mx-auto space-y-16 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center justify-between">
          
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[45%] space-y-8"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-gray-300 font-medium text-xs tracking-widest uppercase mb-4">
              Our Mission
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Redefining <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600">
                Digital Standards.
              </span>
            </h2>
            <div className="space-y-6 text-gray-400 text-lg md:text-xl leading-relaxed font-light">
              <p>
                Founded on the belief that digital experiences should be as impactful as they are beautiful, BLJ Services emerged to redefine the standard of creative agencies.
              </p>
              <p className="border-l-2 border-white/20 pl-6 italic">
                "We don't build websites, we build digital headquarters that convert attention into revenue."
              </p>
              <p>
                Whether it's crafting a seamless e-commerce platform, launching a viral TikTok campaign, or rebranding a corporate giant, we bring precision to every pixel.
              </p>
            </div>
            
            <div className="pt-8 border-t border-white/10 flex gap-12 mt-12">
              <div className="flex flex-col gap-2">
                <span className="text-5xl md:text-6xl font-black text-white">50+</span>
                <span className="text-sm font-medium text-gray-400 tracking-widest uppercase">Projects</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-5xl md:text-6xl font-black text-white">99%</span>
                <span className="text-sm font-medium text-gray-400 tracking-widest uppercase">Satisfaction</span>
              </div>
            </div>
          </motion.div>

          {/* Right Imagery (Overlapping Layout) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[50%] relative h-[600px] flex items-center justify-center pointer-events-none"
          >
            <div className="absolute inset-0 bg-white/5 rounded-[40px] blur-3xl mix-blend-screen -z-10" />

            <div className="relative w-full h-[500px] rounded-[40px] overflow-hidden shadow-2xl border border-white/10 group pointer-events-auto">
              {/* This replaces portfolio1.png with an abstract design purely via CSS to look modern */}
              <div className="absolute inset-0 bg-neutral-900 overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200" 
                  alt="Satisfied Client" 
                  fill 
                  className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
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
