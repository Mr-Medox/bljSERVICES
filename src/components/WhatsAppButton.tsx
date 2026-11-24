"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { trackEvent } from "@/lib/gtag";

export default function WhatsAppButton() {
  const [showButton, setShowButton] = useState(false);
  const phoneNumber = "212663342036"; // Morocco WhatsApp number
  const message = "Bonjour BLJ Services, j'ai vu votre site web et je souhaite avoir un devis / des informations pour mon projet digital à Casablanca.";

  const handleClick = () => {
    trackEvent("click_whatsapp", {
      event_category: "Engagement",
      event_label: "Floating WhatsApp Button",
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight; // 100vh
      const scrollPosition = window.scrollY;
      
      // Show button after scrolling past 50% of hero section on mobile/tablet
      // Always show on desktop (md breakpoint)
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        setShowButton(scrollPosition > heroHeight * 0.5);
      } else {
        setShowButton(true);
      }
    };

    handleScroll(); // Check initial position
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {showButton && (
        <motion.a
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="group fixed bottom-16 sm:bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex h-12 w-12 md:h-14 md:w-14 items-center rounded-full bg-black text-white transition-all duration-500 overflow-hidden hover:w-[150px] hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
          aria-label="Contactez-nous sur WhatsApp"
        >
      {/* Effet Néon Tournant (Spinning Gradient) - Visible en continu */}
      <div 
        className="absolute left-1/2 top-1/2 h-[400%] w-[400%] -translate-x-1/2 -translate-y-1/2 animate-[spin_3s_linear_infinite] opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: "conic-gradient(from 0deg, transparent 0deg, transparent 280deg, #ffffff 360deg)"
        }}
      />

      {/* Fond Noir Interne */}
      <div className="absolute inset-[1.5px] rounded-full bg-black z-0" />

      {/* Contenu text et icône */}
      <div className="relative z-10 flex h-full w-full items-center justify-start pl-[11px] md:pl-[14px]">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6 md:h-7 md:w-7 flex-shrink-0 transition-transform duration-500 group-hover:scale-110"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.031 2.008c-5.46 0-9.89 4.434-9.89 9.892 0 1.745.454 3.447 1.317 4.945L2.1 21.79l5.083-1.332a9.845 9.845 0 004.848 1.264h.004c5.46 0 9.89-4.436 9.89-9.894 0-2.65-1.03-5.138-2.903-7.009-1.874-1.87-4.364-2.901-7.01-2.901h-.001C11.668 1.918 11.234 1.918 12.031 2.008zm.001 16.71c-1.488 0-2.95-.399-4.232-1.157l-.304-.18-3.146.825.84-3.07-.198-.314a8.17 8.17 0 01-1.258-4.385c0-4.524 3.682-8.203 8.211-8.203 2.193 0 4.253.854 5.803 2.404 1.55 1.55 2.404 3.61 2.404 5.803-.001 4.524-3.684 8.207-8.21 8.207l.08-.002zm4.502-6.146c-.247-.123-1.464-.722-1.691-.805-.228-.083-.394-.123-.559.123-.166.246-.641.805-.786.969-.145.164-.291.185-.537.062-.247-.123-1.045-.385-1.99-1.23-.736-.658-1.232-1.472-1.376-1.719-.145-.246-.015-.38.108-.503.111-.111.247-.291.371-.437.123-.146.166-.246.247-.41.082-.165.041-.309-.021-.432-.062-.123-.559-1.348-.767-1.846-.201-.482-.405-.417-.559-.425-.145-.008-.309-.009-.474-.009-.166 0-.437.062-.664.309-.228.246-.869.849-.869 2.07 0 1.221.891 2.402 1.015 2.566.124.164 1.748 2.668 4.238 3.744.593.256 1.055.409 1.415.524.595.19 1.137.163 1.564.099.477-.072 1.464-.599 1.671-1.176.206-.579.206-1.074.145-1.177-.063-.102-.228-.164-.475-.287z" />
        </svg>
        <span className="ml-[10px] whitespace-nowrap text-[15px] font-medium tracking-wide opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Discutons
        </span>
      </div>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
