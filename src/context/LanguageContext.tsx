"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<Language, any> = {
  fr: {
    nav: {
      home: "Accueil",
      services: "Services",
      portfolio: "Portfolio",
      pricing: "Tarifs",
      blog: "Blog",
      about: "À Propos",
      faq: "FAQ",
      contact: "Contact",
      talk: "Parlons-en"
    },
    hero: {
      badge: "Agence Web Casablanca • Agence Digitale Maroc",
      title: "Élevez votre entreprise,",
      titleAccent: "Au-delà des limites.",
      seoSubtitle: "Agence Web & Création Site Web Casablanca — Agence Digitale Maroc",
      description: "BLJ Services — votre agence web à Casablanca et agence digitale au Maroc. Spécialisés en création site web Casablanca, e-commerce, marketing digital et branding, nous transformons votre présence en ligne en véritable levier de croissance.",
      cta_explorer: "Explorer Services",
      cta_talk: "Parlons-en",
      hover_reveal: "Survoler pour révéler",
      core_principle: "Nos Principes\nFondamentaux",
      principles: {
        creativity: { title: "Créativité", desc: "Des stratégies uniques pour démarquer votre marque." },
        results: { title: "Résultats", desc: "Chaque action est conçue pour générer des ventes." },
        trust: { title: "Confiance", desc: "Transparence et relations solides avec nos clients." },
        innovation: { title: "Innovation", desc: "Dernières technologies pour faire évoluer votre business." },
        simplicity: { title: "Simplicité", desc: "Stratégies claires pour atteindre vos objectifs." }
      },
      marquee: "ÉCOSYSTÈME WEB SUR-MESURE  •  ACCÉLÉRATEUR DE CROISSANCE  •  GESTION DE PRÉSENCE DIGITALE  •  DESIGN D'IMPACT  •  PRODUCTION DE CONTENU PREMIUM  •  "
    },
    services: {
      tabs: {
        all: "Tous les services",
        web: "Développement Web",
        marketing: "Marketing Digital",
        social: "Réseaux Sociaux",
        design: "Design Graphique",
        content: "Création de Contenu"
      },
      title: "Ce que nous",
      titleAccent: "faisons.",
      web: {
        title: "Développement Web",
        desc: "Solutions sur mesure alliant esthétique premium et performance technique."
      },
      marketing: {
        title: "Marketing Digital",
        desc: "Stratégies d'acquisition data-driven pour maximiser votre présence en ligne."
      },
      social: {
        title: "Gestion Réseaux Sociaux",
        desc: "Création de communautés engagées et gestion d'image de marque."
      },
      design: {
        title: "Design Graphique",
        desc: "Identités visuelles marquantes qui traduisent votre vision unique."
      },
      content: {
        title: "Création de Contenu",
        desc: "Contenu visuel et rédactionnel haute performance pour vos plateformes."
      }
    },
    portfolio: {
      title: "Projets",
      titleAccent: "Sélectionnés.",
      filter: {
        all: "Tout",
        website: "Site Web",
        ecommerce: "Site e-commerce",
        app: "Applications",
        other: "Autres"
      },
      page: {
        badge: "Notre Portfolio",
        title: "Nos Réalisations",
        titleAccent: "Digitales.",
        subtitle: "Découvrez les projets qui ont transformé la présence digitale de nos clients.",
        empty: "Aucun projet dans cette catégorie",
        resultCount: "résultats",
        cta: {
          title: "Vous avez un projet ?",
          subtitle: "Transformons votre vision en une expérience digitale mémorable."
        }
      },
      viewAll: "Voir tous les projets"
    },
    pricing: {
      title: "Investissez dans",
      titleAccent: "votre succès.",
      desc: "Comparez nos offres service par service. Des prix clairs, sans surprise.",
      compare_btn: "Choisir mon pack",
      help_btn: "Trouver ma solution",
      help_cta: "Trouver ma solution",
      help_desc: "Orientation Stratégique",
      help_title: "Pas certain du pack à choisir ?",
      help_p: "Notre algorithme d'analyse identifie la solution la plus adaptée à vos objectifs business en 60 secondes.",
      help_q: "Besoin d'orientation ?",
      help_q_desc: "Répondez à 5 questions rapides et nous vous recommanderons le pack qui correspond parfaitement à vos besoins et vos objectifs.",
      help_start: "Démarrer le questionnaire",
      recommender: {
        questions: [
          {
            text: "Quel est votre objectif principal actuellement ?",
            options: ["Créer une présence digitale de base", "Accélérer ma croissance et mes ventes", "Dominer mon marché avec une stratégie premium"]
          },
          {
            text: "Quel type de site web vous intéresse ?",
            options: ["Site vitrine simple (présentation)", "Site web complet avec blog et SEO", "Boutique E-commerce (Vente en ligne)"]
          },
          {
            text: "Quelle fréquence de publication souhaitez-vous sur les réseaux sociaux ?",
            options: ["2 à 3 fois par semaine", "Quotidienne (5 posts/semaine)", "Intensive (Story + Reels + Feed illimité)"]
          },
          {
            text: "Avez-vous prévu un budget pour de la publicité payante (Ads) ?",
            options: ["Non, je privilégie le naturel", "Oui, un budget modéré (Meta / TikTok)", "Oui, un investissement stratégique important"]
          },
          {
            text: "De quel type de contenu avez-vous le plus besoin ?",
            options: ["Design graphique de base", "Montage Reels et vidéos dynamiques", "Shooting professionnel (Photo/Vidéo)"]
          }
        ],
        results: {
          recommended: "Pack recommandé",
          choose: "Choisir le pack",
          restart: "Recommencer"
        }
      },
      currency: "MAD/mois"
    },
    about: {
      title: "Nous redéfinissons le",
      titleAccent: "futur digital.",
      stats: {
        projects: "Projets",
        satisfaction: "Satisfaction",
        location: "#1 Casablanca"
      }
    },
    contact: {
      title: "Démarrons",
      titleAccent: "l'aventure.",
      desc: "Prêt à transformer votre vision en réalité ? Notre équipe est prête à vous accompagner.",
      btn: "Envoyer ma demande"
    },
    footer: {
      description: "Nous sommes une agence digitale créative dédiée à l'élévation des marques à travers un design de pointe et un marketing stratégique.",
      services_title: "Services",
      connect_title: "Réseaux"
    }
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      portfolio: "Portfolio",
      pricing: "Pricing",
      blog: "Blog",
      about: "About",
      faq: "FAQ",
      contact: "Contact",
      talk: "Let's Talk"
    },
    hero: {
      badge: "Web Agency Casablanca • Digital Agency Morocco",
      title: "Elevate Your Business,",
      titleAccent: "Beyond Limits.",
      seoSubtitle: "Web Agency & Website Creation Casablanca — Digital Agency Morocco",
      description: "BLJ Services — your web agency in Casablanca and digital agency in Morocco. Specialized in website creation, e-commerce, digital marketing, and branding, we turn your online presence into measurable growth.",
      cta_explorer: "Explore Services",
      cta_talk: "Let's Talk",
      hover_reveal: "Hover to Reveal",
      core_principle: "Our Core\nPrinciples",
      principles: {
        creativity: { title: "Creativity", desc: "Unique strategies to make your brand stand out." },
        results: { title: "Results", desc: "Every action is designed to generate sales." },
        trust: { title: "Trust", desc: "Transparency and strong relationships with our clients." },
        innovation: { title: "Innovation", desc: "Latest technologies to evolve your business." },
        simplicity: { title: "Simplicity", desc: "Clear strategies to reach your goals quickly." }
      },
      marquee: "CUSTOM WEB ECOSYSTEM  •  GROWTH ACCELERATOR  •  DIGITAL PRESENCE MANAGEMENT  •  IMPACTFUL DESIGN  •  PREMIUM CONTENT PRODUCTION  •  "
    },
    services: {
      tabs: {
        all: "All Services",
        web: "Web Development",
        marketing: "Digital Marketing",
        social: "Social Media",
        design: "Graphic Design",
        content: "Content Creation"
      },
      title: "What we",
      titleAccent: "do.",
      web: {
        title: "Web Development",
        desc: "Custom solutions combining premium aesthetics and technical performance."
      },
      marketing: {
        title: "Digital Marketing",
        desc: "Data-driven acquisition strategies to maximize your online presence."
      },
      social: {
        title: "Social Media Management",
        desc: "Creating engaged communities and managing brand image."
      },
      design: {
        title: "Graphic Design",
        desc: "Striking visual identities that translate your unique vision."
      },
      content: {
        title: "Content Creation",
        desc: "High-performance visual and editorial content for your platforms."
      }
    },
    portfolio: {
      title: "Selected",
      titleAccent: "Projects.",
      filter: {
        all: "All",
        website: "Website",
        ecommerce: "E-commerce Site",
        app: "Applications",
        other: "Other"
      },
      page: {
        badge: "Our Portfolio",
        title: "Our Work",
        titleAccent: "Showcased.",
        subtitle: "Discover the projects that transformed our clients' digital presence.",
        empty: "No projects in this category",
        resultCount: "results",
        cta: {
          title: "Have a project in mind?",
          subtitle: "Let's turn your vision into a memorable digital experience."
        }
      },
      viewAll: "View all projects"
    },
    pricing: {
      title: "Invest in",
      titleAccent: "your success.",
      desc: "Compare our offers service by service. Clear prices, no surprises.",
      compare_btn: "Choose my pack",
      help_btn: "Find my solution",
      help_cta: "Find my solution",
      help_desc: "Strategic Orientation",
      help_title: "Not sure which pack to choose?",
      help_p: "Our analysis algorithm identifies the most suitable solution for your business goals in 60 seconds.",
      help_q: "Need guidance?",
      help_q_desc: "Answer 5 quick questions and we will recommend the pack that perfectly matches your needs and goals.",
      help_start: "Start questionnaire",
      recommender: {
        questions: [
          {
            text: "What is your main objective currently?",
            options: ["Create a basic digital presence", "Accelerate my growth and sales", "Dominate my market with a premium strategy"]
          },
          {
            text: "What type of website are you interested in?",
            options: ["Simple showcase site (presentation)", "Full website with blog and SEO", "E-commerce Store (Online Sales)"]
          },
          {
            text: "How often do you want to post on social media?",
            options: ["2 to 3 times per week", "Daily (5 posts/week)", "Intense (Story + Reels + Unlimited Feed)"]
          },
          {
            text: "Have you planned a budget for paid advertising (Ads)?",
            options: ["No, I prefer organic", "Yes, a moderate budget (Meta / TikTok)", "Yes, a significant strategic investment"]
          },
          {
            text: "What type of content do you need most?",
            options: ["Basic graphic design", "Reels editing and dynamic videos", "Professional shooting (Photo/Video)"]
          }
        ],
        results: {
          recommended: "Recommended Pack",
          choose: "Choose the pack",
          restart: "Restart"
        }
      },
      currency: "MAD/month"
    },
    about: {
      title: "We are redefining the",
      titleAccent: "digital future.",
      stats: {
        projects: "Projects",
        satisfaction: "Satisfaction",
        location: "#1 Casablanca"
      }
    },
    contact: {
      title: "Let's start the",
      titleAccent: "journey.",
      desc: "Ready to turn your vision into reality? Our team is ready to support you.",
      btn: "Send my request"
    },
    footer: {
      description: "We are a creative digital agency dedicated to elevating brands through cutting-edge design and strategic marketing.",
      services_title: "Services",
      connect_title: "Connect"
    }
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('fr');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang) setLanguage(savedLang);
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (path: string) => {
    return path.split('.').reduce((obj, key) => obj?.[key], translations[language]) || path;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
