# 🚀 FEUILLE DE ROUTE SEO, GEO & AEO — BLJ SERVICES
**Plan d'action complet pour positionner BLJ Services en #1 sur Google et les moteurs IA (ChatGPT, Perplexity, Claude, Assistants Vocaux)**

*Dernière mise à jour : 1 Décembre 2026*  
*Localisation cible : Casablanca, Maroc & International*  
*Site officiel : [bljservices.com](https://bljservices.com)*

---

## 📊 VUE D'ENSEMBLE DE L'AVANCEMENT

| Phase | Description | Statut | Progression |
|---|---|:---:|:---:|
| **Phase 1** | Fondations SEO Techniques & On-Page | **Terminé** | 100% |
| **Phase 2** | Contenu Riche, GEO & AEO (Optimisation IA & Réponses Directes) | **Terminé** | 100% |
| **Phase 3** | Présence Locale & Annuaires d'Autorité | **En cours** | 85% |
| **Phase 4** | Autorité de Marque, Études de Cas & Backlinks | **En cours** | 45% |
| **Phase 5** | Conversion & CRO (Taux de conversion) | **Terminé** | 100% |

---

## 🟢 PHASE 1 : FONDATIONS SEO TECHNIQUES & CODE
> **Objectif :** Rendre le site 100% compréhensible et explorable par les robots de Google et les IA.

- [x] **Création du fichier Sitemap dynamique (`src/app/sitemap.ts`)**
  * *État :* ✅ **Terminé** (11 URLs live : accueil, portfolio, blog, 3 pages services, 5 articles blog).
- [x] **Configuration du fichier Robots (`src/app/robots.ts`)**
  * *État :* ✅ **Terminé** — Autorise explicitement : `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`, `Google-Extended`.
- [x] **Données structurées Schema.org JSON-LD (`src/components/StructuredData.tsx`)**
  * *État :* ✅ **Terminé** — Schémas `Organization`, `ProfessionalService` (Casablanca, Maroc), `WebSite`, `FAQPage`, `AggregateRating` (5.0/5, 4 avis).
- [x] **Métadonnées et mots-clés stratégiques locaux (`src/app/layout.tsx`)**
  * *État :* ✅ **Terminé** — Titres optimisés FR/EN, géolocalisation GPS de Casablanca, 20+ mots-clés ciblés.
- [x] **Open Graph & Twitter Cards (`layout.tsx`)**
  * *État :* ✅ **Terminé**
- [x] **Manifest PWA (`public/manifest.json`)**
  * *État :* ✅ **Terminé**
- [x] **Fichier de vérification Google (`public/google40e1f66382f7939c.html`)**
  * *État :* ✅ **Terminé & Validé**

---

## 🟡 PHASE 2 : CONTENU RICHE, GEO & AEO (OPTIMISATION IA)
> **Objectif :** Fournir le contenu sémantique que Google Position 0, ChatGPT, Perplexity et les assistants vocaux consultent pour formuler leurs réponses.

- [x] **Section FAQ Interactive (`src/components/FAQ.tsx`)**
  * *État :* ✅ **Terminé** — 6 Q&As bilingues FR/EN + classe `.speakable-answer` pour la lecture vocale.
- [x] **Intégration de la FAQ sur la page d'accueil (`src/app/(public)/page.tsx`)**
  * *État :* ✅ **Terminé**
- [x] **Système de Blog & Guides experts (`src/data/blogPosts.ts`, `/blog`, `/blog/[slug]`)**
  * *État :* ✅ **Terminé** — 5 articles complets avec Schema `Article` (Prix site web Maroc, Choisir agence Casablanca, Marketing PME, Paiement CMI, Guide SEO & AEO).
- [x] **Fichiers de Contexte IA (`public/llms.txt` & `public/llms-full.txt`)**
  * *État :* ✅ **Terminé** — Standard GEO/AEO fournissant aux IA les tarifs, Q&As (y compris en darija), tableau comparatif et URLs.
- [x] **Pages d'atterrissage dédiées par service (`src/data/servicesData.ts`, `/services/[slug]`)**
  * *État :* ✅ **Terminé** :
    1. `/services/creation-site-web-casablanca`
    2. `/services/site-ecommerce-casablanca`
    3. `/services/marketing-digital-casablanca`
  * *Données structurées :* Schema.org `Service` & `OfferCatalog` sur chaque page.
- [x] **Section Témoignages & Avis Clients (`src/components/Testimonials.tsx`)**
  * *État :* ✅ **Terminé** — 4 vrais avis Google 5 étoiles + badge de vérification + lien direct.
- [x] **Optimisation AEO Avancée (`StructuredData.tsx`, `public/.well-known/ai-plugin.json`)**
  * *État :* ✅ **Terminé** — `SpeakableSpecification`, `BreadcrumbList`, `HowTo`, `SearchAction` et manifeste AI plugin.
- [x] **Correction du bouton MeetingModal (CTA fluide & responsive)**
  * *État :* ✅ **Terminé**

---

## 🟠 PHASE 3 : RÉFÉRENCEMENT LOCAL & ANNUAIRES D'AUTORITÉ
> **Objectif :** Créer l'empreinte digitale externe indispensable pour le Pack Local Google Maps et la légitimité IA.

- [x] **Fiche d'établissement Google Business Profile (Google Maps)**
  * *État :* ✅ **Créée** (Casablanca, Maroc — validation vidéo finale côté Google en attente).
- [x] **Profil d'agence Sortlist Maroc** (`https://www.sortlist.fr/agency/blj-services`) — ✅ **Actif**
- [x] **Profil d'agence Clutch.co** (`https://clutch.co/profile/blj-services`) — ✅ **Actif**
- [x] **Déploiement en production (`bljservices.com`)** — ✅ **Live (HTTP 200)**
- [x] **Validation Google Search Console** — ✅ **Validé** (propriété `https://www.bljservices.com/`, page d'accueil & `/services/creation-site-web-casablanca` indexées, `5 extraits d'avis` détectés).
- [ ] **Re-soumettre `sitemap.xml` dans Search Console** (pour passer de 6 à 11 URLs) et indexer `/services/site-ecommerce-casablanca` + `/services/marketing-digital-casablanca`.
- [ ] **Collecte continue d'avis Google 5 étoiles** (objectif : passer de 4 à 15–20+ avis).

---

## 🔵 PHASE 4 : AUTORITÉ DE MARQUE & BACKLINKS
> **Objectif :** Obtenir des liens externes pointant vers `bljservices.com` pour augmenter le Domain Authority.

- [x] **Connexion des profils d'autorité dans Schema.org (`sameAs`)** : Clutch, Sortlist, Google Reviews, LinkedIn, Instagram, Facebook.
- [x] **Publication d'articles piliers à fort trafic d'intention** : CMI E-commerce & Guide SEO/AEO 2026.
- [x] **Optimisation SEO visible sur la page d'accueil** (`Hero.tsx`, `LanguageContext.tsx`, `Services.tsx`, `About.tsx`, `WhyChooseUs.tsx`).
- [x] **Études de cas clients (`/portfolio/[slug]`)** : pages dynamiques avec Schema `CreativeWork`, contexte, tags, lien live et ajout automatique dans `sitemap.ts`.
- [ ] **Backlinks sur les sites clients & annuaires marocains** (Pages Jaunes Maroc, Kerix, LinkedIn Pulse, Medium).

---

## 🔴 PHASE 5 : CONVERSION & ACQUISITION
> **Objectif :** Convertir le trafic généré en devis signés et clients fidèles.

- [x] **Tracking avancé des conversions Google Analytics 4 (`src/lib/gtag.ts`)** : `click_whatsapp`, `generate_lead`, `schedule_meeting`.
- [x] **Message WhatsApp pré-rempli (`src/components/WhatsAppButton.tsx`)**
- [x] **Automatisation des formulaires (`Contact.tsx` & `MeetingModal.tsx` → `/merci`)**
- [ ] **Campagnes publicitaires ciblées (Meta Ads / Google Search)** *(prêt techniquement, à lancer côté marketing)*.

---
---

# 📌 SECTION ISOLÉE — BILAN DES TRAVAUX, AUDIT DES 5 PRIORITÉS GOOGLE & SOLUTIONS

> **Section dédiée** résumant ce que nous avons réalisé récemment (AEO & Search Console), l'audit chiffré des 5 priorités pour apparaître en #1 sur Google, et les solutions concrètes à appliquer.

---

## 1️⃣ Ce sur quoi nous avons travaillé récemment

### A. Implémentation complète de l'AEO (Answer Engine Optimization)
- **Schémas Schema.org ajoutés dans `src/components/StructuredData.tsx` :**
  - `SpeakableSpecification` : indique aux assistants vocaux (Google Assistant, Siri, Alexa) quelles sections lire (`#faq`, `.speakable-answer`, `h1`, `h2`).
  - `HowTo` : guide étape par étape *"Comment créer un site web professionnel à Casablanca avec BLJ Services"* (4 étapes, délai 14j, coût 1 799 MAD).
  - `BreadcrumbList` : fil d'Ariane structuré pour Google (`Accueil > Services > Blog > FAQ > Contact`).
  - `SearchAction` : barre de recherche Sitelinks dans Google.
- **Classe `.speakable-answer`** ajoutée sur les réponses de `src/components/FAQ.tsx`.
- **Fichier `public/.well-known/ai-plugin.json`** créé et validé pour l'auto-découverte par les agents IA.
- **`public/llms.txt` & `public/llms-full.txt`** enrichis au format AEO : résumé vocal direct, 10+ Q&As (incluant le darija), tableau comparatif des packs et instructions explicites pour les LLM.
- **Meta description *Answer-First*** mise à jour dans `src/app/layout.tsx` (note 5/5 + tarifs dès 1 799 DH visibles dès la première phrase).
- **5ème article de blog créé** dans `src/data/blogPosts.ts` : `/blog/referencement-seo-aeo-maroc-guide`.

### B. Vérification en ligne & Google Search Console
- Vérification live du site : les **3 pages services** répondent en `HTTP 200 OK` et `https://bljservices.com/sitemap.xml` expose bien **11 URLs**.
- Diagnostic Search Console : la propriété est enregistrée sous **`https://www.bljservices.com/`** ; la page d'accueil et `/services/creation-site-web-casablanca` sont déjà indexées avec **`5 extraits d'avis valides détectés`**.

---

## 2️⃣ Audit des 5 Priorités pour Apparaître en #1 sur Google (Score Global : ~53%)

| Priorité | Respect Actuel | Ce qui est respecté dans le projet | Ce qui manque pour atteindre 100% |
|---|:---:|---|---|
| **1. Google Business Profile** | **75%** | Fiche créée (Casablanca + Maroc), lien d'avis intégré (`Testimonials.tsx`, `StructuredData.tsx`), schéma `ProfessionalService` + GPS (`33.5731, -7.5898`). | Finaliser la validation vidéo côté Google, stabiliser la ville sur Casablanca et publier des Google Posts + photos chaque semaine. |
| **2. SEO local** *(« Agence web Casablanca », « Création site web Casablanca », « Agence digitale Maroc »)* | **65%** | Mots-clés dans `layout.tsx`, page service `/services/creation-site-web-casablanca`, lien dans `Footer.tsx`, articles blog. | Les 3 mots-clés exacts sont absents du `<h1>` (`Hero.tsx`) et des textes visibles d'accueil (`About.tsx`) ; `Services.tsx` retourne `null` avant `mounted` (bloque le HTML SSR pour Google). |
| **3. Avis clients authentiques** | **60%** | 4 vrais avis 5★ affichés (`Testimonials.tsx`) + `AggregateRating` (5.0/5) validé par Google Search Console. | Volume encore faible (objectif : **15–20+ avis** avec mots-clés dans les commentaires). Petite incohérence : `87% Satisfaction` dans `About.tsx` et avis générique *MISSPO* dans `WhyChooseUs.tsx`. |
| **4. Portfolio & Études de cas** | **35%** | Galerie dynamique sur l'accueil (`PortfolioClient.tsx`) + page `/portfolio` avec filtres connectée à l'API. | **0 étude de cas** : `ProjectCard.tsx` n'affiche que titre + catégorie puis redirige en externe. Aucune page `/portfolio/[slug]` avec problème, solution, stack et résultats chiffrés. |
| **5. Backlinks professionnels & marocains** | **30%** | Profils Clutch.co & Sortlist.fr actifs + réseaux sociaux liés dans `sameAs`. | **0 backlink marocain actif** : Telecontact/Pages Jaunes/Kerix non faits, aucun lien footer sur les sites clients, aucun article externe LinkedIn/Medium. |

---

## 3️⃣ Solutions Concrètes à Appliquer

### 💻 Solutions Techniques (à implémenter dans le code)
1. **Corriger le SEO visible de la page d'accueil :**
   - Intégrer naturellement **« Agence web Casablanca »**, **« Création site web Casablanca »** et **« Agence digitale Maroc »** dans le `H1` / sous-titre visible de `Hero.tsx` (`src/context/LanguageContext.tsx`) et dans `About.tsx`.
   - Supprimer `if (!mounted) return null;` à la ligne 79 de `src/components/Services.tsx` pour que Google voie tout le contenu HTML des services dès le chargement SSR.
   - Aligner `87% Satisfaction` dans `About.tsx` et le bloc *MISSPO* dans `WhyChooseUs.tsx` avec la réalité des avis Google (`5.0/5`).
2. **Créer les pages d'Études de Cas (`/portfolio/[slug]`) :**
   - Exploiter les champs `description` et `tags` du modèle `Project` (`src/lib/types/admin.ts`) pour générer de vraies pages d'études de cas indexables dans `src/app/sitemap.ts` (Contexte → Solution → Technologies → Résultats chiffrés + lien vers le site live).
   - Enrichir les balises `alt` des images dans `ProjectCard.tsx` avec des mots-clés locaux (ex : *"Réalisation web BLJ Services — Agence web Casablanca"*).

### 📈 Solutions Hors-Code (Google, Clients & Backlinks)
1. **Google Search Console :** Re-soumettre `sitemap.xml` (pour passer de 6 à 11 URLs) et demander l'indexation de `/services/site-ecommerce-casablanca` et `/services/marketing-digital-casablanca` avec le préfixe `https://www.bljservices.com/`.
2. **Google Business Profile :** Finaliser la validation vidéo demandée par Google et poster 1 actualité / photo de projet par semaine.
3. **Collecte d'avis Google :** Partager `https://g.page/r/CS3vt8XpRcBVEAI/review` après chaque livraison et demander aux clients de citer le service (ex : *"création de site web à Casablanca"*).
4. **Backlinks marocains gratuits :**
   - Ajouter dans le footer de chaque site créé pour tes clients : `Réalisé par BLJ Services — Agence web Casablanca` avec lien vers `https://bljservices.com`.
   - Publier 1 article mensuel sur **LinkedIn Pulse** et **Medium** avec lien retour vers `bljservices.com`.
   - S'inscrire sur des annuaires marocains/francophones accessibles sans RC/ICE bloquant (Pages Jaunes Maroc, Kerix, annuaires startups/agences).

---

## 4️⃣ Audit & Plan d'Action AIO + SXO (Nouvelle Priorité)

### 🤖 AIO (*Artificial Intelligence Optimization*)
> **Objectif :** Optimiser l'entité BLJ Services, les données structurées et les signaux **E-E-A-T** (Expérience, Expertise, Autorité, Fiabilité) pour que ChatGPT, Perplexity, Gemini et Claude vérifient et recommandent l'agence.

* **Déjà en place :** `src/app/robots.ts` (bots IA autorisés), `public/llms.txt`, `public/llms-full.txt`, `public/.well-known/ai-plugin.json`, `src/components/StructuredData.tsx`.
* **Points à améliorer dans le code :**
  - [x] **Endpoint / JSON structuré machine-readable (`public/agency.json`)** : créé et référencé dans `public/.well-known/ai-plugin.json`.
  - [x] **Signaux E-E-A-T & Pages de confiance** : `/mentions-legales` et `/politique-confidentialite` créées et ajoutées dans `Footer.tsx` + `sitemap.ts`.
  - [x] **Rendu SSR des services pour les bots IA** : `if (!mounted) return null;` supprimé dans `src/components/Services.tsx` afin que le HTML initial contienne les 5 services dès le premier crawl.

### ⚡ SXO (*Search Experience Optimization* = SEO + UX + CRO)
> **Objectif :** Offrir une expérience ultra-rapide, fluide et orientée conversion après le clic depuis Google ou une IA (Core Web Vitals, faible taux de rebond, prise de contact sans friction).

* **Déjà en place :** `WhatsAppButton.tsx` avec message pré-rempli + événements GA4 (`src/lib/gtag.ts`), `MeetingModal.tsx`, `PlanRecommender.tsx`, `FAQ.tsx`.
* **Points à améliorer dans le code :**
  - [x] **Corriger le saut d'affichage (CLS / SSR) de `Services.tsx`** : rendu SSR complet sans `if (!mounted) return null;`.
  - [x] **Rendre les 5 cartes de `Services.tsx` cliquables** : reliées vers `/services/creation-site-web-casablanca`, `/services/marketing-digital-casablanca`, et `/#pricing`.
  - [x] **Créer une page 404 personnalisée (`src/app/not-found.tsx`)** : design Dark Luxury avec liens directs vers Accueil, Services, Blog et WhatsApp.
  - [x] **Rendre la recherche Blog fonctionnelle (`src/app/(public)/blog/page.tsx` + `src/components/BlogListClient.tsx`)** : barre de recherche `?q=` + filtres par catégorie alignés avec `SearchAction`.
  - [x] **Optimiser les images & la configuration Next.js (`next.config.mjs`)** : `images.formats: ['image/avif', 'image/webp']`, `compress: true`, et `<Image />` optimisé dans `Services.tsx`.

---

## 5️⃣ Note à ne pas oublier — Google Search Console (Clics stagnants)
- [ ] **Travailler sur la stagnation du nombre de clics dans Google Search Console** *(noté le 18/12/2026)* : analyser les requêtes/impressions, améliorer le CTR (titres & meta descriptions), le positionnement des pages clés et la visibilité organique.

