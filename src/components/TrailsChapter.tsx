import Link from "next/link";
import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface TrailsChapterProps {
  feature: Article | null;
  destinations: Article[];
  fieldNotes: Article[];
}

export default function TrailsChapter({ feature, destinations, fieldNotes }: TrailsChapterProps) {
  return (
    <section className="border-t border-line bg-paper-light" aria-labelledby="trails-heading">
      <div className="atlas-container py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="label-eyebrow text-forest">Chapter 06</p>
            <h2 id="trails-heading" className="font-serif-display mt-2 text-3xl font-semibold text-ink md:text-4xl">
              Trails
            </h2>
            <p className="font-serif-display mt-3 max-w-md text-xl italic text-ink-soft">
              &ldquo;Every road through Utah reveals another version of the state.&rdquo;
            </p>
          </div>
          <Link href="/category/travel" className="focus-ring label-eyebrow text-clay-dark hover:text-clay">
            View All Trails Coverage →
          </Link>
        </div>

        {feature && <ArticleCard article={feature} variant="feature" />}

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
            {destinations.map((article, index) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="focus-ring group block">
                <span className="label-eyebrow text-clay-dark">Trail {String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-serif-display mt-2 text-lg font-semibold uppercase leading-snug text-ink group-hover:text-clay-dark transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{article.excerpt}</p>
              </Link>
            ))}
          </div>

          <div className="border border-line bg-paper p-6">
            <p className="label-eyebrow text-ink-soft">Field Notes</p>
            <ul className="mt-4 space-y-4">
              {fieldNotes.map((article) => (
                <li key={article.slug} className="border-b border-line pb-4 last:border-0 last:pb-0">
                  <Link href={`/article/${article.slug}`} className="focus-ring block text-sm text-ink hover:text-clay">
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
