import type { Metadata } from "next";
import EditionStrip from "@/components/EditionStrip";
import AtlasHero from "@/components/AtlasHero";
import TodaysExpedition from "@/components/TodaysExpedition";
import StateChapter from "@/components/StateChapter";
import CommunitiesChapter from "@/components/CommunitiesChapter";
import ParksChapter from "@/components/ParksChapter";
import GrowthChapter from "@/components/GrowthChapter";
import TrailsChapter from "@/components/TrailsChapter";
import WellnessChapter from "@/components/WellnessChapter";
import SportsChapter from "@/components/SportsChapter";
import PerspectivesChapter from "@/components/PerspectivesChapter";
import AtlasArchive from "@/components/AtlasArchive";
import Newsletter from "@/components/Newsletter";
import {
  getAllArticles,
  getArticlesByCategory,
  getArticlesByCategories,
  getFeaturedArticles,
  getLatestArticles,
} from "@/lib/articles";
import { buildMetadata, SITE_DESCRIPTION } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Utah Atlas",
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  const allArticles = getAllArticles();
  const featured = getFeaturedArticles();

  const expeditionPool = featured.length >= 5 ? featured : [...featured, ...allArticles];
  const expeditionArticles = Array.from(new Map(expeditionPool.map((a) => [a.slug, a])).values()).slice(0, 5);

  const heroLead = featured[0] ?? allArticles[0] ?? null;

  const stateArticles = getArticlesByCategory("state").slice(0, 6);
  const communitiesArticles = getArticlesByCategory("communities");
  const parksArticles = getArticlesByCategory("parks");
  const growthArticles = getArticlesByCategories(["business", "technology"]);
  const travelArticles = getArticlesByCategory("travel");
  const wellnessArticles = getArticlesByCategory("beauty-wellness");
  const sportsArticles = getArticlesByCategory("sports");
  const opinionArticles = getArticlesByCategory("opinion").slice(0, 4);

  const archiveArticles = getLatestArticles(8);

  return (
    <>
      <EditionStrip />
      <AtlasHero lead={heroLead} />
      <TodaysExpedition articles={expeditionArticles} />
      <StateChapter articles={stateArticles} />
      <CommunitiesChapter feature={communitiesArticles[0] ?? null} links={communitiesArticles.slice(1, 5)} />
      <ParksChapter feature={parksArticles[0] ?? null} supporting={parksArticles.slice(1, 4)} />
      <GrowthChapter
        feature={growthArticles[0] ?? null}
        supporting={growthArticles.slice(1, 4)}
        profile={growthArticles[4] ?? null}
      />
      <TrailsChapter
        feature={travelArticles[0] ?? null}
        destinations={travelArticles.slice(1, 4)}
        fieldNotes={travelArticles.slice(4)}
      />
      <WellnessChapter feature={wellnessArticles[0] ?? null} supporting={wellnessArticles.slice(1, 5)} />
      <SportsChapter feature={sportsArticles[0] ?? null} supporting={sportsArticles.slice(1, 3)} />
      <PerspectivesChapter articles={opinionArticles} />
      <AtlasArchive articles={archiveArticles} totalCount={allArticles.length} />
      <Newsletter />
    </>
  );
}
