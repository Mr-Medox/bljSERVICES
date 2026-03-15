"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger, DialogOverlay, DialogClose } from "@/components/ui/dialog";
import { ChevronRight, Compass, CheckCircle2, RefreshCcw, Sparkles, X } from "lucide-react";
import MeetingModal from "./MeetingModal";
import { useLanguage } from "@/context/LanguageContext";

type Question = {
  id: number;
  text: string;
  options: {
    label: string;
    points: { starter: number; growth: number; premium: number };
  }[];
};

const questions: Question[] = [
  {
    id: 1,
    text: "Quel est votre objectif principal actuellement ?",
    options: [
      { label: "Créer une présence digitale de base", points: { starter: 5, growth: 2, premium: 0 } },
      { label: "Accélérer ma croissance et mes ventes", points: { starter: 0, growth: 5, premium: 2 } },
      { label: "Dominer mon marché avec une stratégie premium", points: { starter: 0, growth: 0, premium: 5 } },
    ],
  },
  {
    id: 2,
    text: "Quel type de site web vous intéresse ?",
    options: [
      { label: "Site vitrine simple (présentation)", points: { starter: 5, growth: 2, premium: 0 } },
      { label: "Site web complet avec blog et SEO", points: { starter: 0, growth: 5, premium: 2 } },
      { label: "Boutique E-commerce (Vente en ligne)", points: { starter: 0, growth: 0, premium: 10 } },
    ],
  },
  {
    id: 3,
    text: "Quelle fréquence de publication souhaitez-vous sur les réseaux sociaux ?",
    options: [
      { label: "2 à 3 fois par semaine", points: { starter: 5, growth: 0, premium: 0 } },
      { label: "Quotidienne (5 posts/semaine)", points: { starter: 0, growth: 5, premium: 2 } },
      { label: "Intensive (Story + Reels + Feed illimité)", points: { starter: 0, growth: 0, premium: 5 } },
    ],
  },
  {
    id: 4,
    text: "Avez-vous prévu un budget pour de la publicité payante (Ads) ?",
    options: [
      { label: "Non, je privilégie le naturel", points: { starter: 5, growth: 0, premium: 0 } },
      { label: "Oui, un budget modéré (Meta / TikTok)", points: { starter: 0, growth: 5, premium: 2 } },
      { label: "Oui, un investissement stratégique important", points: { starter: 0, growth: 0, premium: 5 } },
    ],
  },
  {
    id: 5,
    text: "De quel type de contenu avez-vous le plus besoin ?",
    options: [
      { label: "Design graphique de base", points: { starter: 5, growth: 2, premium: 0 } },
      { label: "Montage Reels et vidéos dynamiques", points: { starter: 0, growth: 5, premium: 2 } },
      { label: "Shooting professionnel (Photo/Vidéo)", points: { starter: 0, growth: 0, premium: 10 } },
    ],
  },
];

export default function PlanRecommender() {
  const { t } = useLanguage();
  const [step, setStep] = useState(0); // 0: start, 1-5: questions, 6: results
  const [scores, setScores] = useState({ starter: 0, growth: 0, premium: 0 });

  const plans = {
    starter: {
      name: "Starter",
      price: "1 500",
      description: t('language') === 'fr' ? "Parfait pour lancer votre activité avec professionnalisme." : "Perfect for launching your activity professionally.",
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    growth: {
      name: "Growth",
      price: "3 500",
      description: t('language') === 'fr' ? "Le meilleur rapport qualité-prix pour booster votre visibilité." : "The best value for money to boost your visibility.",
      color: "text-white",
      bg: "bg-white/10",
    },
    premium: {
      name: "Premium",
      price: "6 500",
      description: t('language') === 'fr' ? "L'arsenal complet pour une performance digitale hors pair." : "The complete arsenal for unparalleled digital performance.",
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
  };

  const getTranslatedQuestions = () => {
    return questions.map((q, idx) => ({
      ...q,
      text: t(`recommender.questions.${idx}.text`),
      options: q.options.map((opt, oIdx) => ({
        ...opt,
        label: t(`recommender.questions.${idx}.options.${oIdx}`)
      }))
    }));
  };

  const translatedQuestions = getTranslatedQuestions();


  const handleAnswer = (points: { starter: number; growth: number; premium: number }) => {
    setScores((prev) => ({
      starter: prev.starter + points.starter,
      growth: prev.growth + points.growth,
      premium: prev.premium + points.premium,
    }));
    setStep(step + 1);
  };

  const getRecommendedPlan = () => {
    if (scores.premium >= scores.growth && scores.premium >= scores.starter) return plans.premium;
    if (scores.growth >= scores.starter) return plans.growth;
    return plans.starter;
  };

  const reset = () => {
    setStep(0);
    setScores({ starter: 0, growth: 0, premium: 0 });
  };

  const recommended = getRecommendedPlan();

  return (
    <Dialog onOpenChange={(open) => !open && reset()}>
      <DialogTrigger asChild>
        <motion.div 
          whileHover={{ y: -5 }}
          className="relative group cursor-pointer w-full max-w-2xl mx-auto"
        >
          {/* Animated background glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-white/10 via-white/20 to-white/10 rounded-[2.5rem] blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
          
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 p-8 md:p-10 bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden">
            {/* Subtile background pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-12 translate-x-12" />
            
            <div className="flex flex-col gap-2 text-center md:text-left z-10">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Compass size={16} className="text-amber-400" />
                </div>
                <span className="text-[10px] font-black tracking-[0.3em] text-gray-500 uppercase">{t('pricing.help_desc')}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                {t('pricing.help_title')}
              </h3>
              <p className="text-gray-400 text-sm max-w-md leading-relaxed">
                {t('pricing.help_p')}
              </p>
            </div>

            <div className="z-10">
              <button className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-black font-black text-sm hover:bg-neutral-200 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)] group-hover:shadow-[0_20px_60px_rgba(255,255,255,0.2)] active:scale-95 whitespace-nowrap">
                {t('pricing.help_cta')}
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      </DialogTrigger>

      <DialogOverlay className="bg-black/80 backdrop-blur-xl z-[150]" />

      <DialogContent showCloseButton={false} className="sm:max-w-[500px] p-0 border-0 bg-transparent shadow-none overflow-hidden z-[160] outline-none">
        <div className="bg-neutral-900 border border-white/10 rounded-[2.5rem] overflow-hidden relative shadow-2xl min-h-[450px] flex flex-col">
          {/* Custom Close Button */}
          <DialogClose className="absolute right-6 top-6 z-50 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all focus:outline-none">
            <X size={20} />
          </DialogClose>
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10 p-8 md:p-10 flex flex-col flex-grow">
            
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="start"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col items-center text-center space-y-6 my-auto"
                >
                  <div className="w-16 h-16 rounded-3xl bg-white/10 flex items-center justify-center text-white">
                    <Sparkles size={32} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-white">{t('pricing.help_q')}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed px-4">
                      {t('pricing.help_q_desc')}
                    </p>
                  </div>
                  <button
                    onClick={() => setStep(1)}
                    className="w-full h-14 rounded-2xl bg-white text-black font-black text-sm hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group"
                  >
                    {t('pricing.help_start')}
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              )}

              {step >= 1 && step <= 5 && (
                <motion.div
                  key={`q-${step}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col space-y-8 h-full"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black tracking-widest text-gray-500 uppercase">Question {step}/5</span>
                      <div className="h-1 flex-grow bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-white" 
                          initial={{ width: `${((step - 1) / 5) * 100}%` }}
                          animate={{ width: `${(step / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-white leading-tight min-h-[3rem]">
                      {translatedQuestions[step - 1].text}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-3">
                    {translatedQuestions[step - 1].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleAnswer(opt.points)}
                        className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-left text-sm font-bold text-gray-300 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 6 && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center space-y-6 my-auto"
                >
                  <div className={`w-16 h-16 rounded-3xl ${recommended.bg} flex items-center justify-center ${recommended.color}`}>
                    <CheckCircle2 size={32} />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="text-[10px] font-black tracking-widest text-gray-500 uppercase">{t('recommender.results.recommended')}</span>
                    <h3 className={`text-5xl font-black ${recommended.color} tracking-tight`}>
                      {recommended.name}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed px-4">
                      {recommended.description}
                    </p>
                  </div>

                  <div className="w-full space-y-3">
                    <MeetingModal 
                      buttonText={`${t('recommender.results.choose')} ${recommended.name}`} 
                    />
                    <button
                      onClick={reset}
                      className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-white text-xs font-bold transition-colors"
                    >
                      <RefreshCcw size={14} />
                      {t('recommender.results.restart')}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
