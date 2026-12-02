"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { BlogPost } from "@/data/blogPosts";
import { ArrowUpRight, Clock, Calendar, Search, X } from "lucide-react";

interface BlogListClientProps {
  posts: BlogPost[];
}

export default function BlogListClient({ posts }: BlogListClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [posts, query, selectedCategory]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value.trim()) {
      params.set("q", value.trim());
    } else {
      params.delete("q");
    }
    const qs = params.toString();
    router.replace(qs ? `/blog?${qs}` : "/blog", { scroll: false });
  };

  return (
    <div className="space-y-8">
      {/* Search & Category Filters */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Rechercher un guide (ex: CMI, prix, SEO, AEO)..."
            aria-label="Rechercher un article sur le blog"
            className="w-full pl-11 pr-10 py-3 rounded-full bg-neutral-900/80 border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-400/50 transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              aria-label="Effacer la recherche"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? "bg-white text-black shadow-lg"
                  : "bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat === "All" ? "Tous les articles" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Post Grid */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-16 rounded-3xl bg-neutral-950/60 border border-white/10 space-y-3">
          <p className="text-gray-300 font-semibold">
            Aucun article trouvé pour &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              handleQueryChange("");
            }}
            className="text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between rounded-3xl bg-neutral-950/70 border border-white/10 p-6 sm:p-7 hover:border-white/30 hover:bg-neutral-900/60 transition-all duration-300 shadow-xl hover:-translate-y-1.5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-medium text-amber-300">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <Clock size={12} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h2 className="text-xl font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 font-light">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Calendar size={12} />
                  <span>{post.publishedAt}</span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-white group-hover:text-amber-300 transition-colors"
                >
                  Lire l&apos;article
                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
