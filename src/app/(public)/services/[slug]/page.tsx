import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { servicesData } from "@/data/servicesData";
import MeetingModal from "@/components/MeetingModal";
import { 
  Check, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Search, 
  Smartphone, 
  CreditCard, 
  TrendingUp, 
  Package, 
  BarChart3, 
  Target, 
  LineChart, 
  FileText,
  HelpCircle,
  Clock
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service | BLJ Services",
    };
  }

  const url = `https://bljservices.com/services/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url,
      siteName: "BLJ Services",
      type: "website",
      images: [
        {
          url: "https://bljservices.com/logo.png",
          width: 1200,
          height: 630,
          alt: service.hero.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: ["https://bljservices.com/logo.png"],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.hero.title,
    "description": service.metaDescription,
    "provider": {
      "@type": "ProfessionalService",
      "name": "BLJ Services",
      "url": "https://bljservices.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Casablanca",
        "addressCountry": "MA",
      },
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Casablanca",
      },
      {
        "@type": "Country",
        "name": "Morocco",
      },
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": service.hero.title,
      "itemListElement": service.plans.map((plan) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": plan.name,
          "description": plan.target,
        },
        "price": plan.price.replace(/\s/g, ""),
        "priceCurrency": "MAD",
      })),
    },
  };

  const getIcon = (name: string) => {
    switch (name) {
      case "Smartphone": return <Smartphone size={24} className="text-amber-400" />;
      case "Search": return <Search size={24} className="text-amber-400" />;
      case "Zap": return <Zap size={24} className="text-amber-400" />;
      case "ShieldCheck": return <ShieldCheck size={24} className="text-amber-400" />;
      case "CreditCard": return <CreditCard size={24} className="text-amber-400" />;
      case "TrendingUp": return <TrendingUp size={24} className="text-amber-400" />;
      case "Package": return <Package size={24} className="text-amber-400" />;
      case "BarChart3": return <BarChart3 size={24} className="text-amber-400" />;
      case "Target": return <Target size={24} className="text-amber-400" />;
      case "LineChart": return <LineChart size={24} className="text-amber-400" />;
      case "FileText": return <FileText size={24} className="text-amber-400" />;
      default: return <Sparkles size={24} className="text-amber-400" />;
    }
  };

  return (
    <div className="pt-28 md:pt-36 pb-24 bg-black text-white min-h-screen selection:bg-white/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <div className="container px-4 md:px-6 max-w-7xl mx-auto space-y-16 md:space-y-24">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs md:text-sm text-gray-400">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <Link href="/#services" className="hover:text-white transition-colors">Services</Link>
          <span>/</span>
          <span className="text-white font-medium">{service.hero.badge}</span>
        </div>

        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-widest uppercase text-gray-300">
            <Sparkles size={14} className="text-amber-400" />
            <span>{service.hero.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
            {service.hero.title} <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500">
              {service.hero.titleAccent}
            </span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light">
            {service.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <MeetingModal
              buttonText={service.hero.ctaPrimary}
              className="relative overflow-hidden group inline-flex items-center justify-center whitespace-nowrap text-sm bg-white text-black hover:bg-gray-100 h-12 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.15)] font-bold px-8 sm:px-10 transition-all hover:scale-105 active:scale-95 duration-300 w-full sm:w-auto"
            />
            <a
              href="#tarifs"
              className="inline-flex items-center justify-center w-full sm:w-auto rounded-full h-12 px-8 text-sm font-bold bg-transparent text-white border border-white/20 hover:bg-white/5 transition-all hover:scale-105 active:scale-95 duration-300"
            >
              {service.hero.ctaSecondary}
            </a>
          </div>
        </section>

        {/* Features Grid */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Pourquoi choisir BLJ Services</span>
            <h2 className="text-2xl sm:text-4xl font-black">L'excellence technique au service de votre image</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.features.map((feature, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-neutral-950 border border-white/10 hover:border-white/20 transition-all space-y-4 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  {getIcon(feature.icon)}
                </div>
                <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-light">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process Steps */}
        <section className="p-8 sm:p-12 rounded-3xl bg-neutral-950 border border-white/10 space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-gray-400 font-bold">Notre Méthode</span>
            <h2 className="text-2xl sm:text-4xl font-black">Comment nous concrétisons votre projet</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.processSteps.map((step, idx) => (
              <div key={idx} className="space-y-3 relative">
                <span className="text-4xl font-black text-white/20">{step.step}</span>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-light">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Table */}
        <section id="tarifs" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Tarifs Transparents</span>
            <h2 className="text-2xl sm:text-4xl font-black">Des offres calibrées pour votre retour sur investissement</h2>
          </div>

          <div className={`grid gap-6 sm:gap-8 ${service.plans.length === 1 ? 'max-w-md mx-auto' : 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'}`}>
            {service.plans.map((plan, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-3xl border flex flex-col justify-between relative transition-all ${
                  plan.badge 
                    ? 'bg-neutral-900/90 border-amber-500/40 shadow-[0_0_40px_rgba(245,158,11,0.08)]' 
                    : 'bg-neutral-950 border-white/10 hover:border-white/20'
                }`}
              >
                {plan.badge && (
                  <span className="absolute top-0 right-8 -translate-y-1/2 bg-amber-400 text-black text-xs font-black uppercase tracking-wider py-1 px-3.5 rounded-full shadow-lg">
                    {plan.badge}
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <p className="text-xs text-gray-400 mt-1 min-h-[32px]">{plan.target}</p>
                  </div>

                  <div className="flex items-baseline gap-1.5 pb-4 border-b border-white/5">
                    <span className="text-4xl sm:text-5xl font-black text-white">{plan.price}</span>
                    {!isNaN(Number(plan.price.replace(/\s/g, ""))) && (
                      <span className="text-gray-400 font-medium">DH</span>
                    )}
                  </div>

                  <ul className="space-y-3">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-300">
                        <Check size={16} className="text-amber-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-8 border-t border-white/5">
                  <MeetingModal
                    buttonText="Choisir ce pack"
                    className={`w-full py-3.5 rounded-full text-sm font-bold transition-all ${
                      plan.badge
                        ? 'bg-amber-400 text-black hover:bg-amber-300'
                        : 'bg-white text-black hover:bg-gray-200'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-6 max-w-3xl mx-auto">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-gray-400 font-bold">Questions Fréquentes</span>
            <h2 className="text-2xl sm:text-3xl font-black">Ce que nos clients nous demandent souvent</h2>
          </div>

          <div className="space-y-4">
            {service.faq.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-neutral-950 border border-white/10 space-y-2">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <HelpCircle size={18} className="text-amber-400 shrink-0" />
                  {item.q}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed pl-6 font-light">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-neutral-900 via-neutral-950 to-black border border-white/10 text-center space-y-6">
          <div className="space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Prêt à développer votre visibilité à Casablanca ?
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Discutez directement avec notre équipe technique et marketing pour recevoir un devis clair en 24h.
            </p>
          </div>
          <div className="inline-block">
            <MeetingModal
              buttonText="Réserver mon appel de cadrage"
              className="bg-white text-black hover:bg-gray-200 font-bold px-8 py-4 rounded-full text-sm transition-all hover:scale-105 active:scale-95 duration-200 shadow-xl"
            />
          </div>
        </section>

      </div>
    </div>
  );
}
