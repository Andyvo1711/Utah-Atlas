import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface TodaysExpeditionProps {
  articles: Article[];
}

export default function TodaysExpedition({ articles }: TodaysExpeditionProps) {
  if (articles.length === 0) return null;
  const [lead, ...rest] = articles;
  const supporting = rest.slice(0, 4);

  return (
    <section id="todays-expedition" className="atlas-container py-16 md:py-24 scroll-mt-24">
      <div className="mb-10 md:mb-14">
        <p className="label-eyebrow text-clay-dark">Today&rsquo;s Expedition</p>
        <h2 className="font-serif-display mt-2 text-3xl font-semibold text-ink md:text-4xl">
          Five stories that define Utah today.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <span className="label-eyebrow text-stone-dark">01</span>
          <div className="mt-3">
            <ArticleCard article={lead} variant="feature" index={0} />
          </div>
        </div>

        <div className="flex flex-col">
          {supporting.map((article, index) => (
            <ArticleCard key={article.slug} article={article} variant="minimal" index={index + 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
