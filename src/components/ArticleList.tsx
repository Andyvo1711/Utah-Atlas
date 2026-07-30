import type { Article, ArticleSummary } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface ArticleListProps {
  articles: (Article | ArticleSummary)[];
  emptyMessage?: string;
}

export default function ArticleList({
  articles,
  emptyMessage = "No stories are available in this section yet. Check back soon.",
}: ArticleListProps) {
  if (articles.length === 0) {
    return (
      <div className="border border-dashed border-line px-6 py-16 text-center">
        <p className="text-ink-soft">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} variant="compact" />
      ))}
    </div>
  );
}
