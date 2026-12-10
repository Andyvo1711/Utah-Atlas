import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/types/article";
import { getSafeImage } from "@/lib/images";
import { getCategoryMeta } from "@/lib/categories";
import { formatDateShort } from "@/lib/dates";

export default function HomeHero({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  const [lead, ...side] = articles;
  const leadImage = getSafeImage(lead.image, "landscape");
  const leadCat = getCategoryMeta(lead.category);

  return (
    <section className="atlas-container pt-8 pb-12 md:pt-10 md:pb-16" aria-label="Top stories">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr] lg:gap-12">
        <Link href={`/article/${lead.slug}`} className="focus-ring group block">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone">
            <Image
              src={leadImage.src}
              alt={lead.title}
              fill
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <p className="label-eyebrow mt-5 text-clay-dark">{leadCat?.editorialName ?? lead.category}</p>
          <h1 className="font-serif-display mt-2 text-3xl font-semibold leading-tight text-ink group-hover:text-clay-dark transition-colors md:text-4xl">
            {lead.title}
          </h1>
          <p className="mt-3 max-w-2xl text-ink-soft leading-relaxed line-clamp-2">{lead.excerpt}</p>
        </Link>

        <div className="flex flex-col divide-y divide-line border-t border-line lg:border-t-0 lg:border-l lg:pl-12">
          {side.slice(0, 3).map((a) => {
            const img = getSafeImage(a.image, "landscape");
            const cat = getCategoryMeta(a.category);
            return (
              <Link
                key={a.slug}
                href={`/article/${a.slug}`}
                className="focus-ring group grid grid-cols-[1fr_7rem] gap-4 py-5 first:pt-5 lg:first:pt-0 last:pb-0"
              >
                <div>
                  <p className="label-eyebrow text-clay-dark">{cat?.editorialName ?? a.category}</p>
                  <h2 className="font-serif-display mt-2 text-lg font-semibold leading-snug text-ink group-hover:text-clay-dark transition-colors line-clamp-4">
                    {a.title}
                  </h2>
                  <p className="label-eyebrow mt-2 text-ink-soft">{formatDateShort(a.date)}</p>
                </div>
                <div className="relative aspect-square w-full overflow-hidden bg-stone">
                  <Image src={img.src} alt="" fill sizes="112px" className="object-cover" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
