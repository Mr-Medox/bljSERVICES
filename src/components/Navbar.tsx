"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Globe, Sparkles, ArrowRight } from "lucide-react";
import MeetingModal from "./MeetingModal";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Pricing", href: "#pricing" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(true);

  const navLinks = [
    { name: t('nav.services'), href: "#services" },
    { name: t('nav.portfolio'), href: "#portfolio" },
    { name: t('nav.pricing'), href: "#pricing" },
    { name: t('nav.about'), href: "#about" },
    { name: t('nav.contact'), href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] flex flex-col">
      {/* Top Professional Promo Banner */}
      <AnimatePresence>
        {isBannerVisible && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0, transition: { duration: 0.4, ease: "easeInOut" } }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-neutral-950 border-b border-white/5 relative z-[101] overflow-hidden"
          >
            <motion.div 
              initial={{ y: -20, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -10, opacity: 0, filter: "blur(2px)", transition: { duration: 0.2, ease: "easeInOut" } }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="container mx-auto px-4 py-2.5 flex items-center justify-center relative"
            >
              <div className="flex items-center gap-3 text-center">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse hidden md:block" />
                <span className="text-gray-400 text-[10px] md:text-[11px] font-medium tracking-[0.15em] uppercase flex items-center flex-wrap justify-center">
                  <span 
                    className="glitch-pro inline-block"
                    data-text={language === 'fr' 
                      ? "Offre Limitée : Jusqu'à -40% sur nos Packs Normal avant le " 
                      : "Limited Offer : Up to -40% on our Normal Packs before "
                    }
                  >
                    {language === 'fr' 
                      ? "Offre Limitée : Jusqu'à -40% sur nos Packs Normal avant le " 
                      : "Limited Offer : Up to -40% on our Normal Packs before "
                    }
                  </span>
                  <strong className="text-white font-bold ml-1">15/04/2026</strong>
                </span>
                <Link 
                  href="#pricing"
                  onClick={() => setIsBannerVisible(false)}
                  className="hidden md:flex items-center gap-1.5 ml-2 text-amber-500 hover:text-amber-400 text-[10px] font-bold tracking-[0.15em] uppercase transition-all group"
                >
                  {language === 'fr' ? "En savoir plus" : "Learn more"}
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <button 
                onClick={() => setIsBannerVisible(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors p-1"
                aria-label="Close banner"
              >
                <X size={14} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav
        className={`w-full transition-all duration-500 ${
          isScrolled 
            ? "bg-black/95 backdrop-blur-xl border-b border-white/5 py-3 shadow-2xl" 
            : "bg-transparent py-4"
        }`}
      >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link href="/" className="relative z-50">
          <Image src="/logo.png" alt="BLJ Services Logo" width={350} height={80} className="object-contain h-14 md:h-20 w-auto pl-2" priority />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <ul className="flex items-center gap-8 mr-20 lg:mr-40">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-gray-400 hover:text-white transition-colors tracking-wide"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-6 pl-6 border-l border-white/10">
            {/* Elegant Language Switcher */}
            <div className="relative group/lang">
              <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-all duration-300 uppercase">
                <Globe size={18} className="transition-transform duration-500 group-hover/lang:rotate-[360deg]" />
                <span className="text-sm font-semibold tracking-wide">{language}</span>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-6 opacity-0 invisible group-hover/lang:opacity-100 group-hover/lang:visible transition-all duration-300 translate-y-2 group-hover/lang:translate-y-0">
                <div className="p-2 w-36 bg-neutral-900/90 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl flex flex-col gap-1 relative before:absolute before:-top-2 before:left-1/2 before:-translate-x-1/2 before:border-8 before:border-transparent before:border-b-white/10">
                  <button 
                    onClick={() => setLanguage('fr')}
                    className={`flex items-center justify-between px-3 py-2 text-sm font-medium rounded-xl transition-colors ${language === 'fr' ? 'text-white bg-white/10 cursor-default' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                  >
                    <span>Français</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-black tracking-wider ${language === 'fr' ? 'bg-white text-black' : 'bg-white/10 text-gray-300'}`}>FR</span>
                  </button>
                  <button 
                    onClick={() => setLanguage('en')}
                    className={`flex items-center justify-between px-3 py-2 text-sm font-medium rounded-xl transition-colors ${language === 'en' ? 'text-white bg-white/10 cursor-default' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                  >
                    <span>English</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-black tracking-wider ${language === 'en' ? 'bg-white text-black' : 'bg-white/10 text-gray-300'}`}>EN</span>
                  </button>
                </div>
              </div>
            </div>

            <MeetingModal buttonText={t('nav.talk')} />
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden relative z-50 text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 bg-black z-40 flex flex-col items-center justify-center transition-all duration-500 ease-[0.16,1,0.3,1] ${
            mobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
          }`}
        >
          <ul className="flex flex-col items-center gap-8 mb-12">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-4xl font-black text-white hover:text-gray-400 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-4 p-1.5 bg-white/5 rounded-full border border-white/10">
              <button 
                onClick={() => setLanguage('fr')}
                className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all ${language === 'fr' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
              >
                FR
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all ${language === 'en' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
              >
                EN
              </button>
            </div>
            <MeetingModal buttonText={t('nav.talk')} />
          </div>
        </div>
      </div>
    </nav>
    </header>
  );
}
