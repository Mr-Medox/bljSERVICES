import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/context/LanguageContext";
import Providers from "@/components/Providers";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import StructuredData from "@/components/StructuredData";

const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

const baseUrl = "https://bljservices.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: {
    default: "BLJ Services | Agence Digitale Créative à Casablanca, Maroc",
    template: "%s | BLJ Services — Agence Digitale Casablanca",
  },

  description:
    "BLJ Services, agence web et digitale #1 à Casablanca (5/5 Google). Création site web dès 1 799 DH, e-commerce, marketing digital et vidéo. Devis gratuit.",

  keywords: [
    "agence digitale Casablanca",
    "agence web Casablanca",
    "création site web Maroc",
    "création site internet Casablanca",
    "agence marketing digital Maroc",
    "développement web Casablanca",
    "site e-commerce Maroc",
    "community management Casablanca",
    "gestion réseaux sociaux Maroc",
    "design graphique Casablanca",
    "identité visuelle Maroc",
    "production vidéo Casablanca",
    "SEO Maroc",
    "publicité digitale Casablanca",
    "agence créative Maroc",
    "BLJ Services",
    "landing page Maroc",
    "branding Casablanca",
    "site vitrine Casablanca",
    "web agency Morocco",
  ],

  authors: [{ name: "BLJ Services", url: baseUrl }],
  creator: "BLJ Services",
  publisher: "BLJ Services",

  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },

  alternates: {
    canonical: baseUrl,
    languages: {
      "fr-MA": baseUrl,
      "en": baseUrl,
    },
  },

  openGraph: {
    type: "website",
    locale: "fr_MA",
    alternateLocale: "en_US",
    url: baseUrl,
    siteName: "BLJ Services",
    title: "BLJ Services | Agence Digitale Créative à Casablanca",
    description:
      "Agence digitale créative à Casablanca — Création de sites web sur mesure, marketing digital, réseaux sociaux, design graphique et production vidéo. Transformez votre présence digitale avec BLJ Services.",
    images: [
      {
        url: `${baseUrl}/logo.png`,
        width: 1200,
        height: 630,
        alt: "BLJ Services — Agence Digitale Créative à Casablanca, Maroc",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "BLJ Services | Agence Digitale Créative à Casablanca",
    description:
      "Création de sites web, marketing digital, réseaux sociaux, design et production vidéo. Agence créative premium à Casablanca, Maroc.",
    images: [`${baseUrl}/logo.png`],
    creator: "@bljservices",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  manifest: "/manifest.json",

  category: "technology",

  other: {
    "msvalidate.01": "82C188287364BA39AC4830B0234ED0F4",
    "geo.region": "MA-CAS",
    "geo.placename": "Casablanca",
    "geo.position": "33.5731;-7.5898",
    "ICBM": "33.5731, -7.5898",
    "og:locality": "Casablanca",
    "og:country-name": "Morocco",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png" />
        <link rel="icon" href="/icon-192.png" sizes="192x192" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={`${outfit.className} bg-background text-foreground`}>
        <StructuredData />
        <GoogleAnalytics />
        <Providers>
          <LanguageProvider>
            {children}
            <Toaster position="top-right" richColors />
          </LanguageProvider>
        </Providers>
      </body>
    </html>
  );
}
