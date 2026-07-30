import Link from "next/link";
import type { Article } from "@/types/article";
import { formatDateShort } from "@/lib/dates";

interface PerspectivesChapterProps {
  articles: Article[];
}

export default function PerspectivesChapter({ articles }: PerspectivesChapterProps) {
  if (articles.length === 0) return null;

  return (
    <section className="border-t border-line bg-paper-light" aria-labelledby="perspectives-heading">
      <div className="atlas-container py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="label-eyebrow text-forest">Chapter 09</p>
            <h2 id="perspectives-heading" className="font-serif-display mt-2 text-3xl font-semibold text-ink md:text-4xl">
              Perspectives
            </h2>
            <p className="font-serif-display mt-3 max-w-lg text-xl italic text-ink-soft">
              &ldquo;A state is defined not only by events, but by how people understand them.&rdquo;
            </p>
          </div>
          <Link href="/category/opinion" className="focus-ring label-eyebrow text-clay-dark hover:text-clay">
            View All Perspectives →
          </Link>
        </div>

        <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-2 md:divide-y-0 md:divide-x">
          {articles.slice(0, 4).map((article) => (
            <Link
              key={article.slug}
              href={`/article/${article.slug}`}
              className="focus-ring group block px-0 py-8 md:px-10 md:first:pl-0"
            >
              <p className="label-eyebrow text-ink-soft">
                {article.author}
                {article.authorRole ? ` — ${article.authorRole}` : ""}
              </p>
              <h3 className="font-serif-display mt-3 text-2xl font-semibold leading-tight text-ink group-hover:text-clay-dark transition-colors">
                {article.title}
              </h3>
              <p className="mt-3 text-ink-soft leading-relaxed">{article.excerpt}</p>
              <p className="label-eyebrow mt-4 text-stone-dark">
                {formatDateShort(article.date)} • {article.readingTime} min read
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
