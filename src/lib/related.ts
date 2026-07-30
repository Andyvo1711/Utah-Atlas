import { getAllArticles } from "@/lib/articles";
import { normalizeLocationSlug } from "@/lib/locations";
import type { Article } from "@/types/article";

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const pool = getAllArticles().filter((candidate) => candidate.slug !== article.slug);

  const scored = pool.map((candidate) => {
    let score = 0;
    if (candidate.category === article.category) score += 3;
    const sharedTags = (candidate.tags ?? []).filter((tag) => article.tags?.includes(tag));
    score += sharedTags.length * 2;
    if (
      article.location &&
      candidate.location &&
      normalizeLocationSlug(candidate.location) === normalizeLocationSlug(article.location)
    ) {
      score += 1;
    }
    return { candidate, score };
  });

  const related = scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.candidate);

  const deduped: Article[] = [];
  const seen = new Set<string>();
  for (const item of [...related, ...pool]) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      deduped.push(item);
    }
    if (deduped.length >= limit) break;
  }

  return deduped;
}
