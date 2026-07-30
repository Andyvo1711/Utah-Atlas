export const CATEGORIES = [
  "state",
  "communities",
  "parks",
  "business",
  "technology",
  "travel",
  "beauty-wellness",
  "sports",
  "opinion",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const LOCATIONS = [
  "salt-lake-city",
  "provo",
  "ogden",
  "st-george",
  "logan",
  "moab",
  "park-city",
  "cedar-city",
  "northern-utah",
  "southern-utah",
  "central-utah",
  "rural-utah",
] as const;

export type Location = (typeof LOCATIONS)[number];

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  author: string;
  authorRole?: string;
  category: Category;
  location?: string;
  image?: string;
  featured?: boolean;
  breaking?: boolean;
  tags?: string[];
}

export interface Article extends ArticleFrontmatter {
  content: string;
  readingTime: number;
  hasValidDate: boolean;
}

export type ArticleSummary = Omit<Article, "content">;
