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
  {
    slug: "gestion-reseaux-sociaux-casablanca",
    metaTitle: "Gestion Réseaux Sociaux à Casablanca | Community Management Maroc — BLJ Services",
    metaDescription: "Agence de community management et gestion des réseaux sociaux à Casablanca. Création de contenu Instagram, TikTok, Facebook et LinkedIn pour développer votre audience et vos ventes au Maroc. Dès 1 299 DH/mois.",
    keywords: [
      "gestion réseaux sociaux Casablanca",
      "community management Casablanca",
      "agence réseaux sociaux Maroc",
      "community manager Maroc",
      "gestion compte Instagram Casablanca",
      "stratégie social media Maroc",
    ],
    hero: {
      badge: "Community Management Casablanca",
      title: "Gestion des Réseaux Sociaux",
      titleAccent: "& Croissance de Marque au Maroc.",
      description: "Transformez vos abonnés en clients fidèles. Nous gérons votre présence sur Instagram, TikTok, Facebook et LinkedIn avec du contenu régulier, un calendrier éditorial stratégique et une animation active de votre communauté.",
      ctaPrimary: "Booster mes réseaux",
      ctaSecondary: "Voir les packs mensuels",
    },
    features: [
      {
        title: "Calendrier Éditorial Stratégique",
        description: "Planification mensuelle des publications, Reels et Stories alignée avec vos objectifs commerciaux et les temps forts au Maroc.",
        icon: "FileText",
      },
      {
        title: "Design & Rédaction Captivante",
        description: "Création de visuels carrousels, légendes persuasives (FR/AR/Darija/EN) et hashtags ciblés pour maximiser la portée organique.",
        icon: "Sparkles",
      },
      {
        title: "Engagement & Modération",
        description: "Réponse rapide aux commentaires et messages privés pour instaurer une relation de confiance avec vos prospects.",
        icon: "Smartphone",
      },
      {
        title: "Reporting & Croissance Mensuelle",
        description: "Suivi mensuel de l'engagement, de la portée et de la progression de votre communauté pour ajuster la stratégie.",
        icon: "BarChart3",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Audit Social Media",
        desc: "Analyse de vos comptes actuels, de votre positionnement et de vos concurrents à Casablanca et au Maroc.",
      },
      {
        step: "02",
        title: "Ligne Éditoriale & Charte",
        desc: "Définition du ton de marque, des formats gagnants (Reels, Carrousels, Stories) et du calendrier mensuel.",
      },
      {
        step: "03",
        title: "Production & Publication",
        desc: "Création graphique, rédaction des copies et publication régulière aux meilleurs créneaux horaires.",
      },
      {
        step: "04",
        title: "Analyse & Optimisation",
        desc: "Bilan mensuel détaillé des performances et ajustement continu pour accélérer votre visibilité.",
      },
    ],
    plans: [
      {
        name: "Pack Social Essentiel",
        price: "1 299",
        target: "Entreprises et indépendants souhaitant une présence professionnelle régulière",
        features: [
          "Gestion de 2 plateformes (Instagram & Facebook ou LinkedIn)",
          "8 à 12 publications créatives par mois",
          "Rédaction des légendes et recherche de hashtags locaux",
          "Stories hebdomadaires engageantes",
          "Optimisation complète de la bio et des à la une",
          "Rapport de performance mensuel",
        ],
      },
      {
        name: "Pack Social Croissance",
        price: "2 499",
        badge: "Le Plus Populaire",
        target: "Marques ambitieuses cherchant une forte visibilité organique sur Instagram & TikTok",
        features: [
          "Gestion jusqu'à 3 plateformes (Instagram, TikTok, Facebook/LinkedIn)",
          "16 à 20 publications incluant Reels & vidéos courtes",
          "Calendrier éditorial validé chaque mois",
          "Modération active des commentaires & messages",
          "Veille concurrentielle et tendances Maroc",
          "Point stratégique mensuel avec notre équipe",
        ],
      },
    ],
    faq: [
      {
        q: "Quels réseaux sociaux gérez-vous ?",
        a: "Nous gérons principalement Instagram, TikTok, Facebook et LinkedIn, selon là où se trouvent vos clients cibles au Maroc.",
      },
      {
        q: "Puis-je valider les publications avant qu'elles soient postées ?",
        a: "Oui, absolument ! Vous recevez le calendrier éditorial et les visuels à l'avance pour validation avant chaque mise en ligne.",
      },
      {
        q: "Publiez-vous en français, arabe ou darija ?",
        a: "Oui, notre équipe rédige vos publications en français, en anglais et en arabe/darija selon votre audience.",
      },
    ],
  },
  {
    slug: "design-graphique-casablanca",
    metaTitle: "Design Graphique & Identité Visuelle à Casablanca | Logo & Branding — BLJ Services",
    metaDescription: "Studio de design graphique à Casablanca. Création de logo professionnel, charte graphique, identité visuelle complète et supports marketing pour entreprises au Maroc.",
    keywords: [
      "design graphique Casablanca",
      "création logo Casablanca",
      "identité visuelle Maroc",
      "charte graphique entreprise Maroc",
      "agence branding Casablanca",
      "graphiste professionnel Casablanca",
    ],
    hero: {
      badge: "Studio Design & Branding",
      title: "Design Graphique &",
      titleAccent: "Identité Visuelle à Casablanca.",
      description: "Donnez à votre marque une image mémorable et haut de gamme. De la création de logo sur-mesure à la charte graphique complète, nous façonnons des identités visuelles qui inspirent immédiatement confiance.",
      ctaPrimary: "Créer mon identité",
      ctaSecondary: "Voir les formules",
    },
    features: [
      {
        title: "Logos Uniques & Mémorables",
        description: "Conception 100% sur-mesure (zéro template) avec déclinaisons adaptées au web, aux réseaux sociaux et à l'impression.",
        icon: "Sparkles",
      },
      {
        title: "Charte Graphique Complète",
        description: "Palette de couleurs, typographies et règles d'utilisation claires pour une communication cohérente sur tous vos supports.",
        icon: "FileText",
      },
      {
        title: "Supports Print & Digitaux",
        description: "Cartes de visite, flyers, brochures, bannières publicitaires, packaging et templates réseaux sociaux.",
        icon: "Package",
      },
      {
        title: "Fichiers Sources Haute Définition",
        description: "Livraison complète de tous vos fichiers vectoriels et web (AI, SVG, PDF, PNG transparent).",
        icon: "ShieldCheck",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Brief Créatif",
        desc: "Compréhension de vos valeurs, de votre secteur et du positionnement souhaité sur le marché marocain.",
      },
      {
        step: "02",
        title: "Pistes & Concepts",
        desc: "Présentation de propositions graphiques originales accompagnées de mises en situation (mockups).",
      },
      {
        step: "03",
        title: "Affinage & Retours",
        desc: "Ajustements précis des formes, couleurs et typographies jusqu'à votre validation complète.",
      },
      {
        step: "04",
        title: "Livraison du Brand Kit",
        desc: "Remise de tous les fichiers sources prêts pour le web, les réseaux sociaux et l'imprimeur.",
      },
    ],
    plans: [
      {
        name: "Pack Identité Essentielle",
        price: "Sur Devis",
        target: "Créateurs d'entreprise et indépendants lançant leur marque",
        features: [
          "Création de logo professionnel (2 propositions créatives)",
          "Révisions incluses jusqu'à validation",
          "Déclinaisons couleur, noir & blanc",
          "Palette de couleurs et typographies recommandées",
          "Fichiers HD (PNG, SVG, PDF)",
        ],
      },
      {
        name: "Pack Branding Complet",
        price: "Sur Devis",
        badge: "Identité Premium",
        target: "Entreprises souhaitant un univers graphique fort et clé en main",
        features: [
          "Logo sur-mesure + 3 concepts originaux",
          "Charte graphique complète (Brand Guidelines PDF)",
          "Carte de visite & papier en-tête",
          "Kit visuels réseaux sociaux (avatars, bannières, templates)",
          "Tous les fichiers sources vectoriels (AI, EPS, SVG, PNG)",
        ],
      },
    ],
    faq: [
      {
        q: "Combien de temps faut-il pour créer un logo et une identité visuelle ?",
        a: "Comptez généralement 5 à 7 jours ouvrés pour un logo, et 10 à 14 jours pour une charte graphique complète avec supports.",
      },
      {
        q: "Est-ce que je reçois tous les fichiers sources ?",
        a: "Oui, vous êtes 100% propriétaire de votre identité visuelle et recevez tous les formats (vectoriels pour impression et PNG/SVG pour le web).",
      },
      {
        q: "Pouvez-vous moderniser un logo existant ?",
        a: "Oui, nous réalisons également des refontes d'identité visuelle pour moderniser votre image tout en gardant votre ADN.",
      },
    ],
  },
  {
    slug: "creation-contenu-video-casablanca",
    metaTitle: "Production Vidéo & Création de Contenu à Casablanca | Reels & TikTok — BLJ Services",
    metaDescription: "Agence de production vidéo et création de contenu à Casablanca. Tournage professionnel, montage dynamique, Reels Instagram, TikTok et vidéos publicitaires au Maroc. À partir de 2 999 DH.",
    keywords: [
      "production vidéo Casablanca",
      "création contenu vidéo Maroc",
      "tournage Reels TikTok Casablanca",
      "montage vidéo professionnel Maroc",
      "vidéo publicitaire entreprise Casablanca",
      "agence création contenu Maroc",
    ],
    hero: {
      badge: "Production Vidéo & Contenu",
      title: "Production Vidéo &",
      titleAccent: "Contenu Captivant à Casablanca.",
      description: "Captez l'attention dès les 3 premières secondes. Nous réalisons vos tournages professionnels, montages dynamiques, Reels Instagram, TikToks et vidéos publicitaires conçus pour générer des vues et des clients.",
      ctaPrimary: "Planifier un tournage",
      ctaSecondary: "Découvrir les offres",
    },
    features: [
      {
        title: "Tournage Qualité Cinéma",
        description: "Prise de vue professionnelle 4K avec éclairage, stabilisation et prise de son nette à Casablanca et partout au Maroc.",
        icon: "Zap",
      },
      {
        title: "Montage Dynamique Reels & TikTok",
        description: "Rythme soutenu, sous-titres animés, sound design et transitions modernes pensés pour retenir l'attention.",
        icon: "TrendingUp",
      },
      {
        title: "Scripts Orientés Conversion",
        description: "Rédaction de hooks accrocheurs et de scénarios qui mettent en valeur vos produits ou services dès les premières secondes.",
        icon: "Target",
      },
      {
        title: "Formats Optimisés Multi-Plateformes",
        description: "Livraison en format vertical (9:16) pour Reels/TikTok/Shorts et horizontal (16:9) pour YouTube et votre site web.",
        icon: "Smartphone",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Concept & Scripting",
        desc: "Définition des idées de vidéos, des accroches (hooks) et du plan de tournage adapté à votre offre.",
      },
      {
        step: "02",
        title: "Tournage sur Site",
        desc: "Captation vidéo et photo professionnelle dans vos locaux ou en extérieur à Casablanca.",
      },
      {
        step: "03",
        title: "Montage & Étalonnage",
        desc: "Montage dynamique, habillage graphique, sous-titres et mixage audio professionnel.",
      },
      {
        step: "04",
        title: "Livraison & Diffusion",
        desc: "Remise des vidéos prêtes à être publiées ou utilisées directement dans vos campagnes Meta & TikTok Ads.",
      },
    ],
    plans: [
      {
        name: "Pack Vidéo Starter",
        price: "2 999",
        target: "Entreprises et marques souhaitant lancer une présence vidéo professionnelle",
        features: [
          "Demi-journée de tournage professionnel à Casablanca",
          "4 vidéos montées (Reels / TikTok / Ads)",
          "Sous-titrage dynamique et habillage de marque",
          "Scripts et direction artistique inclus",
          "Livraison haute définition sous 5 à 7 jours",
        ],
      },
      {
        name: "Pack Production Pro",
        price: "Sur Devis",
        badge: "Impact Maximum",
        target: "Marques et e-commerçants cherchant un volume mensuel de créatifs vidéo",
        features: [
          "Journée complète de tournage multi-scènes",
          "8 à 12 vidéos optimisées (organique + variantes Ads)",
          "Shooting photo produit / équipe inclus",
          "Colorimétrie avancée & sound design sur-mesure",
          "Formats 9:16 et 16:9 adaptés à chaque plateforme",
        ],
      },
    ],
    faq: [
      {
        q: "Vous déplacez-vous dans nos locaux à Casablanca ?",
        a: "Oui, notre équipe se déplace directement dans vos locaux, showroom, restaurant ou boutique à Casablanca et dans les environs (ou ailleurs au Maroc sur devis).",
      },
      {
        q: "Faut-il déjà avoir les idées et les scripts avant le tournage ?",
        a: "Non, nous nous occupons de la recherche d'idées, des hooks et de la rédaction des scripts pour vous guider facilement face caméra.",
      },
      {
        q: "Les vidéos peuvent-elles servir pour la publicité Meta et TikTok Ads ?",
        a: "Oui ! Nous concevons nos vidéos avec des accroches fortes et des appels à l'action pensés pour performer autant en organique qu'en publicité payante.",
      },
    ],
  },
];
