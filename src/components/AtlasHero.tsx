import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import type { Article } from "@/types/article";
import { getSafeImage } from "@/lib/images";

interface AtlasHeroProps {
  lead: Article | null;
}

export default function AtlasHero({ lead }: AtlasHeroProps) {
  const image = getSafeImage(lead?.image, "landscape");

  return (
    <section className="relative h-[82vh] min-h-[560px] w-full overflow-hidden bg-forest-dark md:h-[88vh]">
      <div className="absolute inset-0">
        <Image
          src={image.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-image-motion object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-ink/10" />
      </div>

      <div className="atlas-container relative z-10 flex h-full flex-col justify-end pb-16 md:pb-20">
        <p className="fade-up label-eyebrow text-stone">Chapter 01</p>
        <h1 className="fade-up fade-up-delay-1 font-serif-display mt-3 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
          THE LAND
        </h1>
        <p className="fade-up fade-up-delay-2 mt-5 max-w-xl text-lg leading-relaxed text-paper-light md:text-xl">
          Where Utah&rsquo;s fastest-growing communities meet some of America&rsquo;s oldest landscapes.
        </p>

        {lead && (
          <Link
            href={`/article/${lead.slug}`}
            className="focus-ring fade-up fade-up-delay-2 mt-8 inline-block max-w-xl border-t border-white/30 pt-4 text-white hover:text-stone transition-colors"
          >
            <span className="label-eyebrow text-stone">Today&rsquo;s Lead Story</span>
            <span className="font-serif-display mt-1 block text-xl md:text-2xl">{lead.title}</span>
          </Link>
        )}

        <a
          href="#todays-expedition"
          className="focus-ring mt-10 flex items-center gap-2 text-sm tracking-wide text-white/80 hover:text-white transition-colors w-fit"
        >
          Explore Today&rsquo;s Edition
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
