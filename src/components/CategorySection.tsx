import Link from "next/link";
import type { Article, Category } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";
import { getCategoryMeta } from "@/lib/categories";

interface CategorySectionProps {
  category: Category;
  articles: Article[];
}

export default function CategorySection({ category, articles }: CategorySectionProps) {
  const meta = getCategoryMeta(category);
  if (articles.length === 0) return null;

  return (
    <section className="border-t border-line" aria-labelledby={`${category}-heading`}>
      <div className="atlas-container py-10 md:py-14">
        <div className="mb-7 flex items-center justify-between gap-4">
          <h2
            id={`${category}-heading`}
            className="font-serif-display border-l-4 border-clay pl-4 text-2xl font-semibold uppercase tracking-wide text-ink md:text-3xl"
          >
            {meta?.label ?? category}
          </h2>
          <Link href={`/category/${category}`} className="focus-ring label-eyebrow whitespace-nowrap text-clay-dark hover:text-clay">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {articles.slice(0, 4).map((article) => (
            <ArticleCard key={article.slug} article={article} variant="compact" />
          ))}
        </div>
      </div>
    </section>
  );
}
