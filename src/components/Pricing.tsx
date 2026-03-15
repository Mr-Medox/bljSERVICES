"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Minus } from "lucide-react";
import MeetingModal from "./MeetingModal";
import PlanRecommender from "./PlanRecommender";
import { useLanguage } from "@/context/LanguageContext";

export default function Pricing() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");

  const serviceCategories = [
    { id: "all", label: t('services.tabs.all') },
    { id: "web", label: t('services.tabs.web') },
    { id: "marketing", label: t('services.tabs.marketing') },
    { id: "social", label: t('services.tabs.social') },
    { id: "design", label: t('services.tabs.design') },
    { id: "content", label: t('services.tabs.content') },
  ];

  const plans = ["Starter", "Growth", "Premium"];
  const prices: Record<string, string> = {
    Starter: "1 500",
    Growth: "3 500",
    Premium: "6 500",
  };

  const planStyle: Record<string, string> = {
    Starter: "text-blue-400",
    Growth: "text-white",
    Premium: "text-amber-400",
  };

  type RowValue = boolean | string;

  const translatedFeatures = [
    { label: t('language') === 'fr' ? 'Site vitrine' : 'Showcase Website', category: "web", values: { Starter: "5 pages", Growth: "10 pages", Premium: t('language') === 'fr' ? 'Illimité' : 'Unlimited' } },
    { label: t('language') === 'fr' ? 'Site e-commerce' : 'E-commerce Website', category: "web", values: { Starter: false, Growth: false, Premium: true } },
    { label: t('language') === 'fr' ? 'Optimisation mobile' : 'Mobile Optimization', category: "web", values: { Starter: true, Growth: true, Premium: true } },
    { label: t('language') === 'fr' ? 'SEO technique' : 'Technical SEO', category: "web", values: { Starter: true, Growth: true, Premium: true } },
    { label: t('language') === 'fr' ? 'Campagnes Ads (Meta/TikTok)' : 'Ads Campaigns (Meta/TikTok)', category: "marketing", values: { Starter: false, Growth: true, Premium: true } },
    { label: t('language') === 'fr' ? 'Rapports' : 'Reports', category: "marketing", values: { Starter: t('language') === 'fr' ? 'Mensuel' : 'Monthly', Growth: t('language') === 'fr' ? 'Hebdomadaire' : 'Weekly', Premium: t('language') === 'fr' ? 'Temps réel' : 'Real-time' } },
    { label: t('language') === 'fr' ? 'Publications / semaine' : 'Posts / week', category: "social", values: { Starter: "3", Growth: "5", Premium: t('language') === 'fr' ? 'Illimité' : 'Unlimited' } },
    { label: t('language') === 'fr' ? 'Identité visuelle' : 'Visual Identity', category: "design", values: { Starter: false, Growth: false, Premium: true } },
  ];

  const filteredFeatures = translatedFeatures.filter(
    (f) => activeFilter === "all" || f.category === activeFilter
  );


  const renderValue = (val: RowValue, plan: string) => {
    if (val === true) return <Check size={18} className="mx-auto text-white" strokeWidth={2.5} />;
    if (val === false) return <Minus size={18} className="mx-auto text-white/15" strokeWidth={2} />;
    return <span className={`text-sm font-semibold ${planStyle[plan]}`}>{val as string}</span>;
  };

  return (
    <section id="pricing" className="py-24 sm:py-32 bg-neutral-950 text-white relative border-t border-white/5 overflow-hidden scroll-mt-20">
      {/* Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] rounded-full bg-white/[0.025] blur-[120px] pointer-events-none" />

      <div className="container px-6 max-w-6xl mx-auto space-y-14 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-gray-300 font-medium text-xs tracking-widest uppercase">
            {t('nav.pricing')}
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              {t('pricing.title')} <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600">{t('pricing.titleAccent')}</span>
            </h2>
            <p className="text-gray-400 text-base max-w-sm leading-relaxed">
              {t('pricing.desc')}
            </p>
          </div>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2">
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${
                activeFilter === cat.id
                  ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)] scale-105"
                  : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <motion.div
          layout
          className="rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
        >
          {/* Plan headers */}
          <div className="grid grid-cols-4 bg-neutral-900 border-b border-white/10">
            <div className="p-6 md:p-8">
              <span className="text-xs uppercase tracking-widest text-gray-600 font-bold">Fonctionnalité</span>
            </div>
            {plans.map((plan) => (
              <div key={plan} className="p-6 md:p-8 text-center border-l border-white/5">
                <p className={`text-lg font-black tracking-tight mb-1 ${planStyle[plan]}`}>{plan}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-2xl md:text-3xl font-black text-white">{prices[plan]}</span>
                  <span className="text-xs text-gray-500 mb-1">{t('pricing.currency')}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Feature rows */}
          <AnimatePresence mode="popLayout">
            {filteredFeatures.map((row, idx) => (
              <motion.div
                key={row.label}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                className={`grid grid-cols-4 border-b border-white/5 last:border-0 ${
                  idx % 2 === 0 ? "bg-neutral-900/60" : "bg-neutral-900/30"
                } hover:bg-white/[0.03] transition-colors`}
              >
                <div className="px-6 py-4 md:px-8 flex items-center">
                  <span className="text-sm text-gray-300 font-medium">{row.label}</span>
                </div>
                {plans.map((plan) => (
                  <div key={plan} className="px-4 py-4 border-l border-white/5 flex items-center justify-center text-center">
                    {renderValue((row.values as any)[plan], plan)}
                  </div>
                ))}
              </motion.div>
            ))}
          </AnimatePresence>

        </motion.div>

        {/* Plan Recommender - Bottom */}
        <div className="flex flex-col items-center gap-6 py-4">
          <PlanRecommender />
        </div>

        <p className="text-center text-gray-600 text-sm">
          {t('language') === 'fr' ? 'Prix en Dirhams Marocains (MAD) HT. Offres personnalisées disponibles sur demande.' : 'Prices in Moroccan Dirhams (MAD) excl. tax. Custom offers available on request.'}
        </p>
      </div>
    </section>
  );
}
