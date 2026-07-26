import { Metadata } from "next";
import { getPublishedProjects } from "@/lib/api/server-projects";
import { ProjectCardData } from "@/components/ProjectCard";
import PortfolioPageClient from "./PortfolioPageClient";

export const metadata: Metadata = {
  title: "Portfolio | BLJ Services",
  description:
    "Découvrez nos réalisations — sites web, e-commerce et applications qui ont transformé les entreprises de nos clients.",
  openGraph: {
    title: "Portfolio | BLJ Services",
    description: "Découvrez les projets qui ont transformé nos clients.",
    url: "https://bljservices.com/portfolio",
    siteName: "BLJ Services",
    type: "website",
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
