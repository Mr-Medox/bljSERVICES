"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger, DialogOverlay, DialogClose, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { ChevronRight, Compass, CheckCircle2, RefreshCcw, Sparkles, X } from "lucide-react";
import MeetingModal from "./MeetingModal";
import { useLanguage } from "@/context/LanguageContext";

type Question = {
  id: number;
  text: string;
  options: {
    label: string;
    points: { normal: number; plus: number };
  }[];
};

export default function PlanRecommender() {
  const { t, language } = useLanguage();
  const lang = language;
  const [step, setStep] = useState(0); // 0: start, 1-5: questions, 6: results
  const [scores, setScores] = useState({ normal: 0, plus: 0 });

  const questions: Question[] = [
    {
      id: 1,
      text: lang === 'fr' ? "Quel est votre objectif principal actuellement ?" : "What is your main goal right now?",
      options: [
        { label: lang === 'fr' ? "Lancer une présence digitale propre et efficace" : "Launch a clean and effective digital presence", points: { normal: 5, plus: 0 } },
        { label: lang === 'fr' ? "Maximiser ma croissance avec des stratégies avancées" : "Maximize my growth with advanced strategies", points: { normal: 0, plus: 5 } },
      ],
    },
    {
      id: 2,
      text: lang === 'fr' ? "Quel type d'investissement envisagez-vous ?" : "What kind of investment are you considering?",
      options: [
        { label: lang === 'fr' ? "Une prestation de base à coût maîtrisé" : "A basic service with controlled costs", points: { normal: 5, plus: 0 } },
        { label: lang === 'fr' ? "Investir pour des résultats et du sur-mesure" : "Invest for results and custom work", points: { normal: 0, plus: 5 } },
      ],
    },
    {
      id: 3,
      text: lang === 'fr' ? "Avez-vous besoin de fonctionnalités très spécifiques ?" : "Do you need very specific features?",
      options: [
        { label: lang === 'fr' ? "Non, les standards me suffisent amplement" : "No, standard solutions are enough for me", points: { normal: 5, plus: 0 } },
        { label: lang === 'fr' ? "Oui, mon activité requiert du sur-mesure" : "Yes, my business requires custom features", points: { normal: 0, plus: 5 } },
      ],
    },
    {
      id: 4,
      text: lang === 'fr' ? "À quelle vitesse souhaitez-vous évoluer ?" : "How fast do you want to grow?",
      options: [
        { label: lang === 'fr' ? "Évolution progressive, je teste le marché" : "Progressive evolution, I'm testing the market", points: { normal: 5, plus: 0 } },
        { label: lang === 'fr' ? "Développement agressif et résultats rapides" : "Aggressive development and fast results", points: { normal: 0, plus: 5 } },
      ],
    },
    {
      id: 5,
      text: lang === 'fr' ? "Quelle est l'envergure de votre projet actuel ?" : "What is the scope of your current project?",
      options: [
        { label: lang === 'fr' ? "Projet de petite ou moyenne envergure" : "Small to medium scale project", points: { normal: 5, plus: 0 } },
        { label: lang === 'fr' ? "Projet ambitieux avec de forts enjeux" : "Ambitious project with high stakes", points: { normal: 0, plus: 5 } },
      ],
    },
  ];

  const plans = {
    normal: {
      name: "Pack Normal",
      description: lang === 'fr' ? "Parfait pour lancer votre activité avec professionnalisme à un coût maîtrisé." : "Perfect for launching your activity professionally at a controlled cost.",
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    plus: {
      name: "Pack Plus",
      description: lang === 'fr' ? "Le meilleur choix pour accélérer votre croissance et vous démarquer." : "The best choice to accelerate your growth and stand out.",
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
  };

  const handleAnswer = (points: { normal: number; plus: number }) => {
    setScores((prev) => ({
      normal: prev.normal + points.normal,
      plus: prev.plus + points.plus,
    }));
    setStep(step + 1);
  };

  const getRecommendedPlan = () => {
    if (scores.plus > scores.normal) return plans.plus;
    return plans.normal;
  };

  const reset = () => {
    setStep(0);
    setScores({ normal: 0, plus: 0 });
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
        <VisuallyHidden>
          <DialogTitle>{t('pricing.help_title')}</DialogTitle>
        </VisuallyHidden>
        <div className="bg-neutral-900 border border-white/10 rounded-[2.5rem] overflow-hidden relative shadow-2xl min-h-[450px] flex flex-col">
          {/* Custom Close Button */}
          <DialogClose className="absolute right-6 top-6 z-50 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all focus:outline-none">
            <X size={20} />
          </DialogClose>
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10 p-8 md:p-10 pt-16 md:pt-10 flex flex-col flex-grow">
            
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
                      {questions[step - 1].text}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-3">
                    {questions[step - 1].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleAnswer(opt.points)}
                        className="w-full p-6 h-auto min-h-[72px] rounded-2xl bg-white/5 border border-white/10 text-left text-sm font-bold text-gray-300 hover:bg-white hover:text-black hover:border-white transition-all duration-300 flex items-center justify-between group/opt"
                      >
                        <span className="flex-1 pr-4">{opt.label}</span>
                        <ChevronRight size={16} className="opacity-0 group-hover/opt:opacity-100 group-hover/opt:translate-x-1 transition-all" />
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
                    <span className="text-[10px] font-black tracking-widest text-gray-500 uppercase">{t('pricing.recommender.results.recommended')}</span>
                    <h3 className={`text-5xl font-black ${recommended.color} tracking-tight`}>
                      {recommended.name}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed px-4">
                      {recommended.description}
                    </p>
                  </div>

                  <div className="w-full space-y-3">
                    <button
                      onClick={reset}
                      className="w-full h-12 flex items-center justify-center gap-2 text-gray-500 hover:text-white text-xs font-bold transition-all hover:bg-white/5 rounded-xl"
                    >
                      <RefreshCcw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
                      {t('pricing.recommender.results.restart')}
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
