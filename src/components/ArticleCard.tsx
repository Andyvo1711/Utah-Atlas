import Link from "next/link";
import Image from "next/image";
import type { Article, ArticleSummary } from "@/types/article";
import { getSafeImage } from "@/lib/images";
import { formatDateShort } from "@/lib/dates";
import { getCategoryMeta } from "@/lib/categories";
import { getLocationMeta } from "@/lib/locations";

type CardArticle = Article | ArticleSummary;

interface ArticleCardProps {
  article: CardArticle;
  variant?: "feature" | "horizontal" | "compact" | "minimal" | "portrait";
  index?: number;
  showImage?: boolean;
}

export default function ArticleCard({ article, variant = "compact", index, showImage = true }: ArticleCardProps) {
  const categoryMeta = getCategoryMeta(article.category);
  const locationMeta = getLocationMeta(article.location);
  const href = `/article/${article.slug}`;

  const eyebrow = (
    <p className="label-eyebrow text-clay-dark">
      {categoryMeta?.editorialName ?? article.category}
      {locationMeta ? ` • ${locationMeta.label}` : ""}
    </p>
  );

  if (variant === "feature") {
    const image = getSafeImage(article.image, "landscape");
    return (
      <article className="group">
        <Link href={href} className="focus-ring block">
          {showImage && (
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-stone">
              <Image
                src={image.src}
                alt={article.title}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                priority={index === 0}
              />
            </div>
          )}
          <div className="mt-5">
            {eyebrow}
            <h3 className="font-serif-display mt-2 text-2xl md:text-3xl font-semibold leading-tight text-ink group-hover:text-clay-dark transition-colors">
              {article.title}
            </h3>
            <p className="mt-3 text-ink-soft leading-relaxed">{article.excerpt}</p>
            <p className="label-eyebrow mt-4 text-ink-soft">
              {article.author} • {formatDateShort(article.date)} • {article.readingTime} min read
            </p>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "horizontal") {
    const image = getSafeImage(article.image, "landscape");
    return (
      <article className="group border-t border-line pt-6">
        <Link href={href} className="focus-ring grid grid-cols-1 gap-5 sm:grid-cols-[10rem_1fr] sm:items-start">
          {showImage && (
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone sm:aspect-square">
              <Image
                src={image.src}
                alt={article.title}
                fill
                sizes="160px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          )}
          <div>
            {eyebrow}
            <h3 className="font-serif-display mt-2 text-xl font-semibold leading-snug text-ink group-hover:text-clay-dark transition-colors">
              {article.title}
            </h3>
            <p className="mt-2 text-sm text-ink-soft leading-relaxed line-clamp-2">{article.excerpt}</p>
            <p className="label-eyebrow mt-3 text-ink-soft">
              {formatDateShort(article.date)} • {article.readingTime} min read
            </p>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "portrait") {
    const image = getSafeImage(article.image, "portrait");
    return (
      <article className="group">
        <Link href={href} className="focus-ring block">
          {showImage && (
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone">
              <Image
                src={image.src}
                alt={article.title}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          )}
          <div className="mt-4">
            {eyebrow}
            <h3 className="font-serif-display mt-2 text-xl font-semibold leading-snug text-ink group-hover:text-clay-dark transition-colors">
              {article.title}
            </h3>
            <p className="mt-2 text-sm text-ink-soft leading-relaxed">{article.excerpt}</p>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "minimal") {
    return (
      <article className="border-b border-line py-5">
        <Link href={href} className="focus-ring block">
          {typeof index === "number" && (
            <span className="label-eyebrow text-stone-dark">{String(index).padStart(2, "0")}</span>
          )}
          {eyebrow}
          <h3 className="font-serif-display mt-1.5 text-lg font-semibold leading-snug text-ink hover:text-clay-dark transition-colors">
            {article.title}
          </h3>
        </Link>
      </article>
    );
  }

  const image = getSafeImage(article.image, "landscape");
  return (
    <article className="group">
      <Link href={href} className="focus-ring block">
        {showImage && (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone">
            <Image
              src={image.src}
              alt={article.title}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        )}
        <div className="mt-3">
          {eyebrow}
          <h3 className="font-serif-display mt-1.5 text-lg font-semibold leading-snug text-ink group-hover:text-clay-dark transition-colors">
            {article.title}
          </h3>
          <p className="label-eyebrow mt-2 text-ink-soft">{formatDateShort(article.date)}</p>
        </div>
      </Link>
    </article>
  );
}
