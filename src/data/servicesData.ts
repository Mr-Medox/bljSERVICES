export interface ServiceLandingPage {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  processSteps: {
    step: string;
    title: string;
    desc: string;
  }[];
  plans: {
    name: string;
    price: string;
    badge?: string;
    target: string;
    features: string[];
  }[];
  faq: {
    q: string;
    a: string;
  }[];
}

export const servicesData: ServiceLandingPage[] = [
  {
    slug: "creation-site-web-casablanca",
    metaTitle: "Création de Site Web à Casablanca | Agence Web & Vitrine — BLJ Services",
    metaDescription: "Agence de création de site web à Casablanca. Conception de sites vitrines modernes, responsives et ultra-rapides pour entreprises au Maroc. À partir de 1 799 DH avec hébergement & SEO inclus.",
    keywords: [
      "création site web Casablanca",
      "créer un site internet Casablanca",
      "agence web Casablanca",
      "site vitrine Casablanca Maroc",
      "développeur web Casablanca",
      "prix création site web Casablanca",
      "agence digitale Casablanca",
    ],
    hero: {
      badge: "Agence Web à Casablanca",
      title: "Création de Site Web",
      titleAccent: "Performant à Casablanca.",
      description: "Votre quartier général digital sur-mesure. Nous concevons des sites vitrines modernes, élégants et optimisés pour convertir vos visiteurs en clients qualifiés partout au Maroc.",
      ctaPrimary: "Lancer mon projet",
      ctaSecondary: "Voir les tarifs",
    },
    features: [
      {
        title: "Design Mobile-First Premium",
        description: "Plus de 80% de vos clients consultent votre site depuis un smartphone. Nous garantissons une expérience mobile fluide et ultra-rapide.",
        icon: "Smartphone",
      },
      {
        title: "SEO Local Casablanca Inclus",
        description: "Votre site est structuré selon les standards stricts de Google pour apparaître en tête des recherches locales sur votre secteur d'activité.",
        icon: "Search",
      },
      {
        title: "Conversion & WhatsApp Direct",
        description: "Bouton WhatsApp flottant, formulaires de contact rapides et call-to-actions stratégiques pour maximiser vos prises de contact.",
        icon: "Zap",
      },
      {
        title: "Sécurité & Hébergement 12 Mois",
        description: "Nom de domaine sécurisé (.ma ou .com), certificat SSL et hébergement haute vitesse inclus gratuitement pendant 1 an complet.",
        icon: "ShieldCheck",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Brief & Stratégie",
        desc: "Analyse de vos objectifs, de votre cible à Casablanca et sélection de l'architecture idéale.",
      },
      {
        step: "02",
        title: "Design UI/UX & Maquette",
        desc: "Conception visuelle moderne alignée avec votre identité de marque et vos couleurs.",
      },
      {
        step: "03",
        title: "Développement & Intégration",
        desc: "Codage propre, tests de réactivité sur tous les écrans et configuration du SEO.",
      },
      {
        step: "04",
        title: "Mise en ligne & Formation",
        desc: "Déploiement sur votre domaine et prise en main complète pour gérer votre site facilement.",
      },
    ],
    plans: [
      {
        name: "Pack Normal",
        price: "1 799",
        target: "Petites entreprises, indépendants, artisans & professions libérales",
        features: [
          "Jusqu'à 5 pages professionnelles sur-mesure",
          "Design 100% responsive (Mobile, Tablette, PC)",
          "Bouton WhatsApp + Formulaire de contact",
          "Optimisation SEO local Google & Casablanca",
          "Nom de domaine + Hébergement 12 mois offerts",
          "Certificat de sécurité SSL (HTTPS)",
          "Configuration Google Business & Maps",
          "Formation à la gestion du site",
        ],
      },
      {
        name: "Pack Plus",
        price: "2 999",
        badge: "Recommandé PME",
        target: "PME et prestataires exigeants souhaitant dominer leur marché",
        features: [
          "Toutes les options du Pack Normal",
          "Architecture étendue (pages illimitées/sur-mesure)",
          "Animations visuelles interactives & UX avancée",
          "Référencement naturel approfondi (Meta & Balisage)",
          "Intégration d'outils analytiques (Google Analytics)",
          "Support prioritaire & maintenance offerte 3 mois",
        ],
      },
    ],
    faq: [
      {
        q: "Combien de temps faut-il pour créer mon site web ?",
        a: "Un site vitrine complet chez BLJ Services est généralement livré entre 7 et 14 jours ouvrés après réception de vos éléments (textes et photos).",
      },
      {
        q: "Dois-je payer un abonnement mensuel ?",
        a: "Non ! Nos tarifs sont transparents et définitifs. Le nom de domaine et l'hébergement sont inclus pour la première année. Ensuite, le renouvellement annuel reste minimal.",
      },
      {
        q: "Comment mes clients me contacteront-ils ?",
        a: "Vos visiteurs peuvent vous contacter en 1 clic via le bouton WhatsApp intégré, par formulaire email direct ou par réservation téléphonique.",
      },
    ],
  },
  {
    slug: "site-ecommerce-casablanca",
    metaTitle: "Création de Site E-commerce à Casablanca | Boutique en Ligne Maroc — BLJ Services",
    metaDescription: "Création de boutique e-commerce à Casablanca et au Maroc. Paiement en ligne (CMI, Stripe) ou Cash on Delivery, gestion des commandes et design optimisé pour convertir. Dès 2 799 DH.",
    keywords: [
      "création site e-commerce Casablanca",
      "boutique en ligne Maroc",
      "créer boutique e-commerce Maroc",
      "paiement CMI e-commerce Maroc",
      "site vente en ligne Casablanca",
      "agence e-commerce Casablanca",
    ],
    hero: {
      badge: "Spécialiste E-commerce Maroc",
      title: "Création de Boutique E-commerce",
      titleAccent: "Rentable à Casablanca.",
      description: "Vendez vos produits en ligne 24h/24 partout au Maroc. Des boutiques élégantes avec paiement en ligne sécurisé ou paiement à la livraison (Cash on Delivery) et gestion simplifiée des commandes.",
      ctaPrimary: "Lancer ma boutique",
      ctaSecondary: "Consulter les offres",
    },
    features: [
      {
        title: "Paiement en Ligne & Cash on Delivery",
        description: "Intégration fluide des passerelles de paiement marocaines (CMI, cartes bancaires) et gestion optimale du paiement à la livraison.",
        icon: "CreditCard",
      },
      {
        title: "Tunnel d'Achat Ultra-Rapide",
        description: "Un panier épuré et un passage en caisse en 2 clics pour limiter les abandons de panier et booster votre chiffre d'affaires.",
        icon: "TrendingUp",
      },
      {
        title: "Gestion Simplifiée des Produits",
        description: "Tableau de bord intuitif pour ajouter des produits, modifier les prix, gérer vos stocks et suivre vos commandes sans compétences techniques.",
        icon: "Package",
      },
      {
        title: "Suivi des Ventes & Pixels Ads",
        description: "Intégration complète de Google Analytics, Meta Pixel (Facebook/Instagram) et TikTok Pixel pour tracker vos ventes et rentabiliser vos publicités.",
        icon: "BarChart3",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Catalogue & Analyse",
        desc: "Étude de vos produits, structuration des catégories et définition des modes de livraison au Maroc.",
      },
      {
        step: "02",
        title: "Design de la Boutique",
        desc: "Mise en page des fiches produits, page d'accueil attractive et optimisation de l'expérience d'achat.",
      },
      {
        step: "03",
        title: "Passerelles de Paiement & Expédition",
        desc: "Configuration des paiements (CMI, virement, COD) et connexion avec vos transporteurs (Amana, Cathedis...).",
      },
      {
        step: "04",
        title: "Tests & Lancement",
        desc: "Simulations de commandes, sécurisation des données et lancement officiel de vos ventes.",
      },
    ],
    plans: [
      {
        name: "Pack E-commerce Starter",
        price: "2 799",
        target: "Marques et commerçants lançant leur première boutique en ligne",
        features: [
          "Boutique e-commerce moderne et responsive",
          "Intégration initiale jusqu'à 20 produits",
          "Paiement à la livraison (COD) & virement",
          "Passerelle paiement en ligne (Stripe / CMI)",
          "Gestion des stocks et commandes par email/WhatsApp",
          "Pages légales, À propos et Contact",
          "Formation complète à l'administration",
        ],
      },
      {
        name: "Pack E-commerce Pro",
        price: "5 499",
        badge: "Ventes Massives",
        target: "Entreprises avec catalogue élargi cherchant un fort volume de commandes",
        features: [
          "Toutes les options du Pack Starter",
          "Catalogue étendu jusqu'à 50+ produits",
          "Fiches produits enrichies avec variantes (tailles, couleurs)",
          "Intégration Meta Pixel & TikTok Pixel avancée",
          "Système de coupons promotionnels et réductions",
          "Module de relance automatique de paniers abandonnés",
          "Accompagnement marketing pour le lancement",
        ],
      },
    ],
    faq: [
      {
        q: "Puis-je accepter les cartes bancaires marocaines (CMI) ?",
        a: "Oui, nous configurons l'intégration avec le Centre Monétique Interbancaire (CMI) ainsi que d'autres solutions sécurisées comme Stripe ou le paiement direct à la livraison.",
      },
      {
        q: "Est-ce difficile d'ajouter de nouveaux produits moi-même ?",
        a: "Pas du tout ! Nous vous fournissons une interface très simple d'utilisation et nous vous formons pas-à-pas pour que vous puissiez gérer vos articles en toute liberté.",
      },
      {
        q: "La boutique est-elle adaptée aux téléphones portables ?",
        a: "100% de nos boutiques sont développées en Mobile-First, garantissant une rapidité d'affichage optimale même avec une connexion 4G moyenne.",
      },
    ],
  },
  {
    slug: "marketing-digital-casablanca",
    metaTitle: "Agence Marketing Digital à Casablanca | Publicité Ads & Croissance — BLJ Services",
    metaDescription: "Agence de marketing digital axée sur la performance à Casablanca. Campagnes publicitaires Meta Ads (Facebook/Instagram), Google Ads, TikTok et acquisition de clients au Maroc.",
    keywords: [
      "agence marketing digital Casablanca",
      "publicité Meta Ads Maroc",
      "campagnes Google Ads Casablanca",
      "acquisition clients internet Maroc",
      "agence publicité Casablanca",
      "croissance digitale Maroc",
    ],
    hero: {
      badge: "Marketing à la Performance",
      title: "Marketing Digital & Ads",
      titleAccent: "Axé sur le ROI à Casablanca.",
      description: "Ne gaspillez plus votre budget publicitaire. Nous concevons des campagnes sponsorisées ciblées (Meta, Google, TikTok) qui transforment chaque dirham investi en prospects chauds et ventes concrètes.",
      ctaPrimary: "Booster mes ventes",
      ctaSecondary: "Découvrir la méthode",
    },
    features: [
      {
        title: "Ciblage Ultra-Précis",
        description: "Nous ciblons vos prospects idéaux selon leur localisation (Casablanca, Rabat, etc.), leurs centres d'intérêt et leur pouvoir d'achat.",
        icon: "Target",
      },
      {
        title: "Création de Visuels & Vidéos Captivants",
        description: "Conception de créatifs percutants et de scripts vidéo qui arrêtent le scroll et incitent immédiatement à l'action.",
        icon: "Sparkles",
      },
      {
        title: "A/B Testing & Optimisation Continue",
        description: "Tests constants de vos audiences, textes et visuels pour réduire au maximum votre coût par prospect (CPL).",
        icon: "LineChart",
      },
      {
        title: "Rapports Hebdomadaires Clairs",
        description: "Pas de jargon technique : des tableaux de bord limpides indiquant les dépenses, les clics, les leads générés et votre chiffre d'affaires.",
        icon: "FileText",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Audit & Définition des Objectifs",
        desc: "Analyse de votre offre, de vos concurrents et calcul de votre coût d'acquisition client idéal.",
      },
      {
        step: "02",
        title: "Création des Campagnes & Tunnels",
        desc: "Rédaction des messages persuasifs, conception des visuels et configuration des pixels de tracking.",
      },
      {
        step: "03",
        title: "Lancement & Monitoring Quotidien",
        desc: "Suivi permanent des budgets pour couper les variantes peu performantes et scaler celles qui rapportent.",
      },
      {
        step: "04",
        title: "Scaling & Croissance",
        desc: "Augmentation progressive des investissements publicitaires pour multiplier vos prises de rendez-vous et commandes.",
      },
    ],
    plans: [
      {
        name: "Pack Acquisition Starter",
        price: "Sur Devis",
        target: "Entreprises souhaitant amorcer un flux constant de prospects qualifiés",
        features: [
          "Gestion de 1 canal publicitaire (Meta Ads ou Google Ads)",
          "Recherche d'audiences cibles qualifiées à Casablanca",
          "Création de 4 visuels/copies publicitaires par mois",
          "Configuration et vérification des pixels de conversion",
          "Optimisation hebdomadaire des coûts",
          "Rapport de performance mensuel détaillé",
        ],
      },
      {
        name: "Pack Performance Plus",
        price: "Sur Devis",
        badge: "Forte Croissance",
        target: "Marques ambitieuses voulant dominer leur secteur avec une stratégie multicanale",
        features: [
          "Stratégie multicanale (Meta + Google + TikTok Ads)",
          "Tunnels de vente et Landing Pages dédiées à la conversion",
          "Création de vidéos publicitaires et Reels dynamiques",
          "Retargeting avancé pour récupérer les visiteurs hésitants",
          "A/B testing continu des offres et visuels",
          "Dashboard temps réel et point stratégique hebdomadaire",
        ],
      },
    ],
    faq: [
      {
        q: "Quel budget publicitaire dois-je prévoir ?",
        a: "Le budget dépend de votre secteur et de vos ambitions. Nous recommandons généralement de commencer avec un budget test modéré pour identifier les annonces gagnantes avant d'augmenter les dépenses.",
      },
      {
        q: "Sous combien de temps verrai-je les premiers résultats ?",
        a: "Contrairement au SEO qui prend quelques semaines, la publicité payante génère souvent des premiers prospects et messages dès les premières 48 à 72 heures après le lancement.",
      },
      {
        q: "Les visuels publicitaires sont-ils inclus ?",
        a: "Oui, notre équipe graphique conçoit l'ensemble des créatifs visuels et rédactionnels adaptés aux exigences des plateformes.",
      },
    ],
  },
];
