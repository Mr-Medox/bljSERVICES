import { redirect } from "next/navigation";

interface PortfolioProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PortfolioProjectPageProps) {
  const { slug } = await params;
  
  return {
    title: `${slug} | Portfolio | BLJ Services`,
    description: "Découvrez ce projet réalisé par BLJ Services",
  };
}

export default async function PortfolioProjectPage({ params }: PortfolioProjectPageProps) {
  const { slug } = await params;
  
  // Redirect to the static HTML file served via symlink
  // Laravel has already injected the base tag during upload
  redirect(`/projects/${slug}/index.html`);
}
