import type { Metadata } from "next";
import { getArticlesByTag } from "@/lib/articles";
import { getAllTags } from "@/lib/tags";
import { paginate } from "@/lib/pagination";
import { buildMetadata } from "@/lib/metadata";
import { tagLabel, normalizeSlug } from "@/lib/utils";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";

interface TagPageProps {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const normalized = normalizeSlug(tag);
  return buildMetadata({
    title: `Tag: ${tagLabel(normalized)}`,
    description: `Utah Atlas stories tagged ${tagLabel(normalized)}.`,
    path: `/tag/${normalized}`,
  });
}

export default async function TagPage({ params, searchParams }: TagPageProps) {
  const { tag } = await params;
  const { page } = await searchParams;
  const normalized = normalizeSlug(tag);
  const articles = getArticlesByTag(normalized);
  const pageResult = paginate(articles, page, 12);

  return (
    <div>
      <div className="atlas-container pt-8 md:pt-12">
        <AtlasBreadcrumb segments={[{ label: "TAG" }, { label: tagLabel(normalized).toUpperCase() }]} />
        <header className="mt-6 max-w-2xl border-b border-line pb-10">
          <p className="label-eyebrow text-forest">Tag</p>
          <h1 className="font-serif-display mt-2 text-4xl font-semibold text-ink md:text-5xl">
            {tagLabel(normalized)}
          </h1>
          <p className="mt-4 text-ink-soft leading-relaxed">
            {pageResult.totalItems} {pageResult.totalItems === 1 ? "story" : "stories"} tagged &ldquo;
            {tagLabel(normalized)}&rdquo; across Utah Atlas.
          </p>
        </header>
      </div>

      <div className="atlas-container mt-10">
        <ArticleList
          articles={pageResult.items}
          emptyMessage="No stories carry this tag yet. Explore the Atlas Archive for more Utah coverage."
        />
        <div className="mt-14">
          <Pagination currentPage={pageResult.currentPage} totalPages={pageResult.totalPages} basePath={`/tag/${normalized}`} />
        </div>
      </div>
    </div>
  );
}
