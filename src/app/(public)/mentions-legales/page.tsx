import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Mentions Légales",
  description:
    "Mentions légales officielles de BLJ Services, agence web et digitale basée à Casablanca, Maroc.",
  alternates: {
    canonical: "https://bljservices.com/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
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
            <ShieldCheck size={14} />
            <span>Informations Légales</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Mentions Légales
          </h1>
          <p className="text-sm text-gray-400">
            Dernière mise à jour : Décembre 2026
          </p>
        </header>

        <div className="space-y-8 text-gray-300 text-sm sm:text-base leading-relaxed font-light">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">1. Éditeur du site</h2>
            <p>
              Le site <strong className="text-white">https://bljservices.com</strong> est édité par{" "}
              <strong className="text-white">BLJ Services</strong>, agence digitale créative basée à Casablanca, Maroc.
            </p>
            <ul className="space-y-1 text-gray-400 pt-1">
              <li>• Siège : Casablanca, Maroc</li>
              <li>• Email : bljservices1@gmail.com</li>
              <li>• Téléphone &amp; WhatsApp : +212 6 63 39 22 05 / +212 6 63 34 20 36</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">2. Activité</h2>
            <p>
              BLJ Services propose des prestations de création de sites web vitrines, développement de boutiques e-commerce, marketing digital (Meta Ads, Google Ads, TikTok Ads), gestion des réseaux sociaux, design graphique et production de contenu vidéo au Maroc et à l&apos;international.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">3. Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des contenus présents sur ce site (textes, visuels, logos, maquettes, code source, structure) est la propriété exclusive de BLJ Services ou de ses partenaires, et est protégé par les lois en vigueur sur la propriété intellectuelle. Toute reproduction ou utilisation sans autorisation préalable est interdite.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">4. Responsabilité</h2>
            <p>
              BLJ Services s&apos;efforce d&apos;assurer l&apos;exactitude et la mise à jour des informations diffusées sur le site. Les tarifs affichés sont indicatifs et font l&apos;objet d&apos;une confirmation par devis ou prise de rendez-vous selon les spécificités de chaque projet.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">5. Contact</h2>
            <p>
              Pour toute question relative aux présentes mentions légales, vous pouvez nous écrire à{" "}
              <a href="mailto:bljservices1@gmail.com" className="text-amber-400 hover:underline">
                bljservices1@gmail.com
              </a>{" "}
              ou consulter notre{" "}
              <Link href="/politique-confidentialite" className="text-amber-400 hover:underline">
                Politique de Confidentialité
              </Link>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
