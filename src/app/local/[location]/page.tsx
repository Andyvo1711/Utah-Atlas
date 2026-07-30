import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCATIONS } from "@/types/article";
import { getArticlesByLocation } from "@/lib/articles";
import { getLocationMeta } from "@/lib/locations";
import { paginate } from "@/lib/pagination";
import { buildMetadata } from "@/lib/metadata";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";
import ArticleCard from "@/components/ArticleCard";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";

interface LocalPageProps {
  params: Promise<{ location: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  return LOCATIONS.map((location) => ({ location }));
}

export async function generateMetadata({ params }: LocalPageProps): Promise<Metadata> {
  const { location } = await params;
  const meta = getLocationMeta(location);
  if (!meta) return { title: "Community Not Found | Utah Atlas" };
  return buildMetadata({
    title: meta.label,
    description: meta.description,
    path: `/local/${meta.slug}`,
  });
}

export default async function LocalPage({ params, searchParams }: LocalPageProps) {
  const { location } = await params;
  const { page } = await searchParams;
  const meta = getLocationMeta(location);
  if (!meta) notFound();

  const articles = getArticlesByLocation(meta.slug);
  const isFirstPage = !page || page === "1";
  const feature = isFirstPage ? articles[0] : null;
  const listSource = isFirstPage ? articles.slice(1) : articles;
  const pageResult = paginate(listSource, page, 12);

  return (
    <div>
      <div className="atlas-container pt-8 md:pt-12">
        <AtlasBreadcrumb segments={[{ label: "COMMUNITIES", href: "/category/communities" }, { label: meta.label.toUpperCase() }]} />
        <header className="mt-6 max-w-2xl border-b border-line pb-10">
          <p className="label-eyebrow text-forest">{meta.region} Utah</p>
          <h1 className="font-serif-display mt-2 text-4xl font-semibold text-ink md:text-5xl">{meta.label}</h1>
          <p className="mt-4 text-ink-soft leading-relaxed">{meta.description}</p>
        </header>
      </div>

      {feature && (
        <div className="atlas-container mt-10">
          <ArticleCard article={feature} variant="feature" />
        </div>
      )}

      <div className="atlas-container mt-14">
        <p className="label-eyebrow mb-6 text-ink-soft">
          {pageResult.totalItems} {pageResult.totalItems === 1 ? "story" : "stories"} from {meta.label}
        </p>
        <ArticleList
          articles={pageResult.items}
          emptyMessage={`No stories from ${meta.label} yet. Check back soon as our reporting expands.`}
        />
        <div className="mt-14">
          <Pagination currentPage={pageResult.currentPage} totalPages={pageResult.totalPages} basePath={`/local/${meta.slug}`} />
        </div>
      </div>
    </div>
  );
}
