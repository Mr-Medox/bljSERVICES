import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Politique de Confidentialité",
  description:
    "Politique de confidentialité et protection des données personnelles sur le site de BLJ Services (Casablanca, Maroc).",
  alternates: {
    canonical: "https://bljservices.com/politique-confidentialite",
  },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <main className="pt-28 md:pt-36 pb-24 bg-black text-white min-h-screen">
      <div className="container px-4 md:px-6 max-w-4xl mx-auto space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            Retour à l&apos;accueil
          </Link>
        </div>

        <header className="space-y-4 border-b border-white/10 pb-6">
          <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-widest uppercase text-amber-400">
            <Lock size={14} />
            <span>Protection des Données</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Politique de Confidentialité
          </h1>
          <p className="text-sm text-gray-400">
            Dernière mise à jour : Décembre 2026
          </p>
        </header>

        <div className="space-y-8 text-gray-300 text-sm sm:text-base leading-relaxed font-light">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">1. Collecte des données personnelles</h2>
            <p>
              Lorsque vous utilisez notre formulaire de contact, réservez un appel via notre calendrier ou nous contactez sur WhatsApp, BLJ Services collecte uniquement les informations nécessaires pour traiter votre demande : nom, prénom, adresse e-mail, numéro de téléphone et description de votre projet.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">2. Utilisation des données</h2>
            <p>
              Vos données sont exclusivement utilisées pour :
            </p>
            <ul className="space-y-1 text-gray-400 pt-1">
              <li>• Répondre à vos demandes de devis et d&apos;informations</li>
              <li>• Organiser nos rendez-vous de suivi (Google Meet, téléphone ou WhatsApp)</li>
              <li>• Améliorer la qualité de nos services digitaux</li>
            </ul>
            <p className="pt-1">
              BLJ Services ne vend, ne loue et ne cède jamais vos données personnelles à des tiers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">3. Mesure d&apos;audience &amp; Cookies</h2>
            <p>
              Ce site utilise Google Analytics 4 (GA4) afin de mesurer l&apos;audience et d&apos;améliorer l&apos;expérience utilisateur (pages visitées, clics de prise de contact). Vous pouvez configurer votre navigateur pour refuser ou supprimer les cookies à tout moment.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">4. Vos droits &amp; Contact</h2>
            <p>
              Conformément à la législation marocaine en vigueur (loi 09-08 relative à la protection des personnes physiques à l&apos;égard du traitement des données à caractère personnel), vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données en écrivant à{" "}
              <a href="mailto:bljservices1@gmail.com" className="text-amber-400 hover:underline">
                bljservices1@gmail.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
