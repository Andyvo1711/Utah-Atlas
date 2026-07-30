import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, type Article } from "@/types/article";
import { getArticlesByCategory, getArticlesByCategories } from "@/lib/articles";
import { getCategoryMeta, GROWTH_CATEGORIES } from "@/lib/categories";
import { getLocationsByRegion } from "@/lib/locations";
import { paginate } from "@/lib/pagination";
import { buildMetadata } from "@/lib/metadata";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";
import ArticleCard from "@/components/ArticleCard";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  if (!meta) return { title: "Section Not Found | Utah Atlas" };
  return buildMetadata({
    title: meta.label,
    description: meta.description,
    path: `/category/${meta.slug}`,
  });
}

const REGIONS: { label: string; region: "North" | "Central" | "South" }[] = [
  { label: "North", region: "North" },
  { label: "Central", region: "Central" },
  { label: "South", region: "South" },
];

const DATA_LABELS = ["Housing", "Jobs", "Technology", "Small Business", "Energy"];

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { category } = await params;
  const { page } = await searchParams;
  const meta = getCategoryMeta(category);
  if (!meta) notFound();

  const articles =
    meta.slug === "business" ? getArticlesByCategories(GROWTH_CATEGORIES) : getArticlesByCategory(meta.slug);
  const isFirstPage = !page || page === "1";
  const feature = isFirstPage ? articles[0] : null;
  const listSource = isFirstPage ? articles.slice(1) : articles;
  const pageResult = paginate(listSource, page, 12);

  return (
    <div>
      <div className="atlas-container pt-8 md:pt-12">
        <AtlasBreadcrumb segments={[{ label: meta.breadcrumbLabel }]} />
        <header className="mt-6 max-w-2xl border-b border-line pb-10">
          <p className="label-eyebrow text-forest">Section</p>
          <h1 className="font-serif-display mt-2 text-4xl font-semibold text-ink md:text-5xl">{meta.label}</h1>
          <p className="font-serif-display mt-4 text-xl italic text-ink-soft">&ldquo;{meta.quote}&rdquo;</p>
          <p className="mt-4 text-ink-soft leading-relaxed">{meta.description}</p>
        </header>
      </div>

      {meta.slug === "communities" && (
        <div className="atlas-container mt-10 grid grid-cols-3 gap-x-6 gap-y-8 border-b border-line pb-10">
          {REGIONS.map(({ label, region }) => (
            <div key={region}>
              <p className="label-eyebrow border-b border-line pb-2 text-ink-soft">{label}</p>
              <ul className="mt-3 space-y-2">
                {getLocationsByRegion(region).map((location) => (
                  <li key={location.slug}>
                    <Link href={`/local/${location.slug}`} className="focus-ring text-sm text-ink hover:text-clay">
                      {location.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {meta.slug === "business" && (
        <div className="atlas-container mt-10 border-b border-line pb-10">
          <div className="border border-line bg-paper-light p-6 max-w-md">
            <p className="label-eyebrow text-ink-soft">Utah Growth Index</p>
            <ul className="mt-4 divide-y divide-line">
              {DATA_LABELS.map((label) => (
                <li key={label} className="flex items-center justify-between py-3">
                  <span className="text-sm text-ink">{label}</span>
                  <span className="label-eyebrow text-stone-dark">Tracking</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {feature && meta.slug === "parks" && (
        <div className="mt-10 bg-forest-dark px-6 py-10 text-paper-light md:px-10">
          <div className="atlas-container">
            <ArticleCardOnDark feature={feature} />
          </div>
        </div>
      )}

      {feature && meta.slug !== "parks" && (
        <div className="atlas-container mt-10">
          <ArticleCard article={feature} variant={meta.slug === "beauty-wellness" ? "portrait" : "feature"} />
        </div>
      )}

      <div className="atlas-container mt-14">
        <p className="label-eyebrow mb-6 text-ink-soft">
          {pageResult.totalItems} {pageResult.totalItems === 1 ? "story" : "stories"} in {meta.editorialName}
        </p>
        <ArticleList articles={pageResult.items} />
        <div className="mt-14">
          <Pagination currentPage={pageResult.currentPage} totalPages={pageResult.totalPages} basePath={`/category/${meta.slug}`} />
        </div>
      </div>
    </div>
  );
}

function ArticleCardOnDark({ feature }: { feature: Article }) {
  return (
    <Link href={`/article/${feature.slug}`} className="focus-ring group block max-w-2xl">
      <p className="label-eyebrow text-stone">Field Report</p>
      <span className="font-serif-display mt-2 block text-2xl font-semibold text-white group-hover:text-stone transition-colors md:text-3xl">
        {feature.title}
      </span>
      <span className="mt-3 block text-paper-light/80 leading-relaxed">{feature.excerpt}</span>
    </Link>
  );
}
