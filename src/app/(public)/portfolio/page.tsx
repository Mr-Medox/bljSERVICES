import { Metadata } from "next";
import { getPublishedProjects } from "@/lib/api/server-projects";
import { ProjectCardData } from "@/components/ProjectCard";
import PortfolioPageClient from "./PortfolioPageClient";

export const metadata: Metadata = {
  title: "Portfolio — Nos Réalisations Web & Digitales",
  description:
    "Découvrez les projets réalisés par BLJ Services à Casablanca : sites web vitrines, boutiques e-commerce, applications web et campagnes digitales qui ont transformé la présence en ligne de nos clients au Maroc.",
  keywords: [
    "portfolio agence web Casablanca",
    "réalisations site web Maroc",
    "projets digitaux Casablanca",
    "exemples sites web Maroc",
    "BLJ Services portfolio",
  ],
  openGraph: {
    title: "Portfolio | BLJ Services — Nos Réalisations Digitales à Casablanca",
    description:
      "Sites web, e-commerce, applications et campagnes digitales réalisés par BLJ Services pour des entreprises au Maroc.",
    url: "https://bljservices.com/portfolio",
    siteName: "BLJ Services",
    type: "website",
    images: [
      {
        url: "https://bljservices.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Portfolio BLJ Services — Agence Digitale Casablanca",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio BLJ Services — Réalisations Web à Casablanca",
    description:
      "Découvrez nos projets : sites vitrines, e-commerce, applications web et campagnes de marketing digital au Maroc.",
    images: ["https://bljservices.com/logo.png"],
  },
  alternates: {
    canonical: "https://bljservices.com/portfolio",
  },
};

// ISR — revalidate every 60 seconds
export const revalidate = 60;

export default async function PortfolioPage() {
  const projects = await getPublishedProjects();

  // Map backend Project[] → ProjectCardData[]
  // Pass BOTH category languages so the client component can pick based on user language
  const cards: ProjectCardData[] = projects.map((p) => ({
    title: p.title,
    category: p.category?.fr ?? p.category?.en ?? "",
    category_fr: p.category?.fr ?? "",
    category_en: p.category?.en ?? "",
    type: p.type ?? "",
    image: p.image ?? "",
    slug: p.slug,
    url: p.url,
    deployment_type: p.deployment_type,
    featured: p.featured ?? false,
  }));

  return <PortfolioPageClient projects={cards} totalCount={cards.length} />;
}
