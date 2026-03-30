"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-black text-white py-12 md:py-16 border-t border-white/5 mb-20 md:mb-0">
      <div className="container px-4 md:px-6 max-w-7xl mx-auto flex flex-col items-center justify-between">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 w-full mb-10 md:mb-12">
          <div className="space-y-4 md:space-y-6">
            <Link href="/" className="text-2xl md:text-3xl font-bold tracking-tighter text-white">
              BLJ<span className="text-gray-400">SERVICES</span>
            </Link>
            <p className="text-gray-400 text-xs md:text-sm max-w-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>
          
          <div className="space-y-4 md:space-y-6">
            <h4 className="text-base md:text-lg font-bold">{t('footer.services_title')}</h4>
            <ul className="space-y-3 md:space-y-4">
              <li><Link href="#services" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors">{t('services.web.title')}</Link></li>
              <li><Link href="#services" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors">{t('services.marketing.title')}</Link></li>
              <li><Link href="#services" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors">{t('services.social.title')}</Link></li>
              <li><Link href="#services" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors">{t('services.design.title')}</Link></li>
              <li><Link href="#services" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors">{t('services.content.title')}</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4 md:space-y-6">
            <h4 className="text-base md:text-lg font-bold">{t('footer.connect_title')}</h4>
            <ul className="space-y-3 md:space-y-4">
              <li><a href="https://www.instagram.com/blj__services/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm md:text-base text-gray-400 hover:text-white transition-colors">Instagram <ArrowUpRight size={14} className="md:w-4 md:h-4" /></a></li>
              <li><a href="https://www.facebook.com/profile.php?id=61578649290043" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm md:text-base text-gray-400 hover:text-white transition-colors">Facebook <ArrowUpRight size={14} className="md:w-4 md:h-4" /></a></li>
              <li><a href="https://www.linkedin.com/in/blj-services-2791893b8" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm md:text-base text-gray-400 hover:text-white transition-colors">LinkedIn <ArrowUpRight size={14} className="md:w-4 md:h-4" /></a></li>
            </ul>
          </div>
        </div>
        
        <div className="w-full flex justify-center items-center pt-6 md:pt-8 border-t border-white/10 text-white text-sm md:text-base">
          <p className="text-center">&copy; {new Date().getFullYear()} BLJ Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
