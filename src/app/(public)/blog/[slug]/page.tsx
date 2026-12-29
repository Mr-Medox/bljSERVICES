import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";
import { servicesData } from "@/data/servicesData";
import { ArrowLeft, ArrowUpRight, Clock, Calendar, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import MeetingModal from "@/components/MeetingModal";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article non trouvé | BLJ Services",
    };
  }

  const url = `https://bljservices.com/blog/${post.slug}`;

  return {
    title: `${post.title} | BLJ Services`,
    description: post.excerpt,
    keywords: post.keywords,
    authors: [{ name: post.author, url: "https://bljservices.com" }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      siteName: "BLJ Services",
      images: [
        {
          url: "https://bljservices.com/logo.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ["https://bljservices.com/logo.png"],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": "https://bljservices.com/logo.png",
    "datePublished": post.publishedAt,
    "dateModified": post.publishedAt,
    "author": {
      "@type": "Organization",
      "name": "BLJ Services",
      "url": "https://bljservices.com",
    },
    "publisher": {
      "@type": "Organization",
      "name": "BLJ Services",
      "logo": {
        "@type": "ImageObject",
        "url": "https://bljservices.com/logo.png",
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://bljservices.com/blog/${post.slug}`,
    },
    "keywords": post.keywords.join(", "),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Accueil",
        "item": "https://bljservices.com",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://bljservices.com/blog",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://bljservices.com/blog/${post.slug}`,
      },
    ],
  };

  // Smart mapping from blog category to relevant service pages for internal linking
  const relatedSlugsByCategory: Record<string, string[]> = {
    "E-commerce": ["site-ecommerce-casablanca", "creation-site-web-casablanca"],
    "Digital Marketing": ["marketing-digital-casablanca", "creation-site-web-casablanca"],
    "Web Development": ["creation-site-web-casablanca", "site-ecommerce-casablanca"],
    "Guide": ["creation-site-web-casablanca", "marketing-digital-casablanca"],
  };
  const relatedServiceSlugs = relatedSlugsByCategory[post.category] || ["creation-site-web-casablanca", "site-ecommerce-casablanca"];
  const relatedServices = servicesData.filter((s) => relatedServiceSlugs.includes(s.slug));
  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="pt-28 md:pt-36 pb-24 bg-black text-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="container px-4 md:px-6 max-w-4xl mx-auto space-y-10">
        {/* Breadcrumb & Back */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-white font-medium truncate max-w-[200px] sm:max-w-xs">{post.category}</span>
          </nav>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={15} />
            Tous les articles
          </Link>
        </div>

        {/* Post Header */}
        <header className="space-y-6 border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3.5 py-1 rounded-full bg-white/10 text-amber-300 font-semibold uppercase tracking-wider">
              {post.category}
            </span>
            <div className="flex items-center gap-1.5 text-gray-400">
              <Clock size={14} />
              <span>{post.readTime}</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-400">
              <Calendar size={14} />
              <span>Publié le {post.publishedAt}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 font-light leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        {/* Post Content */}
        <div className="prose prose-invert prose-lg max-w-none space-y-8 text-gray-300 font-light leading-relaxed">
          {/* Intro */}
          <div className="p-6 rounded-2xl bg-neutral-900/60 border border-white/5 text-base sm:text-lg italic text-gray-200">
            {post.content.intro}
          </div>

          {/* Sections */}
          {post.content.sections.map((section, sIdx) => (
            <section key={sIdx} className="space-y-4 pt-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight border-l-4 border-amber-400 pl-4">
                {section.heading}
              </h2>

              {section.body.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-base sm:text-lg">
                  {paragraph}
                </p>
              ))}

              {section.bulletPoints && (
                <ul className="space-y-2.5 my-4 not-prose">
                  {section.bulletPoints.map((point, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                      <CheckCircle2 size={18} className="text-amber-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Conclusion */}
          <div className="pt-6 border-t border-white/10 space-y-4">
            <h3 className="text-xl font-bold text-white">En conclusion</h3>
            <p className="text-base sm:text-lg">
              {post.content.conclusion}
            </p>
          </div>
        </div>

        {/* E-E-A-T Author & Agency Trust Box */}
        <aside className="p-6 sm:p-7 rounded-2xl bg-neutral-950 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 not-prose">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <ShieldCheck size={15} />
              <span>Expertise Vérifiée • 5.0 / 5 sur Google Reviews</span>
            </div>
            <h3 className="text-lg font-bold text-white">
              Rédigé par l&apos;équipe {post.author} — Agence Digitale à Casablanca
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-2xl">
              Nos développeurs, designers et experts SEO/Ads accompagnent les PME, médecins, commerçants et marques marocaines dans la création de sites web rapides (Next.js) et l&apos;acquisition de clients à Casablanca et partout au Maroc.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/15 hover:border-amber-400/50 text-xs sm:text-sm font-semibold text-white transition-all"
          >
            Voir nos réalisations
            <ArrowUpRight size={15} className="text-amber-400" />
          </Link>
        </aside>

        {/* Smart Internal Linking: Related Services & Articles */}
        <section className="pt-6 space-y-6 not-prose">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Nos Solutions Associées
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Passez à l&apos;action avec BLJ Services à Casablanca
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedServices.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="group p-5 rounded-2xl bg-neutral-950 border border-white/10 hover:border-amber-400/40 transition-all flex items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                    {srv.hero.badge}
                  </span>
                  <h4 className="font-bold text-white group-hover:text-amber-300 transition-colors">
                    {srv.hero.title} {srv.hero.titleAccent}
                  </h4>
                  <p className="text-xs text-gray-400 line-clamp-2">{srv.metaDescription}</p>
                </div>
                <ArrowUpRight size={18} className="text-gray-400 group-hover:text-amber-400 shrink-0 mt-1" />
              </Link>
            ))}
          </div>

          {otherPosts.length > 0 && (
            <div className="pt-2 space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400">
                À lire aussi sur le blog
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {otherPosts.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/blog/${other.slug}`}
                    className="group p-4 rounded-xl bg-neutral-950/70 border border-white/10 hover:border-white/25 transition-all flex items-center justify-between gap-3"
                  >
                    <span className="text-sm font-medium text-gray-200 group-hover:text-white line-clamp-1">
                      {other.title}
                    </span>
                    <ArrowUpRight size={15} className="text-amber-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Share & Call To Action Box */}
        <div className="mt-12 p-8 sm:p-10 rounded-3xl bg-neutral-900/90 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold text-white flex items-center justify-center sm:justify-start gap-2">
              <Sparkles size={18} className="text-amber-400" />
              Prêt à concrétiser votre projet digital ?
            </h3>
            <p className="text-sm text-gray-400">
              Consultez nos packs ou réservez un appel sans engagement avec notre agence à Casablanca.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <Link
              href="/#pricing"
              className="w-full sm:w-auto text-center px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 font-bold text-sm transition-all"
            >
              Voir les tarifs
            </Link>
            <div className="w-full sm:w-auto">
              <MeetingModal
                buttonText="Prendre rendez-vous"
                className="relative overflow-hidden group inline-flex items-center justify-center whitespace-nowrap text-sm bg-white text-black hover:bg-gray-100 h-12 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.15)] font-bold px-8 transition-all hover:scale-105 active:scale-95 duration-300 w-full sm:w-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
