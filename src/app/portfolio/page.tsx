import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { getPublishedProjects } from "@/lib/api/server-projects";

export const metadata: Metadata = {
  title: "Portfolio | BLJ Services",
  description: "Découvrez nos réalisations et projets web",
};

// Enable ISR - revalidate every 60 seconds
export const revalidate = 60;

export default async function PortfolioPage() {
  // Fetch published projects from backend
  const projects = await getPublishedProjects();

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
            Notre Portfolio
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Découvrez nos réalisations et projets web qui ont aidé nos clients à réussir
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {projects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">Aucun projet disponible pour le moment</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/portfolio/${project.slug}`}
                  className="group"
                >
                  <div className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-300 hover:scale-[1.02]">
                    {/* Image */}
                    <div className="relative h-64 w-full overflow-hidden bg-neutral-800">
                      <Image
                        src={project.image || '/placeholder.png'}
                        alt={project.title}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      
                      {project.featured && (
                        <div className="absolute top-4 left-4">
                          <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <Star size={12} className="fill-white" />
                            Featured
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-400 uppercase tracking-wider mb-3">
                        {project.category.en}
                      </p>
                      {project.description.en && (
                        <p className="text-gray-300 text-sm line-clamp-2">
                          {project.description.en}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
