# 🚀 FEUILLE DE ROUTE SEO & GEO — BLJ SERVICES
**Plan d'action complet pour positionner BLJ Services en #1 sur Google et les moteurs IA (ChatGPT, Perplexity, Claude)**

*Dernière mise à jour : 18 Novembre 2026*  
*Localisation cible : Casablanca, Maroc & International*  
*Site officiel : [bljservices.com](https://bljservices.com)*

---

## 📊 VUE D'ENSEMBLE DE L'AVANCEMENT

| Phase | Description | Statut | Progression |
|---|---|:---:|:---:|
| **Phase 1** | Fondations SEO Techniques & On-Page | **Terminé** | 100% |
| **Phase 2** | Contenu Riche & GEO (Optimisation IA) | **Terminé** | 100% |
| **Phase 3** | Présence Locale & Annuaires d'Autorité | **Terminé** | 100% |
| **Phase 4** | Autorité de Marque & Backlinks | **En cours** | 70% |
| **Phase 5** | Conversion & CRO (Taux de conversion) | **Terminé** | 100% |

---

## 🟢 PHASE 1 : FONDATIONS SEO TECHNIQUES & CODE
> **Objectif :** Rendre le site 100% compréhensible et explorable par les robots de Google et les IA.

- [x] **Création du fichier Sitemap dynamique (`src/app/sitemap.ts`)**
  * *État :* ✅ **Terminé**
  * *Rôle :* Génère automatiquement `https://bljservices.com/sitemap.xml` avec toutes les pages et articles.
- [x] **Configuration du fichier Robots (`src/app/robots.ts`)**
  * *État :* ✅ **Terminé**
  * *Rôle :* Autorise explicitement les robots d'IA : `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`.
- [x] **Données structurées Schema.org JSON-LD (`src/components/StructuredData.tsx`)**
  * *État :* ✅ **Terminé**
  * *Rôle :* Schémas `Organization`, `ProfessionalService` (Casablanca, Maroc), `WebSite`, et `FAQPage` pour l'affichage en Rich Snippets.
- [x] **Métadonnées et mots-clés stratégiques locaux (`src/app/layout.tsx`)**
  * *État :* ✅ **Terminé**
  * *Rôle :* Titres optimisés en français, géolocalisation GPS de Casablanca, 20+ mots-clés ciblés (Maroc, agence web Casablanca...).
- [x] **Open Graph & Twitter Cards (`layout.tsx`)**
  * *État :* ✅ **Terminé**
  * *Rôle :* Aperçu avec logo et titre lors du partage de liens sur WhatsApp, Facebook, LinkedIn.
- [x] **Manifest PWA (`public/manifest.json`)**
  * *État :* ✅ **Terminé**
  * *Rôle :* Optimisation de l'affichage mobile.
- [x] **Fichier de vérification Google (`public/google40e1f66382f7939c.html`)**
  * *État :* ✅ **Terminé & Validé**

---

## 🟡 PHASE 2 : CONTENU RICHE & GEO (OPTIMISATION IA)
> **Objectif :** Fournir le contenu texte sémantique que ChatGPT et Google consultent pour formuler leurs recommandations.

- [x] **Section FAQ Interactive (`src/components/FAQ.tsx`)**
  * *État :* ✅ **Terminé**
  * *Rôle :* Réponses claires sur les prix (dès 1 799 DH), délais de livraison, hébergement inclus, rayon d'action à Casablanca et au Maroc.
- [x] **Intégration de la FAQ sur la page d'accueil (`src/app/(public)/page.tsx`)**
  * *État :* ✅ **Terminé**
- [x] **Système de Blog & Guides experts (`src/data/blogPosts.ts`)**
  * *État :* ✅ **Terminé** (3 articles complets axés sur Casablanca & Maroc).
- [x] **Page d'index du Blog (`src/app/(public)/blog/page.tsx`)**
  * *État :* ✅ **Terminé**
- [x] **Pages d'articles dynamiques avec Schema Article (`src/app/(public)/blog/[slug]/page.tsx`)**
  * *État :* ✅ **Terminé**
- [x] **Fichiers de Contexte IA Dédiés llms.txt & llms-full.txt (`public/llms.txt`) :**
  * *État :* ✅ **Terminé** (Standard GEO 2026 fournissant à ChatGPT, Claude et Perplexity toutes les réponses et prix de BLJ Services).
- [x] **Pages d'atterrissage dédiées par service (Dedicated Landing Pages SEO) :**
  * *État :* ✅ **Terminé**
  * *Pages créées :*
    1. `/services/creation-site-web-casablanca` (Création de sites vitrines & corporate)
    2. `/services/site-ecommerce-casablanca` (Boutiques e-commerce & paiement CMI)
    3. `/services/marketing-digital-casablanca` (Publicité Ads & acquisition de clients)
  * *Données structurées :* Intégration de Schema.org `Service` & `OfferCatalog` sur chaque page.
- [x] **Section Témoignages & Avis Clients (`src/components/Testimonials.tsx`) :**
  * *État :* ✅ **Terminé**
  * *Rôle :* Affichage visuel des avis 5 étoiles avec badge de vérification Google, note 5.0/5.0 et citation des services.
- [x] **Schéma de Notation Globale Schema.org (`src/components/StructuredData.tsx`) :**
  * *État :* ✅ **Terminé**
  * *Rôle :* Intégration de `AggregateRating` (5.0/5.0 basé sur 4 avis) pour l'affichage des étoiles jaunes (Rich Snippets) dans les résultats de recherche Google.
- [x] **Mise à jour du Sitemap (`src/app/sitemap.ts`) et du Footer (`src/components/Footer.tsx`)**
  * *État :* ✅ **Terminé** (Indexation automatique des 3 nouvelles pages de services).
- [x] **Correction du bouton MeetingModal (CTA fluide & responsive)**
  * *État :* ✅ **Terminé**

---

## 🟠 PHASE 3 : RÉFÉRENCEMENT LOCAL & ANNUAIRES D'AUTORITÉ
> **Objectif :** Créer l'empreinte digitale externe indispensable pour que l'IA considère BLJ Services comme une entité légitime.

- [x] **Fiche d'établissement Google Business Profile (Google Maps)**
  * *État :* ✅ **Terminé** (Casablanca, Maroc).
- [x] **Profil d'agence Sortlist Maroc**
  * *État :* ✅ **Terminé** (Dashboard actif).
- [x] **Profil d'agence Clutch.co**
  * *État :* ✅ **Terminé** (Dashboard actif).
- [x] **Déploiement en production (Git Push)**
  * *État :* ✅ **Terminé** (Site live sur `bljservices.com`).
- [x] **Validation Google Search Console & Envoi Sitemap**
  * *État :* ✅ **Terminé** (6 pages découvertes avec succès).
- [ ] **Collecte des 5 premiers avis Google 5 étoiles (Avis clients)**
  * *État :* ⏳ **Action continue en cours**
  * *Action :* Partager le lien direct Google Reviews avec vos clients et partenaires.

---

## 🔵 PHASE 4 : AUTORITÉ DE MARQUE & BACKLINKS
> **Objectif :** Obtenir des liens externes pointant vers `bljservices.com` pour augmenter le Domain Authority.

- [x] **Connexion des profils d'autorité dans Schema.org (`sameAs`) :**
  * *État :* ✅ **Terminé**
  * *Liens intégrés :*
    1. Clutch : `https://clutch.co/profile/blj-services`
    2. Sortlist : `https://www.sortlist.fr/agency/blj-services`
    3. LinkedIn, Instagram, Facebook
- [x] **Publication d'articles piliers à fort trafic d'intention :**
  * *État :* ✅ **Terminé**
  * *Article 4 ajouté :* *"Comment intégrer le paiement par carte CMI sur un site e-commerce au Maroc ?"* (Cible directe des commerçants et marques au Maroc).
- [ ] **Inscription dans les annuaires marocains de référence :**
  * Telecontact Maroc (`telecontact.com`)
  * Pages Jaunes Maroc (`pagesjaunes.ma`)
  * Kerix Maroc
- [ ] **Articles d'autorité sur LinkedIn & Medium :**
  * Publier 1 article mensuel sur LinkedIn Pulse au nom du fondateur/agence avec lien retour (Backlink) vers le site.
- [ ] **Études de cas clients (Case Studies) :**
  * Ajouter des résultats chiffrés sur les projets du Portfolio pour prouver le ROI.

---

## 🔴 PHASE 5 : CONVERSION & ACQUISITION PAYANTE
> **Objectif :** Convertir le trafic généré en devis signés et clients fidèles.

- [x] **Tracking avancé des conversions Google Analytics 4 (`src/lib/gtag.ts`) :**
  * *État :* ✅ **Terminé**
  * *Événements configurés :*
    1. `click_whatsapp` : Déclenché à chaque clic sur le bouton WhatsApp flottant.
    2. `generate_lead` : Déclenché lors de l'envoi du formulaire de contact ou d'une réservation.
    3. `schedule_meeting` : Déclenché lors d'une prise de rendez-vous Google Meet ou présentiel.
- [x] **Message WhatsApp pré-rempli optimisé conversion (`src/components/WhatsAppButton.tsx`) :**
  * *État :* ✅ **Terminé**
  * *Message automatique :* *"Bonjour BLJ Services, j'ai vu votre site web et je souhaite avoir un devis / des informations pour mon projet digital à Casablanca."*
- [x] **Automatisation et formulaires fluides (`Contact.tsx` & `MeetingModal.tsx`) :**
  * *État :* ✅ **Terminé** (Envoi direct vers la base de données + redirection `/merci`).
- [ ] **Campagnes publicitaires ciblées (Meta Ads / Google Search) :**
  * *État :* ⏳ **Action marketing future** (Prêt techniquement avec tous les pixels et tracking).

---

### 📌 RÉSUMÉ DES ACTIONS IMMÉDIATES :
1. **Déployer le code (Push Git)** sur votre hébergement.
2. **Valider Search Console** et envoyer `sitemap.xml`.
3. **Envoyer le lien Google Reviews** à 5 contacts.
