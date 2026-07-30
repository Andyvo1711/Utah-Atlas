import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticles } from "@/lib/articles";
import { paginate } from "@/lib/pagination";
import { buildMetadata } from "@/lib/metadata";
import { MAIN_NAV } from "@/lib/nav";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";

interface ArchivePageProps {
  searchParams: Promise<{ page?: string }>;
}

export const metadata: Metadata = buildMetadata({
  title: "Atlas Archive",
  description: "The complete, paginated archive of every Utah Atlas story across the state.",
  path: "/archive",
});

export default async function ArchivePage({ searchParams }: ArchivePageProps) {
  const { page } = await searchParams;
  const articles = getAllArticles();
  const pageResult = paginate(articles, page, 12);

  return (
    <div>
      <div className="atlas-container pt-8 md:pt-12">
        <AtlasBreadcrumb segments={[{ label: "ATLAS ARCHIVE" }]} />
        <header className="mt-6 max-w-2xl border-b border-line pb-10">
          <p className="label-eyebrow text-forest">The Complete Record</p>
          <h1 className="font-serif-display mt-2 text-4xl font-semibold text-ink md:text-5xl">Atlas Archive</h1>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Explore more stories from across Utah — {articles.length} stories and growing.
          </p>
        </header>
        <nav aria-label="Browse by section" className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {MAIN_NAV.map((item) => (
            <Link key={item.href} href={item.href} className="focus-ring label-eyebrow text-clay-dark hover:text-clay">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="atlas-container mt-12">
        <ArticleList articles={pageResult.items} />
        <div className="mt-14">
          <Pagination currentPage={pageResult.currentPage} totalPages={pageResult.totalPages} basePath="/archive" />
        </div>
      </div>
    </div>
  );
}
