"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import MeetingModal from "./MeetingModal";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="py-24 sm:py-32 bg-neutral-950 text-white relative">
      <div className="container px-6 max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6 max-w-xl"
          >
            <span className="text-gray-400 font-medium tracking-widest uppercase text-sm">{t('contact.title')}</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{t('contact.titleAccent')}</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              {t('contact.desc')}
            </p>
            
            <div className="pt-8 space-y-4">
              <h3 className="text-xl font-semibold mb-4 text-white">{t('language') === 'fr' ? 'Réservation directe' : 'Direct Booking'}</h3>
              <p className="text-sm text-gray-400 mb-6">{t('language') === 'fr' ? 'Préférez-vous parler face à face ou sur Google Meet ? Accédez directement à notre calendrier.' : 'Prefer speaking face-to-face or on Google Meet? Jump directly to our scheduling calendar.'}</p>
              <MeetingModal buttonText={t('nav.talk')} variant="outline" />
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-black border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[80px]" />
            <h3 className="text-2xl font-bold mb-8 text-white relative z-10">{t('language') === 'fr' ? 'Envoyez-nous un message' : 'Send us a message'}</h3>
            
            <form className="space-y-6 relative z-10" onSubmit={(e) => { e.preventDefault(); alert(t('language') === 'fr' ? "Message envoyé !" : "Message sent!"); }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Input id="fname" placeholder={t('language') === 'fr' ? 'Prénom' : 'First Name'} required className="bg-white/5 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl px-4 py-6" />
                </div>
                <div className="space-y-2">
                  <Input id="lname" placeholder={t('language') === 'fr' ? 'Nom' : 'Last Name'} required className="bg-white/5 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl px-4 py-6" />
                </div>
              </div>
              <div className="space-y-2">
                <Input id="email-contact" type="email" placeholder={t('language') === 'fr' ? 'Adresse Email' : 'Email Address'} required className="bg-white/5 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-white/30 rounded-xl px-4 py-6" />
              </div>
              <div className="space-y-2">
                <Textarea placeholder={t('language') === 'fr' ? 'Parlez-nous de votre projet' : 'Tell us about your project'} required className="bg-white/5 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-white/30 min-h-[140px] rounded-xl px-4 py-4" />
              </div>
              <Button type="submit" size="lg" className="w-full rounded-xl bg-white text-black hover:bg-gray-200 font-semibold py-6 text-base tracking-wide transition-transform hover:scale-[1.02] active:scale-[0.98] duration-200">
                {t('contact.btn')}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
