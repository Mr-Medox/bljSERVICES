"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogOverlay
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

export default function MeetingModal({ buttonText = "Let's Talk", variant = "default" }: { buttonText?: string, variant?: "default" | "outline" | "secondary" | "ghost" | "link" }) {
  const [meetingType, setMeetingType] = useState<"google_meet" | "physical">("google_meet");

  return (
    <Dialog>
      <DialogTrigger className="relative overflow-hidden group inline-flex items-center justify-center whitespace-nowrap text-sm bg-white text-black hover:bg-gray-200 h-11 rounded-full shadow-xl font-bold px-8 transition-all hover:scale-105 active:scale-95 duration-300">
        <span className="relative z-10">{buttonText}</span>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </DialogTrigger>
      
      <DialogOverlay className="bg-black/60 backdrop-blur-[25px] z-[120]" />

      <DialogContent className="sm:max-w-[900px] p-0 border-0 bg-transparent shadow-none overflow-hidden h-auto flex z-[130]">
        
        {/* Creative Layout inside Modal - Reduced height and bigger logo */}
        <div className="flex flex-col md:flex-row w-full bg-neutral-950 border border-white/10 rounded-[2.5rem] overflow-hidden relative shadow-[0_0_120px_rgba(255,255,255,0.08)] min-h-[500px]">
          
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
                 <h2 className="text-2xl font-black text-white tracking-tight leading-tight">Parlons de votre avenir.</h2>
                 <p className="text-gray-400 text-xs leading-relaxed max-w-[240px] mx-auto uppercase tracking-widest opacity-60">
                   Creative Digital Agency
                 </p>
               </div>
             </div>

             <div className="relative z-10 pt-6 border-t border-white/10 mt-6">
               <div className="flex flex-col gap-2">
                 <span className="block text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold">CONTACT</span>
                 <a href="mailto:hello@bljservices.com" className="text-white hover:text-gray-300 transition-colors text-xs font-medium">hello@bljservices.com</a>
               </div>
             </div>
          </div>

          {/* Form Side - Compact layout without scroll */}
          <div className="w-full md:w-[60%] p-8 md:p-12 relative bg-black/40 backdrop-blur-3xl">
            <DialogHeader className="mb-8 text-left">
              <DialogTitle className="text-3xl font-black tracking-tight text-white mb-2">Réserve ta session</DialogTitle>
              <DialogDescription className="text-gray-400 text-sm leading-relaxed">
                Remplis les détails ci-dessous. Notre équipe te recontactera sous 24h.
              </DialogDescription>
            </DialogHeader>

            <form className="space-y-4 relative z-10" onSubmit={(e) => { e.preventDefault(); alert("Demande envoyée !"); }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Nom Complet</label>
                  <Input id="name" required className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl h-11 px-4" placeholder="John Doe" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Email</label>
                  <Input id="email" type="email" required className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl h-11 px-4" placeholder="john@company.com" />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Entreprise</label>
                <Input id="company" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl h-11 px-4" placeholder="Votre Marque SAS" />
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
                    Rencontre Physique
                  </button>
                </div>
              </div>
              
              <div className="space-y-1.5 pt-1">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Votre Projet</label>
                <Textarea placeholder="Comment pouvons-nous vous aider ?" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-white/30 min-h-[80px] rounded-xl px-4 py-3 resize-none" />
              </div>
              
              <div className="pt-4">
                <button type="submit" className="w-full relative overflow-hidden group bg-white text-black h-12 rounded-xl font-black text-sm transition-transform hover:scale-[1.02] active:scale-[0.98] duration-300 shadow-xl">
                  <span className="relative z-10">Envoyer ma demande &rarr;</span>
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
