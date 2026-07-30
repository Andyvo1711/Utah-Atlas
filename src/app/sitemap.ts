import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { getAllTags } from "@/lib/tags";
import { CATEGORIES, LOCATIONS } from "@/types/article";
import { toIsoDate } from "@/lib/dates";
import { getSiteUrl } from "@/lib/metadata";

const STATIC_PATHS = [
  "",
  "/archive",
  "/search",
  "/about",
  "/contact",
  "/editorial-standards",
  "/corrections",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const articles = getAllArticles();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${siteUrl}/category/${category}`,
    lastModified: now,
  }));

  const locationEntries: MetadataRoute.Sitemap = LOCATIONS.map((location) => ({
    url: `${siteUrl}/local/${location}`,
    lastModified: now,
  }));

  const tagEntries: MetadataRoute.Sitemap = getAllTags().map((tag) => ({
    url: `${siteUrl}/tag/${tag}`,
    lastModified: now,
  }));

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteUrl}/article/${article.slug}`,
    lastModified: toIsoDate(article.date) ?? now.toISOString(),
  }));

  return [...staticEntries, ...categoryEntries, ...locationEntries, ...tagEntries, ...articleEntries];
}
