"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Star, Clock, ChevronDown, Sparkles } from "lucide-react";
import PlanRecommender from "./PlanRecommender";
import { useLanguage } from "@/context/LanguageContext";
import { useQuery } from "@tanstack/react-query";
import { packsApi } from "@/lib/api/packs";
import { offersApi } from "@/lib/api/offers";
import { bannersApi } from "@/lib/api/banners";
import { isMockMode } from "@/lib/mockData";
import { format } from "date-fns";

export default function Pricing() {
  const { t, language } = useLanguage();
  const lang = language;
  const [activeFilter, setActiveFilter] = useState("web");
  const [activeWebType, setActiveWebType] = useState("vitrine");

  // Check if mock mode is enabled
  const useMock = isMockMode();

  // Fetch data from API
  const { data: apiPacks = [], isLoading: packsLoading } = useQuery({
    queryKey: ['public-packs'],
    queryFn: () => packsApi.getAll({ active: true }),
    enabled: !useMock,
  });

  const { data: apiOffers = [], isLoading: offersLoading } = useQuery({
    queryKey: ['public-offers'],
    queryFn: () => offersApi.getActive(),
    enabled: !useMock,
  });

  const { data: apiBanners = [], isLoading: bannersLoading } = useQuery({
    queryKey: ['public-banners-pricing'],
    queryFn: () => bannersApi.getActive({ location: 'pricing' }),
    enabled: !useMock,
  });

  const isLoading = packsLoading || offersLoading || bannersLoading;

  const serviceCategories = [
    { id: "web", label: lang === 'fr' ? "Web Dev" : "Web Dev" },
    { id: "marketing", label: lang === 'fr' ? "Marketing" : "Marketing" },
    { id: "social", label: lang === 'fr' ? "Réseaux Sociaux" : "Social Media" },
    { id: "design", label: lang === 'fr' ? "Design" : "Design" },
    { id: "content", label: lang === 'fr' ? "Contenu" : "Content" },
  ];

  const pricingData: Record<string, any[]> = {
    web: [
      {
        id: "vitrine",
        title: lang === 'fr' ? "Site Vitrine" : "Showcase Website",
        plans: [
          {
            name: "Pack Normal",
            price: "1 799",
            isPromo: false,
            target: lang === 'fr' ? "Petites entreprises, artisans, indépendants" : "Small businesses, artisans, freelancers",
            features: lang === 'fr' ? [
              "Page d'accueil animée & design responsive",
              "Design (modèle ou sur mesure)",
              "Design premium (mobile-first) pour une image pro",
              "Jusqu'à 5 pages pour présenter vos services clairement",
              "Contact + bouton WhatsApp (prise de contact facile)",
              "SEO inclus & SEO local de base (ville)",
              "Domaine + hébergement 12 mois",
              "Certificat SSL",
              "Google Business + Maps",
              "Prise en main du site",
            ] : [
              "Animated homepage & responsive design",
              "Design (template or custom)",
              "Premium design (mobile-first) for a pro image",
              "Up to 5 pages to present your services clearly",
              "Contact + WhatsApp button (easy contact)",
              "SEO included & Basic local SEO (city)",
              "Domain + hosting 12 months",
              "SSL Certificate",
              "Google Business + Maps",
              "Site handover & training",
            ]
          },
          {
            name: "Pack Plus",
            price: "2 999",
            isPromo: false,
            target: lang === 'fr' ? "PME et prestataires de services à Casablanca et au Maroc" : "SMEs and service providers in Casablanca and Morocco",
            features: lang === 'fr' ? [
              "Toutes les fonctionnalités du Pack Normal",
              "Structure plus grande (plus de pages)",
              "Fonctionnalités avancées sur mesure",
            ] : [
              "All features from Normal Pack",
              "Larger site structure (more pages)",
              "Custom advanced features",
            ]
          },
          {
            name: "Promo",
            price: "1 199",
            isPromo: true,
            target: lang === 'fr' ? "Offre valable jusqu'au 15/04/2026" : "Offer valid until 15/04/2026",
            features: lang === 'fr' ? [
              "Toutes les fonctionnalités du Pack Normal",
              "Prix réduit exceptionnel"
            ] : [
              "All features from Normal Pack",
              "Exceptional discounted price"
            ]
          }
        ]
      },
      {
        id: "ecommerce",
        title: lang === 'fr' ? "Site E-commerce" : "E-commerce Website",
        plans: [
          {
            name: "Pack Normal",
            price: "2 799",
            isPromo: false,
            target: lang === 'fr' ? "Idéal pour les petites entreprises souhaitant créer leur premier site e-commerce professionnel." : "Ideal for small businesses to create their first professional e-commerce site.",
            features: lang === 'fr' ? [
              "Design responsive et moderne",
              "Intégration jusqu'à 20 produits",
              "Paiement en ligne (Stripe, CMI Maroc…)",
              "Page 'À propos', 'Contact', et mentions légales",
              "Gestion des commandes",
            ] : [
              "Responsive & modern design",
              "Integration of up to 20 products",
              "Online payment (Stripe, CMI Morocco…)",
              "'About', 'Contact' pages, and legal notices",
              "Order management",
            ]
          },
          {
            name: "Pack Plus",
            price: "5 499",
            isPromo: false,
            target: lang === 'fr' ? "Conçu pour les marques qui veulent plus de fonctionnalités et de personnalisation." : "Designed for brands needing more features and customization.",
            features: lang === 'fr' ? [
              "Design premium et pages personnalisées",
              "Catalogue jusqu'à 50 produits",
              "Intégration outils marketing (newsletter, pixels, Google Analytics)",
              "Gestion de commandes avancée",
              "Formation complète",
            ] : [
              "Premium design & custom pages",
              "Catalog up to 50 products",
              "Marketing tools integration (newsletter, pixels, Google Analytics)",
              "Advanced order management",
              "Comprehensive training",
            ]
          },
          {
            name: "Promo",
            price: "1 799",
            isPromo: true,
            target: lang === 'fr' ? "Offre valable jusqu'au 15/04/2026" : "Offer valid until 15/04/2026",
            features: lang === 'fr' ? [
              "Toutes les fonctionnalités du Pack Normal",
              "Prix réduit exceptionnel"
            ] : [
              "All features from Normal Pack",
              "Exceptional discounted price"
            ]
          }
        ]
      },
      {
        id: "landing",
        title: "Landing Page",
        plans: [
          {
            name: "Pack Normal",
            price: "799",
            isPromo: false,
            target: lang === 'fr' ? "Pour lancer une campagne ou un produit rapidement" : "To launch a campaign or product quickly",
            features: lang === 'fr' ? [
              "Création d'un design moderne et responsive",
              "Intégration sur WordPress",
              "Contenu optimisé : Rédaction de base orientée conversion",
              "Optimisation SEO de base",
              "Formulaire de contact / lead",
            ] : [
              "Modern and responsive design creation",
              "WordPress integration",
              "Optimized content: Basic conversion-oriented writing",
              "Basic SEO optimization",
              "Contact / lead form",
            ]
          },
          {
            name: "Pack Plus",
            price: "1 699",
            isPromo: false,
            target: lang === 'fr' ? "Pour maximiser les conversions avec des outils avancés" : "To maximize conversions with advanced tools",
            features: lang === 'fr' ? [
              "Toutes les fonctionnalités du Pack Normal",
              "Design haut de gamme sur mesure (UX/UI avancée)",
              "Landing page WordPress ultra-optimisée (vitesse)",
              "Suivi & intégration analytique (Analytics, Pixel, GTM)",
              "Copywriting professionnel persuasif",
            ] : [
              "All features from Normal Pack",
              "Custom premium design (advanced UX/UI)",
              "Highly optimized WordPress landing page (speed)",
              "Tracking & analytical integration (Analytics, Pixel, GTM)",
              "Professional persuasive copywriting",
            ]
          },
          {
            name: "Promo",
            price: "699",
            isPromo: true,
            target: lang === 'fr' ? "Offre valable jusqu'au 15/04/2026" : "Offer valid until 15/04/2026",
            features: lang === 'fr' ? [
              "Toutes les fonctionnalités du Pack Normal",
              "Prix réduit exceptionnel"
            ] : [
              "All features from Normal Pack",
              "Exceptional discounted price"
            ]
          }
        ]
      },
      {
        id: "webapp",
        title: lang === 'fr' ? "App Web" : "Web App",
        plans: [
          {
            name: "Pack Normal",
            price: lang === 'fr' ? "Sur mesure" : "Custom",
            isPromo: false,
            target: lang === 'fr' ? "Basé sur vos spécifications" : "Based on your exact specifications",
            features: lang === 'fr' ? [
              "Solutions logicielles sur mesure",
              "Fonctionnalités avancées",
            ] : [
              "Custom software solutions",
              "Advanced features",
            ]
          },
          {
            name: "Pack Plus",
            price: lang === 'fr' ? "Sur mesure" : "Custom",
            isPromo: false,
            target: lang === 'fr' ? "Applicatons complexes de bout en bout" : "Complex end to end application",
            features: lang === 'fr' ? [
              "Solutions logicielles sur mesure",
              "Fonctionnalités avancées",
              "Technologies de pointe",
            ] : [
              "Custom software solutions",
              "Advanced features",
              "Cutting edge tech stack",
            ]
          },
          {
            name: "Promo",
            price: lang === 'fr' ? "Sur mesure" : "Custom",
            isPromo: true,
            target: lang === 'fr' ? "Contactez-nous pour une offre spéciale" : "Contact us for a special offer",
            features: lang === 'fr' ? [
              "Évaluation gratuite de votre projet",
              "Réduction applicable sur devis"
            ] : [
              "Free evaluation of your project",
              "Discount applicable on quote"
            ]
          }
        ]
      },
      {
        id: "refonte",
        title: lang === 'fr' ? "Refonte Site/App" : "Website/App Redesign",
        plans: [
          {
            name: "Pack Normal",
            price: lang === 'fr' ? "Selon besoin" : "Based on needs",
            isPromo: false,
            target: lang === 'fr' ? "Amélioration existante" : "Existing technical improvement",
            features: lang === 'fr' ? [
              "Amélioration de votre actif",
              "Mise à niveau UI/UX",
            ] : [
              "Improvement of your asset",
              "UI/UX Upgrade",
            ]
          },
          {
            name: "Pack Plus",
            price: lang === 'fr' ? "Selon besoin" : "Based on needs",
            isPromo: false,
            target: lang === 'fr' ? "Refonte complète" : "Complete redesign",
            features: lang === 'fr' ? [
              "Refonte complète de l'actif",
              "Mise à niveau UI/UX",
              "Fonctionnalités étendues",
            ] : [
              "Complete redesign of asset",
              "UI/UX Upgrade",
              "Extended functionality"
            ]
          },
          {
            name: "Promo",
            price: lang === 'fr' ? "Selon besoin" : "Based on needs",
            isPromo: true,
            target: lang === 'fr' ? "Contactez-nous pour une offre spéciale" : "Contact us for a special offer",
            features: lang === 'fr' ? [
              "Évaluation gratuite",
              "Réduction applicable sur devis"
            ] : [
              "Free audit",
              "Discount applicable on quote"
            ]
          }
        ]
      }
    ],
    marketing: [
      {
        title: lang === 'fr' ? "Campagnes Ads & Performance" : "Ads Campaigns & Performance",
        plans: [
          {
            name: "Pack Normal",
            price: lang === 'fr' ? "Selon l'audience" : "Based on audience",
            isPromo: false,
            target: lang === 'fr' ? "Pour démarrer votre acquisition client" : "To start your client acquisition",
            features: lang === 'fr' ? [
              "Configuration de la campagne",
              "Création et gestion de vos annonces de base",
              "Ciblage d'une audience spécifique",
              "Rapports de performance (Mensuel)"
            ] : [
              "Campaign setup",
              "Basic ads creation & management",
              "Specific audience targeting",
              "Performance reports (Monthly)"
            ]
          },
          {
            name: "Pack Plus",
            price: lang === 'fr' ? "Selon l'audience" : "Based on audience",
            isPromo: false,
            target: lang === 'fr' ? "Stratégie avancée et budget conséquent" : "Advanced strategy and larger budget",
            features: lang === 'fr' ? [
              "Toutes les fonctionnalités du Pack Normal",
              "Stratégie multicanale (Retargeting, A/B testing)",
              "Ciblage d'audiences larges et similaires",
              "Rapports détaillés (Hebdomadaire/Temps réel)"
            ] : [
              "All features from Normal Pack",
              "Multi-channel strategy (Retargeting, A/B testing)",
              "Broad and lookalike audience targeting",
              "Detailed reports (Weekly/Real-time)"
            ]
          },
          {
            name: "Promo",
            price: lang === 'fr' ? "Selon l'audience" : "Based on audience",
            isPromo: true,
            target: lang === 'fr' ? "Offre spéciale jusqu'au 15/04/2026" : "Special offer until 15/04/2026",
            features: lang === 'fr' ? [
              "Frais de gestion réduits",
              "Audit gratuit de vos campagnes actuelles"
            ] : [
              "Reduced management fees",
              "Free audit of your current campaigns"
            ]
          }
        ]
      }
    ],
    social: [
      {
        title: lang === 'fr' ? "Gestion des Réseaux Sociaux" : "Social Media Management",
        plans: [
          {
            name: "Pack Normal",
            prefix: lang === 'fr' ? "À partir de" : "Starting from",
            price: "1 299",
            isPromo: false,
            target: lang === 'fr' ? "Débutant / Freelance" : "Beginner / Freelance",
            features: lang === 'fr' ? [
              "6–8 posts simples",
              "Design basique",
              "Gestion communautaire de base"
            ] : [
              "6-8 simple posts",
              "Basic design",
              "Basic community management"
            ]
          },
          {
            name: "Pack Plus",
            prefix: lang === 'fr' ? "À partir de" : "Starting from",
            price: "2 899",
            isPromo: false,
            target: lang === 'fr' ? "Agence intermédiaire" : "Intermediate Agency",
            features: lang === 'fr' ? [
              "Stratégie sociale complète",
              "Design professionnel",
              "Gestion communautaire intermédiaire"
            ] : [
              "Complete social strategy",
              "Professional design",
              "Intermediate community management"
            ]
          },
          {
            name: "Pack Premium",
            price: "6 799",
            isPromo: false,
            target: lang === 'fr' ? "Agence premium" : "Premium Agency",
            features: lang === 'fr' ? [
              "Contenu créatif très qualitatif",
              "Montage de vidéos (Reels, TikToks)",
              "Reporting avancé",
              "Stratégie omnicanale"
            ] : [
              "High quality creative content",
              "Video editing (Reels, TikToks)",
              "Advanced reporting",
              "Omnichannel strategy"
            ]
          }
        ]
      }
    ],
    design: [
      {
        title: lang === 'fr' ? "Design & Identité Visuelle" : "Design & Visual Identity",
        plans: [
          {
            name: "Pack Normal",
            price: lang === 'fr' ? "Selon besoin" : "Based on needs",
            isPromo: false,
            target: lang === 'fr' ? "Créations graphiques ponctuelles" : "One-off graphic creations",
            features: lang === 'fr' ? [
              "Évaluation de vos besoins",
              "Création graphique sur mesure",
              "Livrables aux formats standard"
            ] : [
              "Needs assessment",
              "Custom graphic creation",
              "Deliverables in standard formats"
            ]
          },
          {
            name: "Pack Plus",
            price: lang === 'fr' ? "Selon besoin" : "Based on needs",
            isPromo: false,
            target: lang === 'fr' ? "Identité complète et branding" : "Complete brand identity",
            features: lang === 'fr' ? [
              "Évaluation approfondie",
              "Création d'identité visuelle complète",
              "Charte graphique et déclinaisons"
            ] : [
              "In-depth assessment",
              "Complete visual identity creation",
              "Brand guidelines and variations"
            ]
          },
          {
            name: "Promo",
            price: lang === 'fr' ? "Selon besoin" : "Based on needs",
            isPromo: true,
            target: lang === 'fr' ? "Offre personnalisée" : "Custom offer",
            features: lang === 'fr' ? [
              "Évaluation gratuite",
              "Devis avec réduction applicable"
            ] : [
              "Free assessment",
              "Quote with applicable discount"
            ]
          }
        ]
      }
    ],
    content: [
      {
        title: lang === 'fr' ? "Filmmaking & Création de Contenu" : "Filmmaking & Content Creation",
        plans: [
          {
            name: "Pack Normal",
            price: "2 999",
            isPromo: false,
            target: lang === 'fr' ? "Pour des vidéos simples et efficaces" : "For simple and effective videos",
            features: lang === 'fr' ? [
              "Filmmaking (tournage)",
              "Montage vidéo",
              "Livraison qualité normale",
              "Adapté pour les réseaux sociaux"
            ] : [
              "Filmmaking (shooting)",
              "Video editing",
              "Standard quality delivery",
              "Adapted for social media"
            ]
          },
          {
            name: "Pack Plus",
            price: "4 999",
            isPromo: false,
            target: lang === 'fr' ? "Pour des productions cinématographiques" : "For cinematic productions",
            features: lang === 'fr' ? [
              "Toutes les fonctionnalités du Pack Normal",
              "Tournage et montage haute qualité",
              "Étalonnage colorimétrique (Color Grading)",
              "Conception sonore (Sound Design) poussée",
              "Format Cinéma / Premium"
            ] : [
              "All features from Normal Pack",
              "High quality shooting and editing",
              "Color Grading",
              "Advanced Sound Design",
              "Cinema / Premium format"
            ]
          },
          {
            name: "Promo",
            price: "2 099",
            isPromo: true,
            target: lang === 'fr' ? "Offre spéciale jusqu'au 15/04/2026" : "Special offer until 15/04/2026",
            features: lang === 'fr' ? [
              "Toutes les fonctionnalités du Pack Normal",
              "Réduction exceptionnelle"
            ] : [
              "All features from Normal Pack",
              "Exceptional discount"
            ]
          }
        ]
      }
    ]
  };

  // Transform API data to match current format
  const transformApiDataToPricingFormat = (apiPacks: any[], language: string) => {
    const grouped: Record<string, any[]> = {
      web: [],
      marketing: [],
      social: [],
      design: [],
      content: []
    };

    // Helper function to format price as integer
    const formatPrice = (price: any): string => {
      if (!price) return '';
      const numPrice = typeof price === 'string' ? parseFloat(price) : price;
      if (isNaN(numPrice)) return String(price);
      // Convert to integer and format with spaces for thousands
      return Math.round(numPrice).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    };

    apiPacks.forEach(pack => {
      const category = pack.serviceCategory;
      
      const transformed = {
        id: pack.webType || pack.id,
        title: pack.title[language],
        plans: pack.plans.map((plan: any) => ({
          name: plan.name,
          price: plan.isPromo && plan.promoPrice 
            ? formatPrice(plan.promoPrice)
            : plan.originalPrice 
              ? formatPrice(plan.originalPrice)
              : plan.price.replace(/\s/g, ' '),
          originalPrice: plan.originalPrice 
            ? formatPrice(plan.originalPrice)
            : null,
          promoPrice: plan.promoPrice 
            ? formatPrice(plan.promoPrice)
            : null,
          prefix: plan.prefix,
          isPromo: plan.isPromo,
          target: plan.target[language],
          features: plan.features[language]
        }))
      };

      if (grouped[category]) {
        grouped[category].push(transformed);
      }
    });

    return grouped;
  };

  // Get banner content from API or use default
  const getBannerContent = (banners: any[], language: string) => {
    if (!banners || banners.length === 0 || useMock) {
      return {
        message: language === 'fr' ? "Célébrez votre croissance" : "Celebrate your growth",
        highlight: "-40% sur les Packs Normal",
        endDate: "2026-04-15T23:59:59Z",
        styling: {
          backgroundColor: "#000000",
          textColor: "#ffffff",
          highlightColor: "#fbbf24"
        }
      };
    }

    const banner = banners[0];
    return {
      message: banner.content[language].message,
      highlight: banner.content[language].highlight,
      endDate: banner.schedule.endDate,
      styling: banner.styling
    };
  };

  // Use API data if available, fallback to hardcoded
  const finalPricingData = useMock || isLoading
    ? pricingData
    : transformApiDataToPricingFormat(apiPacks, lang);

  const bannerContent = getBannerContent(apiBanners, lang);

  const activeData = (finalPricingData[activeFilter] || []).filter(service => {
    if (activeFilter === "web") return service.id === activeWebType;
    return true;
  });

  return (
    <section id="pricing" className="py-20 md:py-24 lg:py-32 bg-neutral-950 text-white relative border-t border-white/5 overflow-hidden scroll-mt-20">
      {/* Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] rounded-full bg-white/[0.025] blur-[120px] pointer-events-none" />

      <div className="container px-4 md:px-6 max-w-7xl mx-auto space-y-10 md:space-y-14 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-gray-300 font-medium text-xs tracking-widest uppercase">
            {t('nav.pricing')}
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-tight">
              {t('pricing.title')} <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600">{t('pricing.titleAccent')}</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-sm leading-relaxed">
              {t('pricing.desc')}
            </p>
          </div>
        </motion.div>

        {/* Promo Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative group block"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 rounded-[2rem] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000" />
          
          <div className="relative bg-neutral-900/50 backdrop-blur-2xl border border-white/10 rounded-2xl md:rounded-[2rem] p-4 md:p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-[80px] translate-x-1/2 translate-y-1/2 pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 lg:gap-8 z-10 text-center md:text-left">
              <div className="relative">
                <div className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(245,158,11,0.3)] rotate-3 group-hover:rotate-0 transition-transform duration-500 bg-neutral-800 border border-white/10">
                  <img src="/premium_promo_icon.png" alt="Premium Promo Icon" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -top-1 -right-1 md:-top-2 md:-right-2 w-5 h-5 md:w-6 md:h-6 rounded-full bg-white flex items-center justify-center animate-bounce">
                  <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-amber-500" />
                </div>
              </div>

              <div className="space-y-1.5 md:space-y-2">
                <div className="flex items-center justify-center md:justify-start gap-2 md:gap-3 flex-wrap">
                  <span className="px-2.5 md:px-3 py-0.5 md:py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[9px] md:text-[10px] font-black uppercase tracking-[0.15em] md:tracking-[0.2em]">
                    {lang === 'fr' ? "Offre Limitée" : "Limited Offer"}
                  </span>
                  <div className="flex items-center gap-1 md:gap-1.5 text-gray-500 text-[9px] md:text-[10px] font-bold uppercase tracking-wider md:tracking-widest">
                    <Clock size={10} className="md:w-3 md:h-3" />
                    <span>Expire bientôt</span>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl lg:text-3xl font-black text-white tracking-tight leading-tight">
                  {bannerContent.message}
                  <span 
                    className="ml-1.5 md:ml-2 block sm:inline mt-1 sm:mt-0"
                    style={{ color: bannerContent.styling.highlightColor }}
                  >
                    {bannerContent.highlight}
                  </span>
                </h3>
                <p className="text-gray-400 text-xs md:text-sm lg:text-base max-w-xl leading-relaxed">
                  {lang === 'fr' 
                    ? "Profitez de nos tarifs promotionnels exceptionnels pour digitaliser votre business avant le" 
                    : "Take advantage of our exceptional promotional rates to digitize your business before"} 
                  <strong className="text-white ml-1 md:ml-1.5 font-bold underline decoration-amber-500/50 underline-offset-2 md:underline-offset-4">
                    {format(new Date(bannerContent.endDate), 'dd/MM/yyyy')}
                  </strong>.
                </p>
              </div>
            </div>

            <div className="z-10 w-full md:w-auto">
              <div className="bg-white/5 border border-white/10 rounded-xl md:rounded-2xl p-3 md:p-4 flex items-center justify-center gap-3 md:gap-4 group/timer transition-colors hover:bg-white/10">
                <div className="text-center">
                  <span className="block text-xl md:text-2xl font-black text-white tabular-nums">
                    {format(new Date(bannerContent.endDate), 'dd')}
                  </span>
                  <span className="text-[9px] md:text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                    {format(new Date(bannerContent.endDate), 'MMM')}
                  </span>
                </div>
                <div className="h-6 md:h-8 w-px bg-white/10" />
                <div className="text-center">
                  <span className="block text-xl md:text-2xl font-black text-white tabular-nums">
                    {format(new Date(bannerContent.endDate), 'yyyy')}
                  </span>
                  <span className="text-[9px] md:text-[10px] text-gray-500 font-bold uppercase tracking-widest">Date limite</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filter tabs - Horizontal scroll on mobile */}
        <div className="relative -mx-6 md:mx-0">
          <div className="overflow-x-auto scrollbar-hide px-6 md:px-0">
            <div className="flex md:flex-wrap gap-2 w-max md:w-auto">
              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-4 md:px-5 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-bold tracking-wide transition-all duration-300 whitespace-nowrap ${
                    activeFilter === cat.id
                      ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)] scale-105"
                      : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Pricing Content */}
        <div className="space-y-6">
          {/* Loading State */}
          {isLoading && !useMock && (
            <div className="text-center py-12">
              <div className="inline-block w-8 h-8 border-4 border-white/20 border-t-white rounded-full animate-spin" />
              <p className="text-gray-400 mt-4">
                {lang === 'fr' ? 'Chargement des tarifs...' : 'Loading pricing...'}
              </p>
            </div>
          )}

          {/* Pricing Content */}
          {!isLoading && (
            <>
              <AnimatePresence mode="wait">
                {activeFilter === "web" && (
                  <motion.div
                    key="web-dropdown"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col sm:flex-row sm:items-center gap-3 bg-neutral-900/50 border border-white/5 p-2 pr-4 rounded-2xl w-fit mb-4"
                  >
                    <div className="bg-white/5 px-4 py-2 rounded-xl text-gray-300 text-sm font-medium">
                      {lang === 'fr' ? "Type de site" : "Website Type"}
                    </div>
                    <div className="relative min-w-[240px]">
                      <select
                        value={activeWebType}
                        onChange={(e) => setActiveWebType(e.target.value)}
                        className="w-full appearance-none bg-black/50 hover:bg-black/80 border border-white/10 text-white font-medium py-2.5 pl-4 pr-10 rounded-xl focus:outline-none focus:border-white/30 transition-all cursor-pointer"
                      >
                        <option value="vitrine">{lang === 'fr' ? "Site Vitrine (Présentation)" : "Showcase Website (Presentation)"}</option>
                        <option value="ecommerce">{lang === 'fr' ? "Site E-commerce (Boutique)" : "E-commerce Website (Store)"}</option>
                        <option value="landing">{lang === 'fr' ? "Landing Page" : "Landing Page"}</option>
                        <option value="webapp">{lang === 'fr' ? "App Web" : "Web App"}</option>
                    <option value="refonte">{lang === 'fr' ? "Refonte Site/App" : "Website/App Redesign"}</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {activeData.length > 0 ? (
              activeData.map((service, sIndex) => (
                <motion.div 
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: sIndex * 0.1 }}
                  className="space-y-8"
                >
                  <div className="flex items-center gap-4">
                    <h3 className="text-3xl font-black text-white">{service.title}</h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                  </div>

                  <div className={`
                    hidden md:grid gap-6 lg:gap-8 
                    ${service.plans.length === 1 
                      ? 'grid-cols-1 max-w-md mx-auto' 
                      : service.plans.length === 2 
                        ? 'grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto' 
                        : 'grid-cols-1 md:grid-cols-3'
                    }
                  `}>
                    {service.plans.map((plan: any, pIndex: number) => (
                      <div 
                        key={plan.name}
                        className={`relative rounded-3xl p-8 flex flex-col h-full border ${
                          plan.isPromo 
                            ? "bg-gradient-to-b from-amber-500/10 to-neutral-900 border-amber-500/40 shadow-[0_0_40px_rgba(245,158,11,0.1)]" 
                            : "bg-neutral-900 border-white/10"
                        } transition-all hover:-translate-y-2 hover:border-white/30`}
                      >
                        {plan.isPromo && (
                          <div className="absolute top-0 right-8 -translate-y-1/2 bg-gradient-to-r from-amber-400 to-orange-500 text-black text-xs font-black uppercase tracking-wider py-1.5 px-4 rounded-full shadow-lg flex items-center gap-1.5">
                            <Clock size={12} />
                            Jusqu'au 15/04/2026
                          </div>
                        )}

                        <div className="mb-6 mt-2">
                          <h4 className={`text-xl font-black mb-2 ${plan.isPromo ? "text-amber-400" : plan.name === "Pack Plus" ? "text-blue-400" : "text-white"}`}>
                            {plan.name}
                          </h4>
                          <p className="text-sm text-gray-400 min-h-[40px]">
                            {plan.target}
                          </p>
                        </div>

                        <div className="mb-8">
                          <div className="flex items-end gap-1.5 mb-1">
                            {plan.prefix && (
                              <span className="text-sm font-medium text-gray-500 mb-2 mr-1">{plan.prefix}</span>
                            )}
                            {isNaN(Number(plan.price.replace(/\s/g, ''))) ? (
                              <span className="text-3xl lg:text-4xl font-black text-white">{plan.price}</span>
                            ) : (
                              <>
                                <span className="text-4xl lg:text-5xl font-black text-white">{plan.price}</span>
                                <span className="text-lg text-gray-500 font-medium pb-1 pb-1.5">DH</span>
                              </>
                            )}
                          </div>
                          {plan.isPromo && plan.originalPrice && plan.promoPrice && (
                            <div className="text-sm text-gray-500 line-through">
                              {plan.originalPrice} DH
                            </div>
                          )}
                        </div>

                        <div className="flex-1">
                          <p className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">
                            {lang === 'fr' ? "Inclus dans ce pack:" : "Included in this pack:"}
                          </p>
                          <ul className="space-y-4">
                            {plan.features.map((feature: string, fIdx: number) => (
                              <li key={fIdx} className="flex items-start gap-3">
                                <div className={`mt-0.5 rounded-full p-0.5 min-w-fit flex-shrink-0 ${plan.isPromo ? "bg-amber-500/20 text-amber-400" : "bg-white/10 text-white"}`}>
                                  <Check size={14} strokeWidth={3} />
                                </div>
                                <span className="text-sm text-gray-300 leading-snug">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/5">
                          <button className={`w-full py-3.5 rounded-xl font-bold transition-all ${
                            plan.isPromo 
                              ? "bg-amber-500 hover:bg-amber-400 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)]" 
                              : plan.name === "Pack Plus"
                                ? "bg-white hover:bg-gray-200 text-black"
                                : "bg-white/10 hover:bg-white/20 text-white"
                          }`}>
                            {lang === 'fr' ? "Choisir ce pack" : "Choose this pack"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mobile: Card-by-card carousel with snap scroll */}
                  <div className="md:hidden -mx-6">
                    <div 
                      className="overflow-x-auto scrollbar-hide px-6 pb-2 snap-x snap-mandatory scroll-smooth"
                      style={{ scrollPaddingLeft: '24px' }}
                    >
                      <div className="flex gap-6 w-max">
                        {service.plans.map((plan: any, pIndex: number) => (
                          <div 
                            key={plan.name}
                            className={`relative rounded-3xl p-7 flex flex-col flex-shrink-0 border snap-center snap-always ${
                              plan.isPromo 
                                ? "bg-gradient-to-b from-amber-500/10 to-neutral-900 border-amber-500/40 shadow-[0_0_40px_rgba(245,158,11,0.1)]" 
                                : "bg-neutral-900 border-white/10"
                            }`}
                            style={{ width: 'calc(100vw - 48px)', minHeight: '520px' }}
                          >
                            {plan.isPromo && (
                              <div className="absolute top-0 right-6 -translate-y-1/2 bg-gradient-to-r from-amber-400 to-orange-500 text-black text-[10px] font-black uppercase tracking-wider py-1.5 px-3 rounded-full shadow-lg flex items-center gap-1">
                                <Clock size={10} />
                                <span>Jusqu'au 15/04</span>
                              </div>
                            )}

                            <div className="mb-5 mt-2">
                              <h4 className={`text-xl font-black mb-2 ${plan.isPromo ? "text-amber-400" : plan.name === "Pack Plus" ? "text-blue-400" : "text-white"}`}>
                                {plan.name}
                              </h4>
                              <p className="text-sm text-gray-400 min-h-[40px]">
                                {plan.target}
                              </p>
                            </div>

                            <div className="mb-6">
                              <div className="flex items-end gap-1.5 mb-1">
                                {plan.prefix && (
                                  <span className="text-sm font-medium text-gray-500 mb-2 mr-1">{plan.prefix}</span>
                                )}
                                {isNaN(Number(plan.price.replace(/\s/g, ''))) ? (
                                  <span className="text-3xl font-black text-white">{plan.price}</span>
                                ) : (
                                  <>
                                    <span className="text-4xl font-black text-white">{plan.price}</span>
                                    <span className="text-base text-gray-500 font-medium pb-1">DH</span>
                                  </>
                                )}
                              </div>
                              {plan.isPromo && plan.originalPrice && plan.promoPrice && (
                                <div className="text-sm text-gray-500 line-through">
                                  {plan.originalPrice} DH
                                </div>
                              )}
                            </div>

                            <div className="flex-1">
                              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
                                {lang === 'fr' ? "Inclus:" : "Included:"}
                              </p>
                              <ul className="space-y-3">
                                {plan.features.map((feature: string, fIdx: number) => (
                                  <li key={fIdx} className="flex items-start gap-2.5">
                                    <div className={`mt-0.5 rounded-full p-0.5 min-w-fit flex-shrink-0 ${plan.isPromo ? "bg-amber-500/20 text-amber-400" : "bg-white/10 text-white"}`}>
                                      <Check size={13} strokeWidth={3} />
                                    </div>
                                    <span className="text-sm text-gray-300 leading-snug">{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="mt-7 pt-6 border-t border-white/5">
                              <button className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all active:scale-95 ${
                                plan.isPromo 
                                  ? "bg-amber-500 active:bg-amber-400 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)]" 
                                  : plan.name === "Pack Plus"
                                    ? "bg-white active:bg-gray-200 text-black"
                                    : "bg-white/10 active:bg-white/20 text-white"
                              }`}>
                                {lang === 'fr' ? "Choisir" : "Choose"}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Active pagination dots */}
                    <div className="flex justify-center gap-2 mt-6">
                      {service.plans.map((_: any, idx: number) => (
                        <div 
                          key={idx} 
                          className="w-2 h-2 rounded-full bg-white/30 transition-all"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-20 text-center"
              >
                <p className="text-2xl font-medium text-gray-500">
                  {lang === 'fr' ? "Détails de tarification à venir..." : "Pricing details coming soon..."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
            </>
          )}
        </div>

        {/* Plan Recommender - Bottom */}
        <div className="flex flex-col items-center gap-6 py-4 mt-12 border-t border-white/5 pt-12">
          <PlanRecommender />
        </div>

        <p className="text-center text-gray-600 text-sm">
          {lang === 'fr' ? 'Prix en Dirhams Marocains (MAD) HT. Offres personnalisées disponibles sur demande.' : 'Prices in Moroccan Dirhams (MAD) excl. tax. Custom offers available on request.'}
        </p>
      </div>
    </section>
  );
}
