import Link from "next/link";
import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface SportsChapterProps {
  feature: Article | null;
  supporting: Article[];
}

const STATIC_SCHEDULE = [
  { matchup: "Utah high school athletics", note: "Season coverage ongoing" },
  { matchup: "College sports across the state", note: "Weekly reporting" },
  { matchup: "Community and recreational leagues", note: "Local results as reported" },
];

export default function SportsChapter({ feature, supporting }: SportsChapterProps) {
  return (
    <section className="border-t border-line bg-paper" aria-labelledby="sports-heading">
      <div className="atlas-container py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="label-eyebrow text-forest">Chapter 08</p>
            <h2 id="sports-heading" className="font-serif-display mt-2 text-3xl font-semibold text-ink md:text-4xl">
              Sports
            </h2>
          </div>
          <Link href="/category/sports" className="focus-ring label-eyebrow text-clay-dark hover:text-clay">
            View All Sports Coverage →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="grid grid-cols-1 gap-8">
            {feature && <ArticleCard article={feature} variant="feature" />}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {supporting.map((article) => (
                <ArticleCard key={article.slug} article={article} variant="compact" />
              ))}
            </div>
          </div>

          <div className="border border-line bg-paper-light p-6">
            <p className="label-eyebrow text-ink-soft">Around the State</p>
            <ul className="mt-4 divide-y divide-line">
              {STATIC_SCHEDULE.map((row) => (
                <li key={row.matchup} className="py-3">
                  <p className="text-sm text-ink">{row.matchup}</p>
                  <p className="label-eyebrow mt-1 text-stone-dark">{row.note}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-ink-soft">
              Illustrative summary only — see individual stories for reported results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
