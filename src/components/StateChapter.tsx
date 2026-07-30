import Link from "next/link";
import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface StateChapterProps {
  articles: Article[];
}

export default function StateChapter({ articles }: StateChapterProps) {
  if (articles.length === 0) return null;
  const [feature, ...rest] = articles;
  const medium = rest.slice(0, 2);
  const compact = rest.slice(2, 5);

  return (
    <section className="border-t border-line bg-paper" aria-labelledby="state-heading">
      <div className="atlas-container py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="label-eyebrow text-forest">Chapter 02</p>
            <h2 id="state-heading" className="font-serif-display mt-2 text-3xl font-semibold text-ink md:text-4xl">
              The State
            </h2>
            <p className="font-serif-display mt-3 max-w-md text-xl italic text-ink-soft">
              &ldquo;Every community has a different story.&rdquo;
            </p>
          </div>
          <Link href="/category/state" className="focus-ring label-eyebrow text-clay-dark hover:text-clay">
            View All State Coverage →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <ArticleCard article={feature} variant="feature" />

          <div className="flex flex-col gap-8">
            {medium.map((article) => (
              <ArticleCard key={article.slug} article={article} variant="horizontal" />
            ))}
          </div>
        </div>

        {compact.length > 0 && (
          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-line pt-10 sm:grid-cols-3">
            {compact.map((article) => (
              <ArticleCard key={article.slug} article={article} variant="minimal" showImage={false} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
