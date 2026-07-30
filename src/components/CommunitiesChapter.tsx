import Link from "next/link";
import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";
import { getLocationsByRegion } from "@/lib/locations";

interface CommunitiesChapterProps {
  feature: Article | null;
  links: Article[];
}

const REGIONS: { label: string; region: "North" | "Central" | "South" }[] = [
  { label: "North", region: "North" },
  { label: "Central", region: "Central" },
  { label: "South", region: "South" },
];

export default function CommunitiesChapter({ feature, links }: CommunitiesChapterProps) {
  return (
    <section className="border-t border-line bg-paper-light" aria-labelledby="communities-heading">
      <div className="atlas-container py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="label-eyebrow text-forest">Chapter 03</p>
            <h2 id="communities-heading" className="font-serif-display mt-2 text-3xl font-semibold text-ink md:text-4xl">
              Communities
            </h2>
            <p className="font-serif-display mt-3 max-w-md text-xl italic text-ink-soft">
              &ldquo;Utah is best understood one place at a time.&rdquo;
            </p>
          </div>
          <Link href="/category/communities" className="focus-ring label-eyebrow text-clay-dark hover:text-clay">
            View All Communities →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="grid grid-cols-3 gap-x-6 gap-y-8">
            {REGIONS.map(({ label, region }) => (
              <div key={region}>
                <p className="label-eyebrow border-b border-line pb-2 text-ink-soft">{label}</p>
                <ul className="mt-3 space-y-2">
                  {getLocationsByRegion(region).map((location) => (
                    <li key={location.slug}>
                      <Link
                        href={`/local/${location.slug}`}
                        className="focus-ring text-sm text-ink hover:text-clay"
                      >
                        {location.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            {feature ? (
              <ArticleCard article={feature} variant="feature" />
            ) : (
              <p className="text-ink-soft">No community feature is available yet.</p>
            )}
          </div>
        </div>

        {links.length > 0 && (
          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {links.map((article) => (
              <ArticleCard key={article.slug} article={article} variant="compact" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
