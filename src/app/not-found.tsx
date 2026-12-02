import Link from "next/link";
import { ArrowLeft, Compass, MessageCircle, Layers, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-24 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-amber-500/[0.04] blur-[140px]" />
      </div>

      <div className="max-w-2xl w-full text-center space-y-8 relative z-10">
        <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-widest uppercase text-amber-400">
          <Compass size={14} />
          <span>Erreur 404</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-6xl sm:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">
            404
          </h1>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Cette page est introuvable
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto font-light leading-relaxed">
            La page que vous recherchez a été déplacée ou n&apos;existe plus. Explorez nos services digitaux à Casablanca ou contactez-nous directement.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-sm hover:bg-gray-100 transition-all hover:scale-105"
          >
            <ArrowLeft size={16} />
            Retour à l&apos;accueil
          </Link>
          <Link
            href="/services/creation-site-web-casablanca"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/15 text-white font-semibold text-sm hover:bg-white/10 transition-all"
          >
            <Layers size={16} className="text-amber-400" />
            Nos Services Web
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/15 text-white font-semibold text-sm hover:bg-white/10 transition-all"
          >
            <BookOpen size={16} className="text-amber-400" />
            Blog & Guides
          </Link>
          <a
            href="https://wa.me/212663392205?text=Bonjour%20BLJ%20Services%2C%20je%20souhaite%20avoir%20des%20informations%20pour%20mon%20projet."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold text-sm hover:bg-emerald-500/25 transition-all"
          >
            <MessageCircle size={16} />
            WhatsApp Direct
          </a>
        </div>
      </div>
    </main>
  );
}
