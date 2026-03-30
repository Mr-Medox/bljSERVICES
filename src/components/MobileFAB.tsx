"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function MobileFAB() {
  const { language } = useLanguage();
  const [showFAB, setShowFAB] = useState(false);

  const phoneNumber = ""; // Add WhatsApp number
  const message = language === 'fr' 
    ? "Bonjour BLJ Services, je souhaite avoir plus d'informations."
    : "Hello BLJ Services, I would like more information.";

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight; // 100vh
      const scrollPosition = window.scrollY;
      
      // Show FAB after scrolling past 90% of hero section
      setShowFAB(scrollPosition > heroHeight * 0.9);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial position
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.a
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ 
        opacity: showFAB ? 1 : 0,
        y: showFAB ? 0 : 20,
        scale: showFAB ? 1 : 0.8
      }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{ pointerEvents: showFAB ? 'auto' : 'none' }}
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="md:hidden fixed bottom-24 right-4 z-[60] w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center active:scale-95 transition-transform"
      aria-label={language === 'fr' ? "Contactez-nous sur WhatsApp" : "Contact us on WhatsApp"}
    >
      {/* Spinning gradient border */}
      <div 
        className="absolute inset-0 rounded-full animate-[spin_3s_linear_infinite] opacity-40"
        style={{
          background: "conic-gradient(from 0deg, transparent 0deg, transparent 280deg, #ffffff 360deg)"
        }}
      />
      <div className="absolute inset-[2px] rounded-full bg-[#25D366] z-0" />
      
      <MessageCircle size={24} strokeWidth={2.5} className="relative z-10" />
    </motion.a>
  );
}
