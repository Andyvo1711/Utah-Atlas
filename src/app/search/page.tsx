import type { Metadata } from "next";
import { Search } from "lucide-react";
import { searchArticles } from "@/lib/search";
import { paginate } from "@/lib/pagination";
import { buildMetadata } from "@/lib/metadata";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q : "";
  return buildMetadata({
    title: query ? `Search: ${query}` : "Search",
    description: "Search Utah Atlas for stories across every community, park, and chapter of the state.",
    path: "/search",
  });
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, page } = await searchParams;
  const query = typeof q === "string" ? q : "";
  const results = searchArticles(query);
  const pageResult = paginate(results, page, 12);

  return (
    <div>
      <div className="atlas-container pt-8 md:pt-12">
        <AtlasBreadcrumb segments={[{ label: "SEARCH" }]} />
        <header className="mt-6 max-w-2xl border-b border-line pb-10">
          <p className="label-eyebrow flex items-center gap-2 text-forest">
            <Search size={14} aria-hidden="true" /> Search
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-semibold text-ink md:text-5xl">
            {query ? `Results for "${query}"` : "Search Utah Atlas"}
          </h1>
          <form action="/search" method="get" role="search" className="mt-8 flex items-center gap-3 border-b-2 border-ink pb-3">
            <label htmlFor="search-page-input" className="sr-only">
              Search articles
            </label>
            <input
              id="search-page-input"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Search communities, parks, stories…"
              className="focus-ring w-full bg-transparent font-serif-display text-xl text-ink placeholder:text-ink-soft outline-none"
            />
            <button type="submit" className="focus-ring label-eyebrow text-clay-dark hover:text-clay">
              Go
            </button>
          </form>
        </header>
      </div>

      <div className="atlas-container mt-10">
        {query ? (
          <p className="label-eyebrow mb-6 text-ink-soft">
            {pageResult.totalItems} {pageResult.totalItems === 1 ? "result" : "results"}
          </p>
        ) : null}
        <ArticleList
          articles={pageResult.items}
          emptyMessage={
            query
              ? `No stories matched "${query}". Try a different community, park, or topic.`
              : "Enter a search term above to explore Utah Atlas."
          }
        />
        <div className="mt-14">
          <Pagination
            currentPage={pageResult.currentPage}
            totalPages={pageResult.totalPages}
            basePath="/search"
            searchParams={{ q: query || undefined }}
          />
        </div>
      </div>
    </div>
  );
}
