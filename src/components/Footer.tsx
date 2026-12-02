"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-black text-white py-8 md:py-16 border-t border-white/5 pb-24 md:pb-16">
      <div className="container px-4 md:px-6 max-w-7xl mx-auto flex flex-col items-center justify-between">
        {/* Logo section - full width on mobile */}
        <div className="w-full mb-6 md:mb-0 md:hidden text-center">
          <Link href="/" className="text-xl font-bold tracking-tighter text-white inline-block">
            BLJ<span className="text-gray-400">SERVICES</span>
          </Link>
          <p className="text-gray-400 text-sm max-w-sm leading-relaxed mx-auto mt-3">
            {t('footer.description')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-12 w-full mb-8 md:mb-12">
          {/* Logo section - desktop only */}
          <div className="hidden md:block space-y-6">
            <Link href="/" className="text-3xl font-bold tracking-tighter text-white inline-block">
              BLJ<span className="text-gray-400">SERVICES</span>
            </Link>
            <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>
          
          {/* Services section */}
          <div className="space-y-3 md:space-y-6">
            <h4 className="text-sm md:text-lg font-bold">{t('footer.services_title')}</h4>
            <ul className="space-y-2 md:space-y-4">
              <li><Link href="/services/creation-site-web-casablanca" className="text-xs md:text-base text-gray-400 hover:text-white transition-colors">Création Site Web Casablanca</Link></li>
              <li><Link href="/services/site-ecommerce-casablanca" className="text-xs md:text-base text-gray-400 hover:text-white transition-colors">Site E-commerce Maroc</Link></li>
              <li><Link href="/services/marketing-digital-casablanca" className="text-xs md:text-base text-gray-400 hover:text-white transition-colors">Marketing Digital & Ads</Link></li>
              <li><Link href="/services/gestion-reseaux-sociaux-casablanca" className="text-xs md:text-base text-gray-400 hover:text-white transition-colors">{t('services.social.title')}</Link></li>
              <li><Link href="/services/design-graphique-casablanca" className="text-xs md:text-base text-gray-400 hover:text-white transition-colors">{t('services.design.title')}</Link></li>
              <li><Link href="/services/creation-contenu-video-casablanca" className="text-xs md:text-base text-gray-400 hover:text-white transition-colors">{t('services.content.title')}</Link></li>
              <li><Link href="#faq" className="text-xs md:text-base text-gray-400 hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/blog" className="text-xs md:text-base text-amber-400/90 hover:text-amber-300 transition-colors font-medium">Blog & Guides</Link></li>
            </ul>
          </div>
          
          {/* Contact section */}
          <div className="space-y-3 md:space-y-6 text-right md:text-left">
            <h4 className="text-sm md:text-lg font-bold">{t('footer.connect_title')}</h4>
            <ul className="space-y-2 md:space-y-4 flex flex-col items-end md:items-start">
              <li><a href="https://www.instagram.com/blj__services/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs md:text-base text-gray-400 hover:text-white transition-colors">Instagram <ArrowUpRight size={12} className="md:w-4 md:h-4" /></a></li>
              <li><a href="https://www.facebook.com/profile.php?id=61578649290043" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs md:text-base text-gray-400 hover:text-white transition-colors">Facebook <ArrowUpRight size={12} className="md:w-4 md:h-4" /></a></li>
              <li><a href="https://www.linkedin.com/in/blj-services-2791893b8" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs md:text-base text-gray-400 hover:text-white transition-colors">LinkedIn <ArrowUpRight size={12} className="md:w-4 md:h-4" /></a></li>
            </ul>
          </div>
        </div>
        
        <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-3 pt-6 md:pt-8 border-t border-white/10 text-gray-400 text-xs md:text-sm">
          <p className="text-center text-white">&copy; {new Date().getFullYear()} BLJ Services. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/mentions-legales" className="hover:text-white transition-colors">
              Mentions légales
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/politique-confidentialite" className="hover:text-white transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
