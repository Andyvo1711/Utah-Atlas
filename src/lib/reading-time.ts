const WORDS_PER_MINUTE = 200;

export function calculateReadingTime(content: unknown): number {
  if (typeof content !== "string" || content.trim() === "") return 1;
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function formatReadingTime(minutes: number): string {
  return `${minutes} min read`;
}
