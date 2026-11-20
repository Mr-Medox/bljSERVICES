import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";
import { ArrowLeft, Clock, Calendar, CheckCircle2, Share2, Sparkles } from "lucide-react";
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

  return (
    <article className="pt-28 md:pt-36 pb-24 bg-black text-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="container px-4 md:px-6 max-w-4xl mx-auto space-y-10">
        {/* Breadcrumb & Back */}
        <div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            Retour à tous les articles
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
