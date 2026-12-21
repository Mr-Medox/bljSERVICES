"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Globe, Sparkles, ArrowRight } from "lucide-react";
import MeetingModal from "./MeetingModal";
import VenomSymbioteEffect from "./VenomSymbioteEffect";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { bannersApi } from "@/lib/api/banners";
import { Banner } from "@/lib/types/admin";
import { format } from "date-fns";
import { fr, enUS } from "date-fns/locale";
import { parseDynamicBannerText } from "@/lib/utils/bannerUtils";

const navLinks = [
  { name: "Services", href: "/#services" },
  { name: "Portfolio", href: "/#portfolio" },
  { name: "Pricing", href: "/#pricing" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(false);
  const [topBanner, setTopBanner] = useState<Banner | null>(null);

  useEffect(() => {
    const fetchTopBanner = async () => {
      try {
        const banners = await bannersApi.getActive({ banner_type: 'top' });
        // Get the first active top banner
        if (banners.length > 0) {
          // Sort by position just in case
          const sorted = [...banners].sort((a, b) => a.position - b.position);
          setTopBanner(sorted[0]);
          
          // Check if previously dismissed
          if (sorted[0].dismissible) {
            const dismissed = localStorage.getItem(`banner-dismissed-${sorted[0].id}`);
            if (!dismissed) {
              setIsBannerVisible(true);
            }
          } else {
            setIsBannerVisible(true);
          }
        }
      } catch (error) {
        console.error('Failed to fetch top banner:', error);
      }
    };
    
    fetchTopBanner();
  }, []);

  const navLinks = [
    { name: t('nav.services'), href: "/#services" },
    { name: t('nav.portfolio'), href: "/#portfolio" },
    { name: t('nav.pricing'), href: "/#pricing" },
    { name: t('nav.blog') || "Blog", href: "/blog", isDirectLink: true },
    { name: t('nav.about'), href: "/#about" },
    { name: t('nav.faq') || "FAQ", href: "/#faq" },
    { name: t('nav.contact'), href: "/#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamically scroll to a section accounting for the real header height
  const scrollToSection = (sectionId: string) => {
    if (pathname !== '/') {
      router.push(`/#${sectionId}`);
      setMobileMenuOpen(false);
      return;
    }
    const element = document.getElementById(sectionId);
    if (!element) return;
    const headerEl = document.querySelector('header');
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 100;
    const elementTop = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: elementTop - headerHeight, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (pathname !== '/') {
      router.push('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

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
              className="container mx-auto px-4 py-2 md:py-2.5 flex items-center justify-center relative"
            >
              <div className="flex items-center gap-2 md:gap-3 text-center">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse hidden md:block" />
                <span className="text-gray-400 text-[9px] md:text-[11px] font-medium tracking-[0.12em] md:tracking-[0.15em] uppercase flex items-center flex-wrap justify-center">
                  {(() => {
                    if (!topBanner) return null;
                    const rawMessage = language === 'fr' ? topBanner.message_fr : topBanner.message_en;
                    if (!rawMessage) return null;
                    
                    // Parse the discount but KEEP the {date} placeholder to style it differently
                    let messageWithoutDate = rawMessage;
                    if (topBanner.offer && messageWithoutDate.includes('{discount}')) {
                      const discount = topBanner.offer.discountValue ?? (topBanner.offer as any).discount_value ?? 0;
                      messageWithoutDate = messageWithoutDate.replace(/{discount}/g, discount.toString());
                    }
                    
                    // If it contains {date}, split it to bold the date
                    if (messageWithoutDate.includes('{date}')) {
                      const parts = messageWithoutDate.split('{date}');
                      const locale = language === 'fr' ? fr : enUS;
                      const offerEndDate = topBanner.offer?.validUntil ?? (topBanner.offer as any)?.end_date;
                      let formattedDate = offerEndDate 
                        ? format(new Date(offerEndDate), 'dd/MM/yyyy', { locale }) 
                        : "15/04/2026";
                      
                      return (
                        <>
                          <span className="glitch-pro inline-block" data-text={parts[0]}>{parts[0]}</span>
                          <strong className="text-white font-bold ml-1 mr-1">{formattedDate}</strong>
                          {parts[1] && <span className="glitch-pro inline-block" data-text={parts[1]}>{parts[1]}</span>}
                        </>
                      );
                    }
                    
                    // Fallback: just parse everything normally
                    const fullParsed = parseDynamicBannerText(rawMessage, topBanner, language);
                    return <span className="glitch-pro inline-block" data-text={fullParsed}>{fullParsed}</span>;
                  })()}
                </span>
                
                {topBanner?.link_url && (
                  <Link 
                    href={topBanner.link_url}
                    onClick={() => setIsBannerVisible(false)}
                    className="hidden md:flex items-center gap-1.5 ml-2 text-amber-500 hover:text-amber-400 text-[10px] font-bold tracking-[0.15em] uppercase transition-all group"
                  >
                    {language === 'fr' ? (topBanner.link_text_fr || "En savoir plus") : (topBanner.link_text_en || "Learn more")}
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
              </div>

              {topBanner?.dismissible && (
                <button 
                  onClick={() => {
                    setIsBannerVisible(false);
                    localStorage.setItem(`banner-dismissed-${topBanner.id}`, 'true');
                  }}
                  className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors p-1"
                  aria-label="Close banner"
                >
                  <X size={12} className="md:w-[14px] md:h-[14px]" />
                </button>
              )}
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
      <div className="container mx-auto px-4 md:px-6 max-w-7xl flex items-center justify-between">
        <Link href="/" onClick={handleLogoClick} className="relative z-50 cursor-pointer">
          <Image src="/logo.png" alt="BLJ Services Logo" width={350} height={80} className="object-contain h-[58px] md:h-14 lg:h-20 w-auto pl-1 md:pl-2" priority />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <ul className="flex items-center gap-8 mr-20 lg:mr-40">
            {navLinks.map((link) => (
              <li key={link.name}>
                {link.isDirectLink ? (
                  <Link
                    href={link.href}
                    className="text-[15px] font-semibold text-gray-300 hover:text-white transition-colors tracking-wide"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <button
                    onClick={() => scrollToSection(link.href.replace('/#', ''))}
                    className="text-[15px] font-semibold text-gray-300 hover:text-white transition-colors tracking-wide bg-transparent border-none cursor-pointer"
                  >
                    {link.name}
                  </button>
                )}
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

            <VenomSymbioteEffect>
              <MeetingModal
                buttonText={t('nav.talk')}
                className="relative overflow-hidden group inline-flex items-center justify-center whitespace-nowrap text-sm bg-black text-white hover:text-black border border-white/60 hover:border-white h-10 md:h-11 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.9)] font-bold px-7 transition-all hover:scale-105 active:scale-95 duration-300"
              />
            </VenomSymbioteEffect>
          </div>
        </div>

        {/* Mobile - Hamburger */}
        <div className="md:hidden flex items-center gap-3 relative z-50">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 border border-white/10 text-white active:bg-white/10 transition-all"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden fixed inset-0 bg-black/95 backdrop-blur-xl z-[95]"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Dropdown Menu Panel */}
            <motion.div
              initial={{ y: "-100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden fixed left-0 right-0 top-[72px] z-[96] max-h-[80vh] overflow-y-auto"
            >
              <div className="container mx-auto px-4">
                <div className="bg-neutral-950 border border-white/10 rounded-b-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden relative">
                  
                  {/* Close Button - Modern Luxury Style */}
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 active:scale-95 transition-all duration-200 backdrop-blur-sm"
                    aria-label="Close menu"
                  >
                    <X size={18} strokeWidth={2.5} />
                  </motion.button>

                  <div className="pt-14 px-6 pb-5 space-y-4">
                    {/* Main Navigation Links */}
                    <nav className="space-y-1">
                      {navLinks.map((link, idx) => (
                        <motion.div
                          key={link.name}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.05 }}
                        >
                          {link.isDirectLink ? (
                            <Link
                              href={link.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center justify-between w-full px-5 py-3.5 rounded-2xl text-white active:bg-white/10 transition-all group"
                            >
                              <span className="text-lg font-bold tracking-tight">{link.name}</span>
                              <ArrowRight 
                                size={20} 
                                className="text-gray-500 group-active:text-white group-active:translate-x-1 transition-all" 
                              />
                            </Link>
                          ) : (
                            <button
                              onClick={() => scrollToSection(link.href.replace('/#', ''))}
                              className="flex items-center justify-between w-full px-5 py-3.5 rounded-2xl text-white active:bg-white/10 transition-all group bg-transparent border-none cursor-pointer"
                            >
                              <span className="text-lg font-bold tracking-tight">{link.name}</span>
                              <ArrowRight 
                                size={20} 
                                className="text-gray-500 group-active:text-white group-active:translate-x-1 transition-all" 
                              />
                            </button>
                          )}
                        </motion.div>
                      ))}
                    </nav>

                    {/* Bottom Section */}
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      className="space-y-2.5 pt-3 border-t border-white/10"
                    >
                      {/* Language Switcher - Unified Design */}
                      <div className="w-full h-12 bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden flex items-center p-1">
                        <button
                          onClick={() => setLanguage('fr')}
                          className={`flex-1 h-full rounded-xl text-sm font-bold transition-all duration-300 ${
                            language === 'fr'
                              ? 'bg-white/10 text-white shadow-lg'
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          Français
                        </button>
                        <div className="w-px h-6 bg-white/10" />
                        <button
                          onClick={() => setLanguage('en')}
                          className={`flex-1 h-full rounded-xl text-sm font-bold transition-all duration-300 ${
                            language === 'en'
                              ? 'bg-white/10 text-white shadow-lg'
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          English
                        </button>
                      </div>

                      {/* CTA Button - Unified Design */}
                      <MeetingModal 
                        buttonText={t('nav.talk')} 
                        className="w-full h-12 relative overflow-hidden group inline-flex items-center justify-center whitespace-nowrap text-sm bg-white text-black rounded-2xl shadow-xl font-black transition-all hover:scale-[1.02] active:scale-[0.98] duration-300"
                        fullWidth 
                      />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
