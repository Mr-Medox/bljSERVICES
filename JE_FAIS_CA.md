# 📝 JE FAIS ÇA — Journal Chronologique des Travaux (BLJ Services)

> Historique complet de tout ce qui a été réalisé sur le projet **`bljSERVICES`** (`https://bljservices.com`), classé par date avec le titre de chaque action.

---

## 📅 18 – 20 Novembre 2026 *(Commit `35d5d75` — `20/11`)*

### 1. Fondations SEO Techniques (Phase 1)
- **Création du Sitemap dynamique** : `src/app/sitemap.ts`
- **Configuration `robots.ts`** (autorisation Google + bots IA : `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`) : `src/app/robots.ts`
- **Données structurées Schema.org JSON-LD** (`Organization`, `ProfessionalService`, `WebSite`, `FAQPage`) : `src/components/StructuredData.tsx`
- **Métadonnées locales Casablanca/Maroc, Open Graph & Twitter Cards** : `src/app/layout.tsx`
- **Manifest PWA & Vérification Google Search Console** : `public/manifest.json`, `public/google40e1f66382f7939c.html`

### 2. Contenu SEO Initial & FAQ (Phase 2)
- **Création de la section FAQ bilingue (FR/EN)** : `src/components/FAQ.tsx` et intégration dans `src/app/(public)/page.tsx`
- **Création du Blog & des 3 premiers articles piliers** : `src/data/blogPosts.ts`, `src/app/(public)/blog/page.tsx`, `src/app/(public)/blog/[slug]/page.tsx`

---

## 📅 24 Novembre 2026 *(Commit `e01336c` — `24`)*

### 3. Pages Services Dédiées, GEO (`llms.txt`) & Témoignages (Phases 2, 3 & 4)
- **Création des 3 premières pages de services SEO** (`/services/creation-site-web-casablanca`, `/services/site-ecommerce-casablanca`, `/services/marketing-digital-casablanca`) : `src/data/servicesData.ts`, `src/app/(public)/services/[slug]/page.tsx`
- **Création des fichiers de contexte IA (GEO)** : `public/llms.txt`, `public/llms-full.txt`
- **Intégration des vrais avis Google 5★ + Schema `AggregateRating`** : `src/components/Testimonials.tsx`, `src/components/StructuredData.tsx`
- **Ajout du 4ème article de blog (Paiement CMI E-commerce Maroc)** : `src/data/blogPosts.ts`
- **Mise à jour navigation & liens internes** : `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/context/LanguageContext.tsx`

### 4. Optimisation Conversion & Tracking GA4 (Phase 5)
- **Tracking événements GA4** (`click_whatsapp`, `generate_lead`, `schedule_meeting`) : `src/lib/gtag.ts`
- **Message WhatsApp pré-rempli & suivi formulaire/RDV** : `src/components/WhatsAppButton.tsx`, `src/components/Contact.tsx`, `src/components/MeetingModal.tsx`

---

## 📅 25 Novembre 2026 *(Commit `4a79511` — `aeo`)*

### 5. Implémentation Complète de l'AEO (*Answer Engine Optimization*)
- **Ajout des schémas AEO dans `StructuredData.tsx`** : `SpeakableSpecification`, `HowTo` (4 étapes), `BreadcrumbList`, `SearchAction`
- **Marquage vocal `.speakable-answer`** sur les réponses FAQ : `src/components/FAQ.tsx`
- **Création du manifeste AI Plugin** : `public/.well-known/ai-plugin.json`
- **Enrichissement AEO de `llms.txt` & `llms-full.txt`** (résumé vocal, 10+ Q&As dont darija, tableau comparatif)
- **Meta description *Answer-First*** (note 5/5 + prix dès 1 799 DH) : `src/app/layout.tsx`
- **Ajout du 5ème article de blog (Guide SEO & AEO au Maroc)** : `src/data/blogPosts.ts`

---

## 📅 26 Novembre 2026

### 6. Vérification en ligne & Google Search Console
- **Contrôle live du serveur (`bljservices.com`)** : confirmation `HTTP 200 OK` sur les pages services et `11 URLs` dans `sitemap.xml`
- **Diagnostic Google Search Console** : identification de la propriété `https://www.bljservices.com/` et validation de l'indexation avec `5 extraits d'avis valides détectés`

---

## 📅 1 Décembre 2026 *(En attente de `git push`)*

### 7. Audit des 5 Priorités Google & Plan AIO + SXO
- **Rédaction de l'audit complet, des solutions et du plan AIO + SXO** dans `ROADMAP_SEO_GEO_BLJ.md` (section isolée en fin de fichier)

### 8. Étape 2 — SEO Visible Accueil & SXO (*Search Experience Optimization*)
- **Optimisation configuration Next.js** (`compress: true`, formats `avif` & `webp`) : `next.config.mjs`
- **Intégration des mots-clés cibles sur la page d'accueil** (*Agence web Casablanca*, *Création site web Casablanca*, *Agence digitale Maroc*) + alignement `5.0/5` & vrai avis Google : `src/components/Hero.tsx`, `src/context/LanguageContext.tsx`, `src/components/About.tsx`, `src/components/WhyChooseUs.tsx`
- **Rendu SSR + cartes cliquables + `<Image />` optimisé** (suppression de `if (!mounted) return null;`) : `src/components/Services.tsx`
- **Création de la page 404 personnalisée** : `src/app/not-found.tsx`
- **Ajout de la recherche (`?q=`) et des filtres par catégorie sur le Blog** : `src/components/BlogListClient.tsx`, `src/app/(public)/blog/page.tsx`

### 9. Étape 3 — Études de Cas Portfolio & Pack AIO / E-E-A-T
- **Création des pages dynamiques d'Études de Cas** (Schema `CreativeWork`, description, tags, lien live) : `src/app/(public)/portfolio/[slug]/page.tsx`
- **Liens internes vers études de cas + `alt` SEO sur les cartes projets** : `src/components/ProjectCard.tsx`
- **Création du fichier JSON structuré pour agents IA** : `public/agency.json` et mise à jour de `public/.well-known/ai-plugin.json`
- **Création des pages légales E-E-A-T** et ajout dans le footer : `src/app/(public)/mentions-legales/page.tsx`, `src/app/(public)/politique-confidentialite/page.tsx`, `src/components/Footer.tsx`
- **Mise à jour du Sitemap dynamique** (inclusion automatique de `/portfolio/[slug]` et pages légales) : `src/app/sitemap.ts`

---

## 📅 2 Décembre 2026 *(Aujourd'hui — En attente de `git push`)*

### 10. Finition Design Hero & Pages Dédiées pour Tous les Services
- **Amélioration du badge Hero en style Dark Luxury sans icônes** : `src/components/Hero.tsx`
- **Ajout des 3 nouvelles pages de services dédiées** (`/services/gestion-reseaux-sociaux-casablanca`, `/services/design-graphique-casablanca`, `/services/creation-contenu-video-casablanca`) : `src/data/servicesData.ts`
- **Liaison des 5 cartes Services & des 6 liens Footer** vers leurs pages respectives : `src/components/Services.tsx`, `src/components/Footer.tsx`
- **Mise à jour des fichiers IA avec les 6 pages services** : `public/llms.txt`, `public/agency.json`
- **Création de ce journal chronologique** : `JE_FAIS_CA.md`


---

## 📅 21 – 23 Décembre 2026 *(Commit `423ddac`)*

### 11. Animation Venom Header, Déploiement Hostinger & Sitemap Live
- **Ajout de l'effet cordes blanches style Venom** sur le bouton *Parlons-en / Let's Talk* du header : `src/components/VenomSymbioteEffect.tsx`, `src/components/Navbar.tsx`
- **Déploiement sur Hostinger** (`bljservices.com`) et vérification live de la Meta Description + `sitemap.xml` (**23 URLs actives**)
- **Re-soumission de `sitemap.xml` dans Google Search Console** (`https://www.bljservices.com/`)
- **Réorganisation de `ROADMAP_SEO_GEO_BLJ.md`** en plan d'action priorisé *(Bing Places mis en pause)*

---

## 📅 24 Décembre 2026 *(En attente de `git push`)*

### 12. Optimisation CTR Google Search Console & Maillage Interne
- **Analyse des Performances Search Console** (558 impressions, 12 clics, position moyenne 16,1)
- **Optimisation des `metaTitle` et `metaDescription` CTR** (suppression du suffixe dupliqué et mise en avant des prix/5★) sur les 6 pages services (`src/data/servicesData.ts`) et l'article CMI (`src/data/blogPosts.ts`)
- **Ajout de `BreadcrumbList` Schema + `FAQPage` Schema + maillage interne intelligent** entre articles de blog et pages services : `src/app/(public)/blog/[slug]/page.tsx`, `src/app/(public)/services/[slug]/page.tsx`
- **Préparation du kit d'acquisition & autorité** : modèles d'avis Google, message WhatsApp de collecte et article LinkedIn/Medium avec backlinks


---

## 📅 28 – 29 Décembre 2026 *(En attente de `git push`)*

### 13. Correction Favicon Google, SEO Pillars & Contenu E-E-A-T
- **Correction du favicon invisible sur Google Search** : génération d'icônes haute-contraste (logo noir sur fond blanc) `src/app/favicon.ico`, `public/favicon-48.png`, `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png` + mise à jour `src/app/layout.tsx` & `public/manifest.json`
- **Création du suivi SEO complet** : `SEO_PILLARS_BLJ.md` (Technical, On-Page, Content E-E-A-T, Off-Page)
- **Mise à niveau On-Page de `/portfolio/[slug]`** : ajout de `BreadcrumbList` Schema, fil d'Ariane visible et maillage interne vers les pages services (`src/app/(public)/portfolio/[slug]/page.tsx`)
- **Renforcement E-E-A-T sur le Blog** : ajout du bloc *Expertise Vérifiée / Équipe BLJ Services* (`src/app/(public)/blog/[slug]/page.tsx`)
- **Ajout de 2 nouveaux articles Long-tail Maroc** (`src/data/blogPosts.ts`, total **7 articles**) : sites pour médecins/cliniques au Maroc & comparatif Agence web vs Freelance
- **Unification canonique & Redirection permanente `www` ➔ `https://bljservices.com`** (`next.config.mjs`)
- **Renforcement du `<h1>` sur la page d'accueil** (`src/components/Hero.tsx`, `src/context/LanguageContext.tsx`) : intégration des mots-clés cibles dans le H1

---

## 📅 30 – 31 Décembre 2026

### 14. Bing Webmaster Verification & IndexNow
- **Ajout de la balise de vérification Bing** (`msvalidate.01`) dans `src/app/layout.tsx` et validation de `https://bljservices.com/`
- **Configuration complète d'IndexNow** : création du fichier clé `public/ddc9c0bfe89a4e9f8c01ad7fad564aab.txt` et du script `scripts/indexnow-ping.mjs` pour soumettre instantanément toutes les URLs du sitemap à Bing / ChatGPT Search
