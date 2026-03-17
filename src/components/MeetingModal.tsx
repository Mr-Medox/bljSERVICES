"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogOverlay,
  DialogClose
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function MeetingModal({ buttonText = "Parlons-en", variant = "default" }: { buttonText?: string, variant?: "default" | "outline" | "secondary" | "ghost" | "link" }) {
  const { t } = useLanguage();
  const [meetingType, setMeetingType] = useState<"google_meet" | "physical">("google_meet");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [servicesOpen, setServicesOpen] = useState(false);

  const serviceOptions = [
    t('services.web.title'),
    t('services.marketing.title'),
    t('services.social.title'),
    t('services.design.title'),
    t('services.content.title'),
  ];

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  return (
    <Dialog>
      <DialogTrigger className="relative overflow-hidden group inline-flex items-center justify-center whitespace-nowrap text-sm bg-white text-black hover:bg-gray-200 h-11 rounded-full shadow-xl font-bold px-8 transition-all hover:scale-105 active:scale-95 duration-300">
        <span className="relative z-10 flex items-center justify-center">
          {/* Default Text (disappears up on hover) */}
          <span className="absolute transition-all duration-300 group-hover:-translate-y-4 group-hover:opacity-0">
            {buttonText}
          </span>
          {/* Hover Text (appears from bottom on hover) */}
          <span className="opacity-0 translate-y-4 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {t('language') === 'fr' ? 'Collaborons' : "Let's Collaborate"}
          </span>
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </DialogTrigger>
      
      <DialogOverlay className="bg-black/60 backdrop-blur-[25px] z-[120]" />

      <DialogContent showCloseButton={false} className="sm:max-w-[900px] p-0 border-0 bg-transparent shadow-none overflow-hidden flex z-[130] max-h-[90vh] outline-none">
        
        {/* Creative Layout inside Modal - Reduced height and bigger logo */}
        <div className="flex flex-col md:flex-row w-full bg-neutral-950 border border-white/10 rounded-[2.5rem] overflow-hidden relative shadow-[0_0_120px_rgba(255,255,255,0.08)] max-h-[90vh]">
          {/* Custom Close Button */}
          <DialogClose className="absolute right-6 top-6 z-[140] w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all focus:outline-none">
            <X size={20} />
          </DialogClose>
          
          {/* Abstract Side Panel - Doubled Logo size */}
          <div className="hidden md:flex flex-col justify-between w-[40%] bg-neutral-900 border-r border-white/5 p-8 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 blur-[100px] rounded-full mix-blend-screen" />
             <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-gray-600/10 blur-[120px] rounded-full mix-blend-screen" />
             
             <div className="relative z-10 flex flex-col items-center justify-center flex-grow space-y-10">
               {/* Doubled Logo Size */}
               <div className="w-full flex justify-center">
                 <Image src="/logo.png" alt="BLJ Services" width={500} height={150} className="object-contain h-32 w-auto" priority />
               </div>
               
               <div className="text-center space-y-3">
                 <h2 className="text-2xl font-black text-white tracking-tight leading-tight">{t('language') === 'fr' ? 'Parlons de votre avenir.' : 'Let\'s talk about your future.'}</h2>
                 <p className="text-gray-400 text-xs leading-relaxed max-w-[240px] mx-auto uppercase tracking-widest opacity-60">
                   Creative Digital Agency
                 </p>
               </div>
             </div>

             <div className="relative z-10 pt-6 border-t border-white/10 mt-6">
               <div className="flex flex-col gap-2">
                 <span className="block text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold">CONTACT</span>
                 <a href="mailto:bljservices1@gmail.com" className="text-white hover:text-gray-300 transition-colors text-xs font-medium">bljservices1@gmail.com</a>
               </div>
             </div>
          </div>

          {/* Form Side - Scrollable */}
          <div className="w-full md:w-[60%] p-8 md:p-12 relative bg-black/40 backdrop-blur-3xl overflow-y-auto">
            <DialogHeader className="mb-8 text-left">
              <DialogTitle className="text-3xl font-black tracking-tight text-white mb-2">{t('language') === 'fr' ? 'Réserve ta session' : 'Book your session'}</DialogTitle>
              <DialogDescription className="text-gray-400 text-sm leading-relaxed">
                {t('language') === 'fr' ? 'Remplis les détails ci-dessous. Notre équipe te recontactera sous 24h.' : 'Fill in the details below. Our team will get back to you within 24 hours.'}
              </DialogDescription>
            </DialogHeader>

            <form className="space-y-4 relative z-10" onSubmit={(e) => { 
              e.preventDefault(); 
              if (selectedServices.length === 0) {
                alert(t('language') === 'fr' ? "Veuillez sélectionner au moins un service." : "Please select at least one service.");
                return;
              }
              alert(t('language') === 'fr' ? "Demande envoyée !" : "Request sent!"); 
            }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">{t('language') === 'fr' ? 'Nom Complet' : 'Full Name'}</label>
                  <Input id="name" required className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl h-11 px-4" placeholder="John Doe" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Email</label>
                  <Input id="email" type="email" required pattern="^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$" title={t('language') === 'fr' ? 'Veuillez entrer une adresse e-mail valide (ex: nom@domaine.com)' : 'Please enter a valid email address'} className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl h-11 px-4" placeholder="john@company.com" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">{t('language') === 'fr' ? 'Téléphone' : 'Phone'}</label>
                  <Input id="phone" type="tel" required pattern="^\+?[0-9\s\-()]{8,15}$" title={t('language') === 'fr' ? 'Veuillez entrer un numéro de téléphone valide (ex: +2126... ou 06...)' : 'Please enter a valid phone number'} className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl h-11 px-4" placeholder="+212 6..." />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">{t('language') === 'fr' ? 'Ville' : 'City'}</label>
                  <Input id="city" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl h-11 px-4" placeholder="Casablanca" />
                </div>
              </div>

              {/* Multi-select Services Dropdown */}
              <div className="space-y-1.5 relative">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">{t('language') === 'fr' ? 'Services souhaités' : 'Desired services'}</label>
                <button
                  type="button"
                  onClick={() => setServicesOpen((o) => !o)}
                  className="w-full flex items-center justify-between bg-white/5 border border-white/10 text-white rounded-xl h-11 px-4 text-sm transition-all hover:border-white/30 focus:outline-none"
                >
                  <span className={selectedServices.length === 0 ? "text-white/20" : "text-white"}>
                    {selectedServices.length === 0
                      ? (t('language') === 'fr' ? "Sélectionner des services..." : "Select services...")
                      : selectedServices.join(" • ")}
                  </span>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>

                {servicesOpen && (
                  <div className="absolute z-50 top-full left-0 right-0 mt-2 bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                    {serviceOptions.map((service) => (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium transition-all ${
                          selectedServices.includes(service)
                            ? "bg-white text-black"
                            : "text-gray-300 hover:bg-white/5"
                        }`}
                      >
                        <span>{service}</span>
                        {selectedServices.includes(service) && (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="space-y-3 pt-1">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Format</label>
                <div className="flex flex-wrap gap-3">
                  <button 
                    type="button"
                    onClick={() => setMeetingType("google_meet")}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-all ${meetingType === "google_meet" ? "bg-white text-black border-white shadow-lg" : "bg-transparent text-gray-400 border-white/10 hover:border-white/30"}`}
                  >
                    Google Meet
                  </button>
                  <button 
                    type="button"
                    onClick={() => setMeetingType("physical")}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-all ${meetingType === "physical" ? "bg-white text-black border-white shadow-lg" : "bg-transparent text-gray-400 border-white/10 hover:border-white/30"}`}
                  >
                    {t('language') === 'fr' ? 'Rencontre Physique' : 'Physical Meeting'}
                  </button>
                </div>
              </div>
              
              <div className="space-y-1.5 pt-1">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">{t('language') === 'fr' ? 'Votre Projet' : 'Your Project'}</label>
                <Textarea placeholder={t('language') === 'fr' ? 'Comment pouvons-nous vous aider ?' : 'How can we help you?'} className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-white/30 min-h-[80px] rounded-xl px-4 py-3 resize-none" />
              </div>
              
              <div className="pt-4">
                <button type="submit" className="w-full relative overflow-hidden group bg-white text-black h-12 rounded-xl font-black text-sm transition-transform hover:scale-[1.02] active:scale-[0.98] duration-300 shadow-xl">
                  <span className="relative z-10">{t('language') === 'fr' ? 'Envoyer ma demande' : 'Send my request'} &rarr;</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
