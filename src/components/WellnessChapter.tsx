import Link from "next/link";
import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface WellnessChapterProps {
  feature: Article | null;
  supporting: Article[];
}

export default function WellnessChapter({ feature, supporting }: WellnessChapterProps) {
  return (
    <section className="border-t border-line bg-stone/25" aria-labelledby="wellness-heading">
      <div className="atlas-container py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="label-eyebrow text-forest">Chapter 07</p>
            <h2 id="wellness-heading" className="font-serif-display mt-2 text-3xl font-semibold text-ink md:text-4xl">
              Wellness
            </h2>
            <p className="font-serif-display mt-3 max-w-md text-xl italic text-ink-soft">
              &ldquo;Well-being begins close to home.&rdquo;
            </p>
          </div>
          <Link href="/category/beauty-wellness" className="focus-ring label-eyebrow text-clay-dark hover:text-clay">
            View All Wellness Coverage →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr]">
          {feature && (
            <div className="lg:max-w-sm">
              <ArticleCard article={feature} variant="portrait" />
            </div>
          )}

          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
            {supporting.map((article) => (
              <ArticleCard key={article.slug} article={article} variant="horizontal" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
