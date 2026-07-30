import Link from "next/link";
import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";
import { formatDateShort } from "@/lib/dates";

interface GrowthChapterProps {
  feature: Article | null;
  supporting: Article[];
  profile: Article | null;
}

const DATA_LABELS = ["Housing", "Jobs", "Technology", "Small Business", "Energy"];

export default function GrowthChapter({ feature, supporting, profile }: GrowthChapterProps) {
  return (
    <section className="border-t border-line bg-paper" aria-labelledby="growth-heading">
      <div className="atlas-container py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="label-eyebrow text-forest">Chapter 05</p>
            <h2 id="growth-heading" className="font-serif-display mt-2 text-3xl font-semibold text-ink md:text-4xl">
              Growth
            </h2>
            <p className="font-serif-display mt-3 max-w-md text-xl italic text-ink-soft">
              &ldquo;Progress is measured one town at a time.&rdquo;
            </p>
          </div>
          <Link href="/category/business" className="focus-ring label-eyebrow text-clay-dark hover:text-clay">
            View All Growth Coverage →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            {feature && (
              <Link href={`/article/${feature.slug}`} className="focus-ring group block">
                <p className="label-eyebrow text-clay-dark">Long-Form Feature</p>
                <h3 className="font-serif-display mt-3 text-3xl font-semibold leading-tight text-ink group-hover:text-clay-dark transition-colors md:text-4xl">
                  {feature.title}
                </h3>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{feature.excerpt}</p>
                <p className="label-eyebrow mt-5 text-ink-soft">
                  {feature.author} • {formatDateShort(feature.date)} • {feature.readingTime} min read
                </p>
              </Link>
            )}

            {profile && (
              <div className="mt-12 border-t border-line pt-8">
                <p className="label-eyebrow text-forest">Local Profile</p>
                <ArticleCard article={profile} variant="horizontal" />
              </div>
            )}
          </div>

          <div className="border border-line bg-paper-light p-6">
            <p className="label-eyebrow text-ink-soft">Utah Growth Index</p>
            <ul className="mt-4 divide-y divide-line">
              {DATA_LABELS.map((label) => (
                <li key={label} className="flex items-center justify-between py-3">
                  <span className="text-sm text-ink">{label}</span>
                  <span className="label-eyebrow text-stone-dark">Tracking</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-ink-soft">
              Editorial index of coverage areas. Not live financial or economic data.
            </p>
          </div>
        </div>

        {supporting.length > 0 && (
          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-line pt-10 sm:grid-cols-3">
            {supporting.map((article) => (
              <ArticleCard key={article.slug} article={article} variant="compact" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
