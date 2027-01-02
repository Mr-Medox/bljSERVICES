"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import MeetingModal from "./MeetingModal";
import { useLanguage } from "@/context/LanguageContext";
import { createMessage } from "@/lib/api/messages";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { trackEvent } from "@/lib/gtag";

export default function Contact() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      
      await createMessage({
        first_name: formData.get('firstName') as string,
        last_name: formData.get('lastName') as string,
        email: formData.get('email') as string,
        phone: formData.get('phone') as string,
        message: formData.get('message') as string,
      });

      trackEvent("generate_lead", {
        event_category: "Contact Form",
        event_label: "Form Submission",
      });

      toast({
        title: language === 'fr' ? "Message envoyé !" : "Message sent!",
        description: language === 'fr' ? "Nous vous répondrons dans les plus brefs délais." : "We'll get back to you as soon as possible.",
      });

      // Reset form by reloading (form will be fresh)
      if (typeof window !== 'undefined') {
        const form = e.currentTarget;
        setTimeout(() => form?.reset(), 0);
      }
    } catch (error: any) {
      console.error('Message error:', error);
      toast({
        title: language === 'fr' ? "Erreur" : "Error",
        description: error.response?.data?.message || (language === 'fr' ? "Une erreur est survenue. Veuillez réessayer." : "An error occurred. Please try again."),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section id="contact" className="pt-0 pb-12 md:pb-16 bg-neutral-950 text-white relative overflow-x-clip">
      <div className="container px-4 md:px-6 max-w-7xl mx-auto space-y-6 md:space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-4 md:space-y-6 max-w-xl"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">{t('contact.titleAccent')}</h2>
            <span className="inline-block text-gray-400 font-medium tracking-widest uppercase text-xs md:text-sm">{t('contact.title')}</span>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              {t('contact.desc')}
            </p>
            
            <div className="pt-6 md:pt-8 space-y-4">
              <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 text-white">{language === 'fr' ? 'Réservation directe' : 'Direct Booking'}</h3>
              <p className="text-xs md:text-sm text-gray-400 mb-4 md:mb-6">{language === 'fr' ? 'Préférez-vous parler face à face ou sur Google Meet ? Accédez directement à notre calendrier.' : 'Prefer speaking face-to-face or on Google Meet? Jump directly to our scheduling calendar.'}</p>
              <MeetingModal buttonText={t('nav.talk')} variant="outline" />
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-black border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-white/5 rounded-full blur-[80px]" />
            <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-white relative z-10">{language === 'fr' ? 'Envoyez-nous un message' : 'Send us a message'}</h3>
            
            <form className="space-y-5 md:space-y-6 relative z-10" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                <div className="space-y-2">
                  <Input 
                    name="firstName" 
                    placeholder={language === 'fr' ? 'Prénom' : 'First Name'} 
                    required 
                    autoComplete="given-name"
                    className="bg-white/5 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl px-4 py-5 md:py-6 text-base" 
                  />
                </div>
                <div className="space-y-2">
                  <Input 
                    name="lastName" 
                    placeholder={language === 'fr' ? 'Nom' : 'Last Name'} 
                    required 
                    autoComplete="family-name"
                    className="bg-white/5 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl px-4 py-5 md:py-6 text-base" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Input 
                  name="email" 
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder={language === 'fr' ? 'Adresse Email' : 'Email Address'} 
                  required 
                  className="bg-white/5 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl px-4 py-5 md:py-6 text-base" 
                />
              </div>
              <div className="space-y-2">
                <Input 
                  name="phone" 
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={language === 'fr' ? 'Téléphone' : 'Phone Number'} 
                  required 
                  className="bg-white/5 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl px-4 py-5 md:py-6 text-base" 
                />
              </div>
              <div className="space-y-2">
                <Textarea 
                  name="message" 
                  placeholder={language === 'fr' ? 'Parlez-nous de votre projet' : 'Tell us about your project'} 
                  required 
                  className="bg-white/5 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-white/30 min-h-[120px] md:min-h-[140px] rounded-xl px-4 py-4 text-base" 
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                disabled={isSubmitting}
                className="w-full rounded-xl bg-white text-black hover:bg-gray-200 font-semibold py-5 md:py-6 text-sm md:text-base tracking-wide transition-transform hover:scale-[1.02] active:scale-[0.98] duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {isSubmitting 
                  ? (language === 'fr' ? 'Envoi en cours...' : 'Sending...') 
                  : t('contact.btn')
                }
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

