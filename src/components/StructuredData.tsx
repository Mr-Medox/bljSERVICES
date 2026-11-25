export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "BLJ Services",
    "alternateName": "BLJ Services — Agence Digitale Créative",
    "url": "https://bljservices.com",
    "logo": "https://bljservices.com/logo.png",
    "description": "BLJ Services est une agence digitale créative basée à Casablanca, Maroc. Nous sommes spécialisés en création de sites web sur mesure, marketing digital, gestion des réseaux sociaux, design graphique et production de contenu vidéo. Notre mission : transformer la présence digitale des entreprises marocaines avec des solutions performantes et un design premium.",
    "foundingLocation": {
      "@type": "Place",
      "name": "Casablanca, Maroc"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Casablanca"
      },
      {
        "@type": "Country",
        "name": "Maroc"
      }
    ],
    "sameAs": [
      "https://www.instagram.com/blj__services/",
      "https://www.facebook.com/profile.php?id=61578649290043",
      "https://www.linkedin.com/in/blj-services-2791893b8",
      "https://clutch.co/profile/blj-services",
      "https://www.sortlist.fr/agency/blj-services"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": ["French", "Arabic", "English"]
    },
    "knowsAbout": [
      "Création de sites web",
      "Développement web",
      "Marketing digital",
      "Gestion des réseaux sociaux",
      "Design graphique",
      "Identité visuelle",
      "Production de contenu vidéo",
      "SEO",
      "E-commerce",
      "Publicité digitale",
      "Branding",
      "Community management"
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "BLJ Services",
    "image": "https://bljservices.com/logo.png",
    "url": "https://bljservices.com",
    "description": "Agence digitale créative à Casablanca spécialisée en développement web, marketing digital, réseaux sociaux, design graphique et création de contenu. Nous aidons les entreprises marocaines à développer leur présence en ligne avec des solutions sur mesure.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Casablanca",
      "addressCountry": "MA"
    },
    "sameAs": [
      "https://g.page/r/CS3vt8XpRcBVEAI/review",
      "https://clutch.co/profile/blj-services",
      "https://www.sortlist.fr/agency/blj-services",
      "https://www.instagram.com/blj__services/",
      "https://www.facebook.com/profile.php?id=61578649290043"
    ],
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 33.5731,
      "longitude": -7.5898
    },
    "priceRange": "$$",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "4",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": [
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "hamza Le H"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Travail ultra professionnel du début à la fin. Planification parfaite, architecture technique et organisationnelle clean et carrée, et communication au top entre le client et l'équipe. Service 10/10."
      },
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Ahmed Saifeddine"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Superbe travail avec l'équipe BLJ Services !"
      },
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "J.Mohammed"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Superbe travail avec l'équipe BLJ Services !"
      },
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Achraf Lahrouchi"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Excellente agence digitale"
      }
    ],
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Services Digitaux BLJ",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Création de Site Web Vitrine",
            "description": "Création de sites web vitrines modernes et responsives avec design premium, SEO optimisé et hébergement inclus. À partir de 1 799 DH.",
            "areaServed": "Casablanca, Maroc",
            "provider": { "@type": "Organization", "name": "BLJ Services" }
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Création de Site E-commerce",
            "description": "Développement de boutiques en ligne professionnelles avec paiement intégré, gestion des commandes et design responsive. À partir de 2 799 DH.",
            "areaServed": "Casablanca, Maroc",
            "provider": { "@type": "Organization", "name": "BLJ Services" }
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Marketing Digital & Publicité",
            "description": "Campagnes publicitaires sur Meta, Google et TikTok. Stratégies d'acquisition data-driven avec ciblage précis et rapports de performance.",
            "areaServed": "Casablanca, Maroc",
            "provider": { "@type": "Organization", "name": "BLJ Services" }
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Gestion des Réseaux Sociaux",
            "description": "Community management, création de contenu, stratégie sociale et reporting. À partir de 1 299 DH/mois.",
            "areaServed": "Casablanca, Maroc",
            "provider": { "@type": "Organization", "name": "BLJ Services" }
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Design Graphique & Identité Visuelle",
            "description": "Création de logos, chartes graphiques, identités visuelles complètes et supports de communication pour entreprises.",
            "areaServed": "Casablanca, Maroc",
            "provider": { "@type": "Organization", "name": "BLJ Services" }
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Production de Contenu Vidéo",
            "description": "Tournage professionnel, montage vidéo, Reels, TikToks et production cinématographique. À partir de 2 999 DH.",
            "areaServed": "Casablanca, Maroc",
            "provider": { "@type": "Organization", "name": "BLJ Services" }
          }
        }
      ]
    }
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "BLJ Services",
    "alternateName": "BLJ Services Casablanca",
    "url": "https://bljservices.com",
    "inLanguage": ["fr", "en"],
    "description": "Agence digitale créative à Casablanca — Création de sites web, marketing digital, réseaux sociaux, design et production de contenu.",
    "publisher": {
      "@type": "Organization",
      "name": "BLJ Services"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://bljservices.com/blog?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  // AEO: Speakable Schema — tells voice assistants (Google Assistant, Siri, Alexa)
  // which sections of the page to read aloud as direct answers
  const speakableSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "BLJ Services — Agence Digitale Créative à Casablanca",
    "url": "https://bljservices.com",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["#faq", ".speakable-answer", "h1", "h2"]
    },
    "mainEntity": {
      "@type": "Organization",
      "name": "BLJ Services"
    }
  };

  // AEO: BreadcrumbList — helps Google show breadcrumb navigation in search results
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Accueil",
        "item": "https://bljservices.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://bljservices.com/#services"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Blog",
        "item": "https://bljservices.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "FAQ",
        "item": "https://bljservices.com/#faq"
      },
      {
        "@type": "ListItem",
        "position": 5,
        "name": "Contact",
        "item": "https://bljservices.com/#contact"
      }
    ]
  };

  // AEO: HowTo Schema — appears as rich snippet "How to create a website in Casablanca"
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "Comment créer un site web professionnel à Casablanca avec BLJ Services",
    "description": "Guide étape par étape pour créer votre site web professionnel à Casablanca, du brief initial à la mise en ligne, avec l'agence BLJ Services.",
    "totalTime": "P14D",
    "estimatedCost": {
      "@type": "MonetaryAmount",
      "currency": "MAD",
      "value": "1799"
    },
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Contactez BLJ Services pour un brief gratuit",
        "text": "Réservez un appel gratuit de 15 minutes via WhatsApp (+212 6 63 39 22 05) ou notre formulaire de contact pour discuter de vos objectifs, votre cible à Casablanca et le type de site souhaité.",
        "url": "https://bljservices.com/#contact"
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Validation de la maquette UI/UX",
        "text": "Notre équipe design conçoit une maquette visuelle moderne alignée avec votre identité de marque. Vous validez le rendu avant tout développement.",
        "url": "https://bljservices.com/services/creation-site-web-casablanca"
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Développement et intégration",
        "text": "Nous développons votre site en Next.js avec un design 100% responsive mobile-first, SEO local optimisé et bouton WhatsApp intégré.",
        "url": "https://bljservices.com/services/creation-site-web-casablanca"
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Mise en ligne et formation",
        "text": "Votre site est déployé sur votre nom de domaine avec hébergement sécurisé et SSL inclus. Vous recevez une formation complète pour gérer votre site en toute autonomie.",
        "url": "https://bljservices.com/#pricing"
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Combien coûte la création d'un site web à Casablanca ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Chez BLJ Services, la création d'un site web vitrine commence à partir de 1 799 DH. Un site e-commerce démarre à 2 799 DH. Les prix varient selon la complexité, le nombre de pages et les fonctionnalités souhaitées. Nous proposons des packs Normal et Plus pour chaque type de site, avec domaine et hébergement inclus pendant 12 mois."
        }
      },
      {
        "@type": "Question",
        "name": "Quelle est la meilleure agence digitale à Casablanca ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "BLJ Services est une agence digitale créative de référence à Casablanca, spécialisée dans la création de sites web sur mesure, le marketing digital, la gestion des réseaux sociaux, le design graphique et la production de contenu vidéo. Nous nous distinguons par notre approche premium, nos tarifs transparents et notre engagement envers les résultats concrets pour nos clients."
        }
      },
      {
        "@type": "Question",
        "name": "Quels services propose BLJ Services ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "BLJ Services propose 5 catégories de services digitaux : (1) Développement Web — sites vitrines, e-commerce, landing pages, applications web et refonte. (2) Marketing Digital — campagnes publicitaires Meta, Google, TikTok. (3) Gestion des Réseaux Sociaux — community management et stratégie sociale. (4) Design Graphique — logos, identité visuelle, charte graphique. (5) Production de Contenu — tournage vidéo professionnel, montage, Reels et TikToks."
        }
      },
      {
        "@type": "Question",
        "name": "Combien de temps faut-il pour créer un site web ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Le délai de création d'un site web chez BLJ Services varie selon le type de projet : une landing page prend généralement 3 à 5 jours, un site vitrine entre 1 et 3 semaines, et un site e-commerce entre 2 et 4 semaines. Les applications web sur mesure nécessitent un délai personnalisé selon la complexité."
        }
      },
      {
        "@type": "Question",
        "name": "BLJ Services travaille-t-il uniquement à Casablanca ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "BLJ Services est basé à Casablanca mais travaille avec des clients dans tout le Maroc et à l'international. Nos services digitaux sont accessibles à distance grâce à nos outils de collaboration en ligne et nos réunions sur Google Meet."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
    </>
  );
}
