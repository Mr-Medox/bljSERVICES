# 🚀 AVANCEMENT SEO, GEO, AEO, AIO & SXO — BLJ SERVICES

> **Site :** [bljservices.com](https://bljservices.com) | **Dernière mise à jour :** 29 Décembre 2026  
> **Objectif :** Positionner BLJ Services en #1 sur Google, Bing et les moteurs IA (ChatGPT, Perplexity, Claude, Copilot).

---

## 📊 OÙ ON EN EST (VUE RAPIDE)

| Partie | Statut | Progression |
|---|:---:|:---:|
| **Code & Technique (SEO, GEO, AEO, AIO, SXO, CRO)** | ✅ Terminé 100% *(modifs du 24–29/12 prêtes pour `git push`)* | **100%** |
| **Actions Externes (Google, Bing, Avis, Backlinks, Ads)** | 🟡 En cours *(reste déploiement, Search Console & Bing Webmaster)* | **~75%** |

---

## 🎯 À FAIRE MAINTENANT (PAR ORDRE DE PRIORITÉ)

> C'est la seule liste à suivre pour avancer étape par étape.

### 1. 🚀 Hostinger — Mettre en ligne le dernier déploiement
- [x] **Déployé sur Hostinger** *(terminé le 23/12/2026 — commit `423ddac` et correction Meta Description Bing vérifiés en ligne)*.

### 2. 📈 Google Search Console — Débloquer les clics stagnants *(Priorité #1)*
- [x] **Re-soumettre `sitemap.xml` dans Google Search Console** *(terminé le 23/12/2026 — 23 URLs actives dans `sitemap.xml`)*.
- [x] **Analyser Performances Search Console & optimiser les titres/meta CTR** *(terminé le 24/12/2026 — `servicesData.ts` & `blogPosts.ts` + `BreadcrumbList` / `FAQPage` Schema & maillage interne blog ↔ services ; à déployer)*.
- [ ] Déployer (`git push` + Hostinger Redéployer), ajouter la propriété **`https://bljservices.com/`** (sans `www`) dans Google Search Console + soumettre `sitemap.xml`, puis demander l'indexation (`Demander une indexation`) pour ces URLs :
  - [ ] `https://bljservices.com/services/creation-site-web-casablanca`
  - [ ] `https://bljservices.com/services/site-ecommerce-casablanca`
  - [ ] `https://bljservices.com/blog/paiement-en-ligne-cmi-e-commerce-maroc-guide`
  - [ ] `https://bljservices.com/services/gestion-reseaux-sociaux-casablanca`
  - [ ] `https://bljservices.com/services/design-graphique-casablanca`
  - [ ] `https://bljservices.com/services/creation-contenu-video-casablanca`
  - [ ] `https://bljservices.com/blog/creer-site-web-medecin-clinique-cabinet-maroc`
  - [ ] `https://bljservices.com/blog/agence-web-vs-freelance-maroc-comparatif`

### 3. 🔎 Bing Webmaster Tools & Bing Places
- [ ] Dans **Bing Webmaster Tools** (`https://www.bing.com/webmasters`), cliquer sur **`Live URL`** → **`Request indexing`** pour `https://www.bljservices.com/` *(vérifier que l'erreur `Meta Description` a disparu)*.
- [ ] Soumettre `https://www.bljservices.com/sitemap.xml` dans **Bing Webmaster → Sitemaps**.
- [ ] ⏸️ **Bing Places *(EN PAUSE — optionnel)* :** bloqué sur la réception du code PIN par courrier postal (`22/12/2026`). Optionnel : contacter le support Bing Places pour demander une validation par e-mail (en attendant, Bing Webmaster Tools est déjà indexé ✅ pour ChatGPT / Copilot).

### 4. 📍 Google Business Profile & Avis Clients
- [x] Vérifier que la fiche **Google Business Profile** est en mode **100% en ligne / zone desservie (Casablanca, Maroc)** avec adresse masquée.
- [x] Contacter le support Google (si bloqué sur la vidéo) pour demander une validation en ligne.
- [x] Partager `https://g.page/r/CS3vt8XpRcBVEAI/review` aux clients satisfaits (objectif : passer de **4** à **15–20+ avis 5★** mentionnant *création site web / Casablanca*).

### 5. 🔗 Backlinks Marocains & Acquisition
- [x] Ajouter en bas de chaque site créé pour tes clients : `Réalisé par BLJ Services — Agence web Casablanca` avec lien vers `https://bljservices.com`.
- [x] S'inscrire sur les annuaires marocains/francophones accessibles (Pages Jaunes Maroc, Kerix, annuaires startups/agences).
- [x] Publier **1 article/mois** sur **LinkedIn Pulse** et **Medium** avec lien retour vers `bljservices.com`.
- [x] Lancer les campagnes **Meta Ads / Google Ads** *(tracking GA4 déjà prêt)*.

---

## ✅ DÉJÀ TERMINÉ (100% CODE & TECHNIQUE)

### SEO Technique & SXO
- [x] `src/app/sitemap.ts` — Sitemap dynamique (accueil, portfolio, études de cas `/portfolio/[slug]`, 6 pages services, 5 articles blog, pages légales).
- [x] `src/app/robots.ts` — Autorise Google + bots IA (`GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`, `Google-Extended`).
- [x] `src/app/layout.tsx`, `src/app/favicon.ico`, `public/favicon-48.png`, `icon-192.png`, `icon-512.png` — Métadonnées locales Casablanca/Maroc, Meta Description **153 caractères** et **Favicon haute-contraste** pour Google Search.
- [x] `next.config.mjs` — `compress: true`, formats images `avif` / `webp` et **redirection permanente `www` ➔ `https://bljservices.com`**.
- [x] `src/components/Hero.tsx` & `src/context/LanguageContext.tsx` — Badge Dark Luxury + mots-clés cibles dans `<h1>` et description (*Agence web Casablanca*, *Création site web Casablanca*, *Agence digitale Maroc*).
- [x] `src/components/Services.tsx` — Rendu SSR complet + 5 cartes cliquables vers leurs pages dédiées + `<Image />` optimisé.
- [x] `src/components/About.tsx` & `src/components/WhyChooseUs.tsx` — Mots-clés locaux, stat `5.0/5` et vrai avis Google vérifié.
- [x] `src/app/not-found.tsx` — Page 404 personnalisée avec liens rapides & WhatsApp.
- [x] `src/app/(public)/blog/page.tsx` + `src/components/BlogListClient.tsx` — Barre de recherche `?q=` + filtres par catégorie.
- [x] `src/app/(public)/blog/[slug]/page.tsx` & `src/app/(public)/services/[slug]/page.tsx` — `BreadcrumbList` Schema, `FAQPage` Schema (par service) et maillage interne intelligent blog ↔ services.
- [x] `public/manifest.json` & `public/google40e1f66382f7939c.html` — PWA & vérification Google Search Console.

### Contenu, 6 Pages Services & Études de Cas
- [x] **6 pages services dédiées** (`src/data/servicesData.ts`, `/services/[slug]`) :
  1. `/services/creation-site-web-casablanca`
  2. `/services/site-ecommerce-casablanca`
  3. `/services/marketing-digital-casablanca`
  4. `/services/gestion-reseaux-sociaux-casablanca`
  5. `/services/design-graphique-casablanca`
  6. `/services/creation-contenu-video-casablanca`
- [x] **7 articles de blog SEO/AEO & E-E-A-T** (`src/data/blogPosts.ts`, `/blog/[slug]` avec bloc auteur vérifié) — incluant médecins/cliniques Maroc & comparatif agence vs freelance.
- [x] **Études de cas Portfolio** (`/portfolio/[slug]/page.tsx` + `src/components/ProjectCard.tsx` avec `CreativeWork`, `BreadcrumbList` Schema, maillage interne services & `alt` SEO).
- [x] **Section Témoignages Google** (`src/components/Testimonials.tsx`) — 4 vrais avis 5★ + lien Google Reviews.
- [x] **Pages légales E-E-A-T** (`/mentions-legales`, `/politique-confidentialite`) liées dans `src/components/Footer.tsx`.

### GEO, AEO & AIO (Optimisation IA & Assistants Vocaux)
- [x] `src/components/StructuredData.tsx` — `Organization`, `ProfessionalService`, `WebSite` (`SearchAction`), `FAQPage`, `AggregateRating` (5.0/5), `SpeakableSpecification`, `BreadcrumbList`, `HowTo`.
- [x] `src/components/FAQ.tsx` — 6 Q&As bilingues FR/EN + classe `.speakable-answer`.
- [x] `public/llms.txt` & `public/llms-full.txt` — Base de connaissances IA complète (FR + darija + tableau comparatif).
- [x] `public/agency.json` & `public/.well-known/ai-plugin.json` — Données JSON machine-readable pour agents IA.

### Conversion, CRO & UI
- [x] `src/lib/gtag.ts` — Événements GA4 (`click_whatsapp`, `generate_lead`, `schedule_meeting`).
- [x] `src/components/WhatsAppButton.tsx`, `Contact.tsx`, `MeetingModal.tsx` — Conversion optimisée & message WhatsApp pré-rempli.
- [x] `src/components/VenomSymbioteEffect.tsx` & `Navbar.tsx` — Animation cordes blanches style Venom sur le bouton *Parlons-en / Let's Talk* du header.

### Profils Externes Déjà Actifs
- [x] **Google Search Console** — Validé (`https://www.bljservices.com/`).
- [x] **Bing Webmaster Tools** — Site indexé.
- [x] **Sortlist Maroc** — [sortlist.fr/agency/blj-services](https://www.sortlist.fr/agency/blj-services)
- [x] **Clutch.co** — [clutch.co/profile/blj-services](https://clutch.co/profile/blj-services)

---

> 📝 **Historique daté de tout ce qui a été fait :** voir [JE_FAIS_CA.md](./JE_FAIS_CA.md).
