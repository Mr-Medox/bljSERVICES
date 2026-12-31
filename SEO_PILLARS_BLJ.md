# 🎯 خطة عمل SEO الشاملة — BLJ Services (متابعة التقدم)

> **الموقع:** [bljservices.com](https://bljservices.com) | **آخر تحديث:** 29 ديسمبر 2026  
> **الهدف:** تتبع التقدم فالأعمدة الأربعة ديال Google SEO خطوة بخطوة حتى نوصلو للصفحة الأولى.

---

## 📊 التقدم العام فهاد الملف : **~76%** *(19 / 25 مهمة)*

| العمود | المهام المنجزة | التقدم | الأولوية |
|---|:---:|:---:|---|
| **1. Technical SEO** *(الزحف، الفهرسة، التحويلات)* | 6 / 6 | **100%** | ✅ سالا فالكود |
| **2. On-Page SEO** *(H1، الروابط الداخلية، URL)* | 5 / 5 | **100%** | ✅ سالا فالكود |
| **3. Content SEO** *(E-E-A-T، النية، الكلمات)* | 6 / 7 | **~86%** | 🟢 شبه سالا (باقي غير جمع التقييمات) |
| **4. Off-Page SEO** *(الباكلينكات، السمعة، PR)* | 2 / 7 | **~29%** | 🔥🔥🔥 **الأولوية القصوى للصفحة 1** |

---

## 1️⃣ Technical SEO (الـ SEO التقني — الساس ديال الموقع)

- [x] **Crawling (الزحف)** — الصفحات خدامة بـ SSR (`Next.js`) و `Services.tsx` كيتقرا مباشرة بلا حجب JS.
- [x] **robots.txt** (`src/app/robots.ts`) — مانع `/admin/` و `/api/` وفاتح الباقي لـ Google و `GPTBot`, `ClaudeBot`, `PerplexityBot`.
- [x] **Sitemap** (`src/app/sitemap.ts`) — كيجينيري **23 رابط** أوتوماتيكياً وتم إرساله لـ Google Search Console.
- [x] **Noindex للصفحة الخاصة** (`src/app/(public)/merci/page.tsx`) — محمية بـ `index: false` باش ما تزاحمش الصفحات المهمة.
- [x] **Favicon Google Search haute-contraste** *(29/12/2026)* — لوغو كحل على خلفية بيضاء (`src/app/favicon.ico`, `public/favicon-48.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`) + `layout.tsx` & `manifest.json`.
- [x] **IndexNow (Bing & ChatGPT Instant Indexing)** *(31/12/2026)* — ملف المفتاح `public/ddc9c0bfe89a4e9f8c01ad7fad564aab.txt` + سكريبت الإرسال الفوري `scripts/indexnow-ping.mjs` *(تشغيلو بعد الديبلوي)*.
- [x] **Redirections (تحويل دائم)** *(29/12/2026)* — تحويل أوتوماتيك دائم من `www.bljservices.com` إلى `https://bljservices.com` فـ `next.config.mjs`.
- [x] **Canonicals (توحيد الرابط الأصلي)** *(29/12/2026)* — جميع الصفحات و`sitemap.xml` و`robots.ts` موحدين على `https://bljservices.com` *(تأكد فقط تضيف خاصية `https://bljservices.com/` أو Domaine `bljservices.com` فـ Search Console)*.

---

## 2️⃣ On-Page SEO (تحسين كل صفحة من الداخل)

- [x] **Heading H1** — كل صفحة عمومية فيها `<h1>` واحد فقط (`Hero`, `services`, `blog`, `portfolio`, `not-found`).
- [x] **Internal Linking (الربط الداخلي)** — ربط ذكي بين مقالات البلوج وصفحات الخدمات + `Footer.tsx` و `Services.tsx`.
- [x] **URL Friendly (روابط نظيفة)** — روابط قصيرة فيها الكلمات المفتاحية (مثل `/services/creation-site-web-casablanca`).
- [x] **تقوية H1 الصفحة الرئيسية** *(29/12/2026)* — دمج عبارة *"Agence Web & Création Site Web Casablanca — Agence Digitale Maroc"* داخل `<h1>` فـ `Hero.tsx` و `LanguageContext.tsx`.
- [x] **ربط دراسات الحالة (`Portfolio`)** *(29/12/2026)* — إضافة `BreadcrumbList` Schema + مسار التصفح + روابط داخلية لصفحات الخدمات المناسبة داخل `/portfolio/[slug]/page.tsx`.

---

## 3️⃣ Content SEO (المحتوى + E-E-A-T + نية البحث)

- [x] **Expertise (الخبرة)** — 7 مقالات متخصصة (دليل الأسعار، دليل CMI، اختيار وكالة، تسويق PME، SEO/AEO، مواقع الأطباء، وكالة vs فريلانسر).
- [x] **Trust (الثقة)** — HTTPS مفعل + صفحات `/mentions-legales` و `/politique-confidentialite` + تقييمات Google `5.0/5`.
- [x] **Search Intent (نية الباحث)** — تفريق واضح بين مقالات المعلومات (`/blog/...`) وصفحات البيع بالثمن (`/services/...`).
- [x] **Keyword Strategy (استراتيجية الكلمات)** — استهداف كلمات قوية فكازا وكلمات طويلة ساهلة (Long-tail) فالمغرب.
- [x] **Experience & E-E-A-T Author Box** *(29/12/2026)* — إضافة صندوق الخبرة والثقة فالمقالات (`blog/[slug]/page.tsx`) وقسم الخدمات المجربة فدراسات الحالة (`portfolio/[slug]/page.tsx`).
- [x] **مقالات Long-tail جديدة (ساهلة تطلع فـ الصفحة 1 فالمغرب)** *(29/12/2026)* :
  - [x] مقال: *Créer un site web pour médecin, dentiste ou clinique au Maroc en 2026*
  - [x] مقال: *Agence web vs Freelance au Maroc : Quel choix et quel budget en 2026 ?*
- [ ] **تكبير حجم الثقة (Trust Reviews)** — الوصول من 4 إلى **15–20+ تقييم Google 5★** بكلمات مفتاحية.

---

## 4️⃣ Off-Page SEO (السمعة والباكلينكات — طريق الصفحة الأولى)

- [x] **ملفات الوكالة الدولية (Authority Directories)** — تسجيل فعال على `Clutch.co` و `Sortlist.fr` وربطهم بـ `sameAs`.
- [x] **تواجد السوشيال ميديا** — Instagram و Facebook و LinkedIn مربوطين بالموقع.
- [ ] **Backlinks من مواقع الكليان (Relevant Links)** — إضافة `Réalisé par BLJ Services — Agence web Casablanca` مع رابط في Footer كل موقع كليان.
- [ x] **Authority Websites (أدلة ومواقع مغربية قوية)** — التسجيل فـ 5 أدلة ومجتمعات مقاولاتية مغربية/فرانكوفونية (Pages Jaunes Maroc, Kerix, إلخ).
- [ x] **Trusted Links Check** — مراجعة الروابط الخلفية فـ Google Search Console → *Liens* (وتجنب أي باكلينك سبام).
- [ ] **Brand Mentions (ذكر BLJ Services)** — ذكر اسم الوكالة والرابط بانتظام فـ YouTube، LinkedIn، Facebook، ومجموعات المقاولين فالمغرب.
- [x ] **Digital PR (العلاقات الرقمية)** — نشر **مقال شهري** على LinkedIn Pulse و Medium أو Guest Post مع مدونة مغربية برابط راجع لـ `bljservices.com`.

---

## 5️⃣ مهام مباشرة بعد الديبلوي (Google Search Console)

- [x] **الديبلوي أونلاين:** `git push` + **Hostinger Redéployer** *(تم التحقق أونلاين يوم 30/12/2026 — تحويل `308` من `www` ➔ `https://bljservices.com` خدام و`sitemap.xml` فيه 25 رابط)*.
- [x] **إضافة الخاصية الرسمية فـ Google Search Console:** *(30/12/2026)* تمت إضافة **`https://bljservices.com/`** بدون `www` وتفعيلها بنجاح.
- [ ] **إرسال `sitemap.xml` فـ الخاصية الجديدة:** صيفط `sitemap.xml` باش يطلعو **الـ 7 مقالات** + **الـ 6 صفحات خدمات** + **دراسات الحالة** + **اللوغو الجديد الكحل** فـ نتائج Google.
