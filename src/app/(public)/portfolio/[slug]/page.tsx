import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getPublishedProjectBySlug } from "@/lib/api/server-projects";
import { servicesData } from "@/data/servicesData";
import MeetingModal from "@/components/MeetingModal";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    return {
      title: "Étude de cas non trouvée | BLJ Services",
    };
  }

  const category = project.category?.fr || project.category?.en || project.type;
  const description =
    project.description?.fr ||
    project.description?.en ||
    `Découvrez l'étude de cas ${project.title} (${category}) réalisée par BLJ Services, agence web et digitale à Casablanca, Maroc.`;
  const url = `https://bljservices.com/portfolio/${project.slug}`;
  const ogImage = project.image || "https://bljservices.com/logo.png";

  return {
    title: `${project.title} — Étude de Cas ${category}`,
    description,
    keywords: [
      project.title,
      `${category} Casablanca`,
      "étude de cas agence web Casablanca",
      "portfolio BLJ Services",
      "création site web Casablanca",
      ...(project.tags || []),
    ],
    openGraph: {
      title: `${project.title} | Étude de Cas — BLJ Services Casablanca`,
      description,
      url,
      siteName: "BLJ Services",
      type: "article",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.title} — Réalisation BLJ Services Casablanca`,
        },
      ],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const category = project.category?.fr || project.category?.en || project.type;
  const description =
    project.description?.fr ||
    project.description?.en ||
    `Conception et développement sur-mesure du projet ${project.title} par BLJ Services à Casablanca : design responsive, performance technique et optimisation SEO pour maximiser la conversion client.`;

  const liveUrl =
    project.url ||
    (project.slug ? `/projects/${project.slug}/index.html` : undefined);

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description,
    url: `https://bljservices.com/portfolio/${project.slug}`,
    image: project.image || "https://bljservices.com/logo.png",
    genre: category,
    keywords: (project.tags || [category, "Casablanca", "Maroc"]).join(", "),
    creator: {
      "@type": "Organization",
      name: "BLJ Services",
      url: "https://bljservices.com",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: "https://bljservices.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Portfolio",
        item: "https://bljservices.com/portfolio",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `https://bljservices.com/portfolio/${project.slug}`,
      },
    ],
  };

  // Match project type to relevant service pages for internal linking
  const serviceSlugsByType: Record<string, string[]> = {
    "e-commerce": ["site-ecommerce-casablanca", "marketing-digital-casablanca"],
    website: ["creation-site-web-casablanca", "marketing-digital-casablanca"],
    app: ["creation-site-web-casablanca", "design-graphique-casablanca"],
    other: ["design-graphique-casablanca", "creation-contenu-video-casablanca"],
  };
  const relatedSlugs = serviceSlugsByType[project.type] || [
    "creation-site-web-casablanca",
    "site-ecommerce-casablanca",
  ];
  const relatedServices = servicesData.filter((s) => relatedSlugs.includes(s.slug));

  const highlights = [
    "Architecture moderne et responsive mobile-first adaptée aux utilisateurs au Maroc",
    "Optimisation des performances, vitesse de chargement et structure SEO locale",
    "Expérience utilisateur (UX) pensée pour transformer les visiteurs en prospects qualifiés",
  ];

  return (
    <main className="pt-28 md:pt-36 pb-24 bg-black text-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="container px-4 md:px-6 max-w-5xl mx-auto space-y-10">
        {/* Breadcrumb & Back link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link>
            <span>/</span>
            <span className="text-white font-medium truncate max-w-[180px] sm:max-w-xs">{project.title}</span>
          </nav>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={15} />
            Tous les projets
          </Link>
        </div>

        {/* Header */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Layers size={13} />
              {category}
            </span>
            <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-medium uppercase tracking-wider">
              Étude de Cas
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-gray-300 font-light leading-relaxed max-w-3xl">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-sm hover:bg-gray-100 transition-all hover:scale-105"
              >
                <Globe size={16} />
                Voir le projet en ligne
                <ArrowUpRight size={16} />
              </a>
            )}
            <Link
              href="/services/creation-site-web-casablanca"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/15 text-white font-semibold text-sm hover:bg-white/10 transition-all"
            >
              Découvrir nos packs web
            </Link>
          </div>
        </header>

        {/* Project Visual */}
        {project.image && (
          <div className="relative w-full h-[280px] sm:h-[420px] md:h-[500px] rounded-3xl overflow-hidden border border-white/10 bg-neutral-900 shadow-2xl">
            <Image
              src={project.image}
              alt={`${project.title} — Étude de cas BLJ Services Agence Web Casablanca`}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        )}

        {/* Case Study Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 p-7 sm:p-8 rounded-3xl bg-neutral-950 border border-white/10 space-y-5">
            <h2 className="text-2xl font-bold text-white">
              Approche &amp; Solution BLJ Services
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
              {description}
            </p>
            <ul className="space-y-3 pt-2">
              {highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-gray-300"
                >
                  <CheckCircle2
                    size={18}
                    className="text-amber-400 shrink-0 mt-0.5"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="p-7 sm:p-8 rounded-3xl bg-neutral-950 border border-white/10 space-y-6">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">
                Catégorie
              </h3>
              <p className="text-white font-semibold">{category}</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">
                Agence
              </h3>
              <p className="text-white font-semibold">
                BLJ Services — Casablanca, Maroc
              </p>
            </div>

            {project.tags && project.tags.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
                  <Tag size={14} className="text-amber-400" />
                  Technologies &amp; Livrables
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Experience & Related Services Internal Linking */}
        <section className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Expertise &amp; Offres Associées
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Services déployés sur ce type de projet
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
              <ShieldCheck size={14} />
              Réalisé par BLJ Services (5.0/5 Google)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  <h3 className="font-bold text-white group-hover:text-amber-300 transition-colors">
                    {srv.hero.title} {srv.hero.titleAccent}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2">{srv.metaDescription}</p>
                </div>
                <ArrowUpRight size={18} className="text-gray-400 group-hover:text-amber-400 shrink-0 mt-1" />
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="p-8 sm:p-10 rounded-3xl bg-neutral-900/90 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold text-white flex items-center justify-center sm:justify-start gap-2">
              <Sparkles size={18} className="text-amber-400" />
              Vous souhaitez un projet similaire ?
            </h3>
            <p className="text-sm text-gray-400">
              Discutons de votre site web ou stratégie digitale à Casablanca lors d&apos;un appel gratuit.
            </p>
          </div>
          <MeetingModal
            buttonText="Lancer mon projet"
            className="relative overflow-hidden group inline-flex items-center justify-center whitespace-nowrap text-sm bg-white text-black hover:bg-gray-100 h-12 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.15)] font-bold px-8 transition-all hover:scale-105 active:scale-95 duration-300 shrink-0"
          />
        </div>
      </div>
    </main>
  );
}
