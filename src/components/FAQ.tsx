"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import MeetingModal from "./MeetingModal";

interface FAQItem {
  qFr: string;
  qEn: string;
  aFr: string;
  aEn: string;
  category: "pricing" | "timeline" | "services" | "general";
}

const faqs: FAQItem[] = [
  {
    category: "pricing",
    qFr: "Combien coûte la création d'un site web à Casablanca chez BLJ Services ?",
    qEn: "How much does website creation cost in Casablanca at BLJ Services?",
    aFr: "Nos tarifs sont 100% transparents : un site vitrine professionnel démarre à partir de 1 799 DH (Pack Normal) et 2 999 DH (Pack Plus). Pour un site e-commerce avec paiement en ligne, les offres commencent à 2 799 DH. Chaque pack inclut le nom de domaine, l'hébergement 12 mois, un certificat SSL et une optimisation SEO locale de base.",
    aEn: "Our pricing is 100% transparent: a professional showcase site starts at 1,799 MAD (Normal Pack) and 2,999 MAD (Plus Pack). For an e-commerce website with online payment, plans start at 2,799 MAD. Each pack includes a domain name, 12 months hosting, SSL certificate, and basic local SEO.",
  },
  {
    category: "timeline",
    qFr: "Quels sont les délais de livraison pour un projet web ou digital ?",
    qEn: "What are the delivery timelines for a web or digital project?",
    aFr: "Une Landing Page est livrée sous 3 à 5 jours ouvrés. Pour un site vitrine complet, comptez généralement entre 1 et 2 semaines. Pour un site e-commerce ou une application sur mesure, les délais varient entre 2 et 4 semaines selon le nombre de produits et les fonctionnalités requises.",
    aEn: "A Landing Page is delivered within 3 to 5 business days. For a full showcase website, expect 1 to 2 weeks. For an e-commerce platform or custom web app, timelines range from 2 to 4 weeks depending on catalog size and features.",
  },
  {
    category: "services",
    qFr: "Prenez-vous en charge le nom de domaine, l'hébergement et la maintenance ?",
    qEn: "Do you handle domain names, hosting, and website maintenance?",
    aFr: "Oui, absolument ! Tous nos packs de création de sites web incluent la réservation de votre nom de domaine (ex: votrenom.ma ou .com), un hébergement haute performance sécurisé pendant 1 an complet, ainsi qu'une prise en main pour vous apprendre à gérer votre site facilement.",
    aEn: "Yes, absolutely! All our web creation packs include domain name registration (.ma, .com), high-performance secure hosting for a full year, and onboarding training to help you manage your site easily.",
  },
  {
    category: "general",
    qFr: "Travaillez-vous uniquement à Casablanca ou partout au Maroc ?",
    qEn: "Do you only work in Casablanca or throughout Morocco?",
    aFr: "BLJ Services est basée à Casablanca, mais nous accompagnons des clients dans toutes les villes du Maroc (Rabat, Marrakech, Tanger, Fès, Agadir...) ainsi qu'à l'international. Nos réunions et suivis de projet se déroulent facilement via Google Meet, WhatsApp et notre plateforme client.",
    aEn: "BLJ Services is based in Casablanca, but we collaborate with clients across all Moroccan cities (Rabat, Marrakech, Tangier, Fes, Agadir...) as well as internationally. Meetings and project updates are conducted seamlessly via Google Meet, WhatsApp, and our client portal.",
  },
  {
    category: "services",
    qFr: "Comment aidez-vous mon entreprise à trouver de nouveaux clients en ligne ?",
    qEn: "How do you help my business attract new clients online?",
    aFr: "Nous combinons 3 leviers complémentaires : (1) Un site web moderne optimisé pour convertir les visiteurs en leads. (2) Du référencement naturel (SEO & GEO) pour apparaître en tête sur Google et les réponses d'IA comme ChatGPT. (3) Des campagnes publicitaires ciblées (Meta Ads, Google Ads, TikTok) conçues pour générer un retour sur investissement rapide.",
    aEn: "We combine 3 complementary levers: (1) A modern website optimized to convert visitors into leads. (2) Search and AI optimization (SEO & GEO) to rank high on Google and AI engines like ChatGPT. (3) Targeted ad campaigns (Meta, Google, TikTok Ads) designed for rapid ROI.",
  },
  {
    category: "pricing",
    qFr: "Quelles sont les modalités de paiement ?",
    qEn: "What are your payment terms?",
    aFr: "Pour démarrer votre projet en toute sérénité, nous fonctionnons généralement avec un acompte au lancement (50%), et le solde à la livraison finale après vos retours et validation. Les règlements peuvent être effectués par virement bancaire ou paiement sécurisé.",
    aEn: "To start your project smoothly, we typically work with a 50% deposit at launch, and the remaining balance upon final delivery and client approval. Payments can be completed via bank transfer or secure payment.",
  },
];

export default function FAQ() {
  const { language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-12 md:py-20 bg-black text-white relative border-t border-white/5 scroll-mt-[72px] overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-white/[0.02] blur-[140px]" />
      </div>

      <div className="container px-4 md:px-6 max-w-5xl mx-auto relative z-10 space-y-8 md:space-y-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-widest uppercase text-gray-300">
            <HelpCircle size={14} className="text-amber-400" />
            <span>FAQ & Réponses</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
            {language === "fr" ? "Questions Fréquentes" : "Frequently Asked Questions"}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-gray-400 to-gray-600 text-2xl sm:text-3xl md:text-4xl font-light mt-1">
              {language === "fr" ? "Tout ce que vous devez savoir" : "Everything you need to know"}
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            {language === "fr"
              ? "Des réponses claires et détaillées sur nos services de création web, marketing et tarifs au Maroc."
              : "Clear, detailed answers regarding our web creation, digital marketing, and pricing in Morocco."}
          </p>
        </motion.div>

        {/* FAQ Accordion List */}
        <div className="space-y-3 md:space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const question = language === "fr" ? faq.qFr : faq.qEn;
            const answer = language === "fr" ? faq.aFr : faq.aEn;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-neutral-900/90 border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                    : "bg-neutral-950/60 border-white/5 hover:border-white/10 hover:bg-neutral-900/40"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-5 px-5 sm:px-7 flex items-center justify-between text-left gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-base sm:text-lg text-white/90 leading-snug">
                    {question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                      isOpen
                        ? "bg-white text-black border-white rotate-180"
                        : "bg-white/5 text-gray-400 border-white/10"
                    }`}
                  >
                    <ChevronDown size={16} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="speakable-answer px-5 sm:px-7 pb-6 pt-1 text-gray-300 text-sm sm:text-base leading-relaxed border-t border-white/5 font-light">
                        {answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Call To Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-neutral-900 via-neutral-900/80 to-neutral-950 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
        >
          <div className="space-y-1">
            <h4 className="text-lg sm:text-xl font-bold flex items-center justify-center sm:justify-start gap-2">
              <Sparkles size={18} className="text-amber-400" />
              {language === "fr" ? "Vous avez un projet spécifique ?" : "Have a specific project in mind?"}
            </h4>
            <p className="text-xs sm:text-sm text-gray-400">
              {language === "fr"
                ? "Discutons de vos besoins lors d'un appel gratuit de 15 minutes."
                : "Let's discuss your requirements during a free 15-minute consultation."}
            </p>
          </div>
          <div className="shrink-0">
            <MeetingModal
              buttonText={language === "fr" ? "Réserver un appel" : "Book a Call"}
              className="relative overflow-hidden group inline-flex items-center justify-center whitespace-nowrap text-sm bg-white text-black hover:bg-gray-100 h-11 md:h-12 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.15)] font-bold px-8 transition-all hover:scale-105 active:scale-95 duration-300"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
