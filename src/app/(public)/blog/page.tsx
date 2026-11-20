import { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";
import { ArrowUpRight, BookOpen, Clock, Calendar, Sparkles } from "lucide-react";
import MeetingModal from "@/components/MeetingModal";

export const metadata: Metadata = {
  title: "Blog & Guides — Conseils Web & Marketing Digital au Maroc",
  description:
    "Découvrez nos articles, guides d'experts et conseils pratiques sur la création de sites web, le marketing digital, le SEO et les tarifs à Casablanca et au Maroc. Par BLJ Services.",
  keywords: [
    "blog agence web Casablanca",
    "guides création site internet Maroc",
    "conseils marketing digital Maroc",
    "prix site web Maroc",
    "SEO Casablanca",
    "BLJ Services blog",
  ],
  openGraph: {
    title: "Blog & Guides Digitaux | BLJ Services Casablanca",
    description:
      "Conseils d'experts sur le web, l'e-commerce, le SEO et le marketing digital au Maroc.",
    url: "https://bljservices.com/blog",
    siteName: "BLJ Services",
    type: "website",
    images: [
      {
        url: "https://bljservices.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Blog BLJ Services — Agence Digitale Casablanca",
      },
    ],
  },
  alternates: {
    canonical: "https://bljservices.com/blog",
  },
};

export default function BlogIndexPage() {
  return (
    <div className="pt-28 md:pt-36 pb-20 bg-black text-white min-h-screen">
      <div className="container px-4 md:px-6 max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-widest uppercase text-gray-300">
            <BookOpen size={14} className="text-amber-400" />
            <span>Ressources & Guides Experts</span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
            Blog & Actualités
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-gray-400 to-gray-600 font-light text-2xl sm:text-4xl mt-2">
              Digital au Maroc
            </span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Retrouvez nos analyses, guides de tarifs et stratégies éprouvées pour propulser votre entreprise sur le web et dominer votre marché à Casablanca et au Maroc.
          </p>
        </div>

        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between rounded-3xl bg-neutral-950/70 border border-white/10 p-6 sm:p-7 hover:border-white/30 hover:bg-neutral-900/60 transition-all duration-300 shadow-xl hover:-translate-y-1.5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-medium text-amber-300">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <Clock size={12} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h2 className="text-xl font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h2>

                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 font-light">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Calendar size={12} />
                  <span>{post.publishedAt}</span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-white group-hover:text-amber-300 transition-colors"
                >
                  Lire l'article
                  <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Footer banner */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-black border border-white/10 text-center space-y-6">
          <div className="space-y-2 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-black text-white flex items-center justify-center gap-2">
              <Sparkles size={22} className="text-amber-400" />
              Besoin d'un accompagnement personnalisé ?
            </h3>
            <p className="text-gray-400 text-sm sm:text-base">
              Discutez directement de votre projet avec notre équipe à Casablanca pour obtenir un devis clair et sur-mesure.
            </p>
          </div>
          <div className="inline-block">
            <MeetingModal
              buttonText="Réserver un appel gratuit"
              className="relative overflow-hidden group inline-flex items-center justify-center whitespace-nowrap text-sm bg-white text-black hover:bg-gray-100 h-12 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.15)] font-bold px-8 sm:px-10 transition-all hover:scale-105 active:scale-95 duration-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
