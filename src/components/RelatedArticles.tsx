import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface RelatedArticlesProps {
  articles: Article[];
}

export default function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="border-t border-line pt-10">
      <p id="related-heading" className="label-eyebrow text-clay-dark">
        Related Stories
      </p>
      <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} variant="compact" />
        ))}
      </div>
    </section>
  );
}
