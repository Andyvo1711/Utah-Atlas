import Link from "next/link";
import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";
import { MAIN_NAV } from "@/lib/nav";

interface AtlasArchiveProps {
  articles: Article[];
  totalCount: number;
}

export default function AtlasArchive({ articles, totalCount }: AtlasArchiveProps) {
  return (
    <section className="border-t border-line bg-paper" aria-labelledby="archive-heading">
      <div className="atlas-container py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="label-eyebrow text-forest">Chapter 10</p>
            <h2 id="archive-heading" className="font-serif-display mt-2 text-3xl font-semibold text-ink md:text-4xl">
              Atlas Archive
            </h2>
            <p className="mt-3 max-w-md text-ink-soft">Explore more stories from across Utah.</p>
          </div>
          <Link href="/archive" className="focus-ring label-eyebrow text-clay-dark hover:text-clay">
            View Full Archive →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} variant="compact" />
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <nav aria-label="Archive sections" className="flex flex-wrap gap-x-6 gap-y-2">
            {MAIN_NAV.map((item) => (
              <Link key={item.href} href={item.href} className="focus-ring label-eyebrow text-ink-soft hover:text-clay">
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="text-sm text-ink-soft">
            {totalCount} stories archived and growing — this page shows a curated selection.
          </p>
        </div>
      </div>
    </section>
  );
}
