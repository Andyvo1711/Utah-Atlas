import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/types/article";
import { getSafeImage } from "@/lib/images";
import { formatDateShort } from "@/lib/dates";

interface ParksChapterProps {
  feature: Article | null;
  supporting: Article[];
}

const PARK_LABELS = ["Zion", "Bryce", "Arches", "Canyonlands", "Capitol Reef"];

export default function ParksChapter({ feature, supporting }: ParksChapterProps) {
  const image = getSafeImage(feature?.image, "landscape");

  return (
    <section className="relative overflow-hidden bg-forest-dark text-paper-light" aria-labelledby="parks-heading">
      <div className="absolute inset-0">
        <Image src={image.src} alt="" fill sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/70 via-forest-dark/85 to-forest-dark" />
      </div>

      <div className="atlas-container relative z-10 py-20 md:py-28">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="shrink-0">
            <span className="font-serif-display block text-[7rem] leading-none text-stone/40 md:text-[9rem]">
              04
            </span>
          </div>

          <div className="flex-1">
            <p className="label-eyebrow text-stone">Chapter 04</p>
            <h2 id="parks-heading" className="font-serif-display mt-2 text-4xl font-semibold text-white md:text-5xl">
              Parks
            </h2>
            <p className="font-serif-display mt-4 max-w-xl text-xl italic text-stone">
              &ldquo;The landscape shapes the people as much as the people shape the landscape.&rdquo;
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {PARK_LABELS.map((label) => (
                <li key={label} className="label-eyebrow text-stone/80">
                  {label}
                </li>
              ))}
            </ul>

            {feature && (
              <Link href={`/article/${feature.slug}`} className="focus-ring group mt-10 block max-w-2xl border-t border-white/20 pt-6">
                <span className="label-eyebrow text-stone">Field Report</span>
                <span className="font-serif-display mt-2 block text-2xl font-semibold text-white group-hover:text-stone transition-colors md:text-3xl">
                  {feature.title}
                </span>
                <span className="mt-3 block text-paper-light/80 leading-relaxed">{feature.excerpt}</span>
              </Link>
            )}

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/20 pt-10 sm:grid-cols-3">
              {supporting.map((article) => (
                <Link key={article.slug} href={`/article/${article.slug}`} className="focus-ring group block">
                  <span className="label-eyebrow text-stone">
                    {article.location ?? "Field Note"}
                  </span>
                  <span className="font-serif-display mt-2 block text-lg font-semibold text-white group-hover:text-stone transition-colors">
                    {article.title}
                  </span>
                  <span className="label-eyebrow mt-3 block text-stone/70">{formatDateShort(article.date)}</span>
                </Link>
              ))}
            </div>

            <Link href="/category/parks" className="focus-ring label-eyebrow mt-12 inline-block text-stone hover:text-white">
              View All Parks Coverage →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
