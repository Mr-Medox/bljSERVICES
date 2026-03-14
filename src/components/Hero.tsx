"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import MeetingModal from "./MeetingModal";
import { ArrowUpRight, ShieldCheck, Briefcase, Zap, Search } from "lucide-react";

export default function Hero() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center pt-32 pb-20 overflow-hidden bg-black selection:bg-white/20">
      {/* Dynamic Background Noise / Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_#222_0%,_transparent_50%)]" />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/5 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] mix-blend-screen mix-blend-screen" />
      </div>

      <div className="container relative z-10 px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[55%] space-y-8"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-[5.5rem] leading-[1.1] font-black tracking-tighter text-white">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 pb-2">
                Elevate
              </span>
              <span>Your Business,</span>
              <br />
              <span className="block italic font-light text-gray-400 mt-2">Beyond Limits.</span>
            </h1>

            <p className="text-gray-400 max-w-xl font-light leading-relaxed border-l-[3px] border-white/20 pl-6 text-xl">
              Nous nous spécialisons dans le développement web, le marketing digital, le branding, la création de contenu et la croissance digitale de votre entreprise. 
              Nous construisons l&apos;infrastructure digitale exacte dont votre entreprise a besoin pour passer un cap.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-6"
            >
              <a
                href="#services"
                className="inline-flex items-center justify-center w-full sm:w-auto rounded-full h-12 px-10 text-sm font-bold bg-white text-black hover:bg-gray-200 transition-all hover:scale-105"
              >
                Explorer Services
              </a>
              <div className="w-full sm:w-auto scale-110 sm:scale-100 sm:ml-4">
                <MeetingModal buttonText="Let's Talk" variant="outline" />
              </div>
            </motion.div>
          </motion.div>

          {/* Interactive Hero Visual (Creative Hover Card with Framer Motion) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[40%] relative flex justify-center items-center h-[500px]"
          >
            <div 
              className="relative w-full max-w-md aspect-[4/5] cursor-pointer group"
              style={{ perspective: 1200 }}
              onMouseEnter={() => setIsFlipped(true)}
              onMouseLeave={() => setIsFlipped(false)}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <motion.div 
                className="w-full h-full relative"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Front Side */}
                <div 
                  className="absolute inset-0 bg-neutral-900/80 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-10 flex flex-col justify-between overflow-hidden shadow-2xl"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
                  
                  <div className="relative z-10 flex justify-between items-start">
                    <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center bg-black/50">
                      <div className="w-4 h-4 rounded-full bg-white animate-pulse" />
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold group-hover:text-white transition-colors">Hover to Reveal</span>
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-4xl lg:text-5xl font-black text-white leading-[1.1] mb-2 tracking-tighter">Our Core <br/>Principle</h3>
                    <div className="w-16 h-1.5 bg-white/60 mt-8 rounded-full" />
                  </div>
                </div>

                {/* Back Side (Enriched with User Content) */}
                <div 
                  className="absolute inset-0 bg-white text-black border border-white/10 rounded-[2.5rem] p-8 lg:p-10 flex flex-col justify-center overflow-hidden shadow-2xl"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  <div className="absolute top-0 right-0 w-80 h-80 bg-gray-200 blur-3xl rounded-full mix-blend-multiply opacity-50 pointer-events-none" />
                  
                  <div className="relative z-10 space-y-10">
                    <div className="flex items-start gap-4">
                      <div className="mt-1 w-12 h-12 rounded-2xl bg-black flex items-center justify-center shrink-0 shadow-xl group-hover:scale-110 transition-transform duration-500">
                        <Zap size={22} className="text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-black uppercase tracking-tight mb-2">Résultats concrets et mesurables</h4>
                        <p className="text-gray-600 text-sm leading-relaxed font-semibold line-clamp-3">
                          &ldquo;Chaque campagne que nous créons génère des résultats réels et facilement mesurables pour votre entreprise.&rdquo;
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="mt-1 w-12 h-12 rounded-2xl bg-black flex items-center justify-center shrink-0 shadow-xl group-hover:scale-110 transition-transform duration-500">
                        <Search size={22} className="text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-black uppercase tracking-tight mb-3 leading-tight">Transparence et communication</h4>
                        <p className="text-gray-600 text-sm leading-relaxed font-semibold">
                          &ldquo;Nous vous tenons informé à chaque étape, pour une collaboration claire et en toute confiance.&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scrolling Text Marquee */}
      <div className="absolute bottom-0 w-full overflow-hidden border-y border-white/5 py-4 bg-black/50 backdrop-blur-sm z-20">
        <motion.div
          animate={{ x: [0, -1035] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap opacity-40 hover:opacity-100 transition-opacity"
        >
          {Array(10).fill("WEB DEVELOPMENT • DIGITAL MARKETING • BRANDING • CONTENT CREATION • ").map((text, i) => (
            <span key={i} className="mx-6 text-sm font-bold tracking-[0.3em] text-transparent custom-stroke bg-clip-text">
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
      `}} />
    </section>
  );
}
