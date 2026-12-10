import type { Metadata } from "next";
import HomeHero from "@/components/HomeHero";
import CategorySection from "@/components/CategorySection";
import AtlasArchive from "@/components/AtlasArchive";
import Newsletter from "@/components/Newsletter";
import type { Category } from "@/types/article";
import {
  getAllArticles,
  getArticlesByCategory,
  getLatestArticles,
} from "@/lib/articles";
import { buildMetadata, SITE_DESCRIPTION } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Utah Atlas",
  description: SITE_DESCRIPTION,
  path: "/",
});

const SECTION_ORDER: Category[] = [
  "state",
  "communities",
  "parks",
  "business",
  "technology",
  "travel",
  "beauty-wellness",
  "sports",
  "opinion",
];

export default function HomePage() {
  const allArticles = getAllArticles();
  const seen = new Set<string>();
  const heroArticles = getLatestArticles(40)
    .filter((a) => (seen.has(a.category) ? false : (seen.add(a.category), true)))
    .slice(0, 4);

  return (
    <>
      <HomeHero articles={heroArticles} />
      {SECTION_ORDER.map((category) => (
        <CategorySection key={category} category={category} articles={getArticlesByCategory(category)} />
      ))}
      <AtlasArchive articles={getLatestArticles(8)} totalCount={allArticles.length} />
      <Newsletter />
    </>
  );
}
