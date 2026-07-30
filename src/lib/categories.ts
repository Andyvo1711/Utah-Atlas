import { CATEGORIES, type Category } from "@/types/article";
import { normalizeSlug } from "@/lib/utils";

interface CategoryMeta {
  slug: Category;
  label: string;
  editorialName: string;
  shortLabel: string;
  description: string;
  quote: string;
  breadcrumbLabel: string;
}

const CATEGORY_META: Record<Category, CategoryMeta> = {
  state: {
    slug: "state",
    label: "The State",
    editorialName: "The State",
    shortLabel: "State",
    description:
      "Statewide reporting on government, infrastructure, water, housing, and the policy decisions shaping every corner of Utah.",
    quote: "Every community has a different story.",
    breadcrumbLabel: "THE STATE",
  },
  communities: {
    slug: "communities",
    label: "Communities",
    editorialName: "Communities",
    shortLabel: "Communities",
    description:
      "Local reporting from the cities, towns, and rural counties that make up Utah — one place at a time.",
    quote: "Utah is best understood one place at a time.",
    breadcrumbLabel: "COMMUNITIES",
  },
  parks: {
    slug: "parks",
    label: "Parks",
    editorialName: "Parks",
    shortLabel: "Parks",
    description:
      "Field reporting on Utah's public lands, national and state parks, wildlife, water, and conservation.",
    quote: "The landscape shapes the people as much as the people shape the landscape.",
    breadcrumbLabel: "PARKS",
  },
  business: {
    slug: "business",
    label: "Growth",
    editorialName: "Growth",
    shortLabel: "Growth",
    description:
      "Business, housing, workforce, and economic development coverage from Silicon Slopes to rural Main Streets.",
    quote: "Progress is measured one town at a time.",
    breadcrumbLabel: "GROWTH",
  },
  technology: {
    slug: "technology",
    label: "Growth",
    editorialName: "Growth",
    shortLabel: "Growth",
    description:
      "Technology, software, and innovation coverage from Utah's fastest-growing companies and communities.",
    quote: "Progress is measured one town at a time.",
    breadcrumbLabel: "GROWTH",
  },
  travel: {
    slug: "travel",
    label: "Trails",
    editorialName: "Trails",
    shortLabel: "Trails",
    description:
      "A travel journal of Utah's roads, trails, mountain towns, and desert byways.",
    quote: "Every road through Utah reveals another version of the state.",
    breadcrumbLabel: "TRAILS",
  },
  "beauty-wellness": {
    slug: "beauty-wellness",
    label: "Wellness",
    editorialName: "Wellness",
    shortLabel: "Wellness",
    description:
      "Consumer-focused reporting on Utah's beauty and wellness businesses — service quality, transparency, and self-care.",
    quote: "Well-being begins close to home.",
    breadcrumbLabel: "WELLNESS",
  },
  sports: {
    slug: "sports",
    label: "Sports",
    editorialName: "Sports",
    shortLabel: "Sports",
    description:
      "Professional, college, high school, and community athletics from across Utah.",
    quote: "The scoreboard is only part of the story.",
    breadcrumbLabel: "SPORTS",
  },
  opinion: {
    slug: "opinion",
    label: "Perspectives",
    editorialName: "Perspectives",
    shortLabel: "Perspectives",
    description:
      "Editorials, analysis, and guest essays on the issues and ideas shaping Utah's future.",
    quote: "A state is defined not only by events, but by how people understand them.",
    breadcrumbLabel: "PERSPECTIVES",
  },
};

export function getAllCategories(): CategoryMeta[] {
  return CATEGORIES.map((slug) => CATEGORY_META[slug]);
}

export function isCategory(value: unknown): value is Category {
  return typeof value === "string" && (CATEGORIES as readonly string[]).includes(value);
}

export function normalizeCategorySlug(value: unknown): Category | null {
  const normalized = normalizeSlug(value);
  return isCategory(normalized) ? normalized : null;
}

export function getCategoryMeta(slug: unknown): CategoryMeta | null {
  const category = normalizeCategorySlug(slug);
  return category ? CATEGORY_META[category] : null;
}

export const GROWTH_CATEGORIES: Category[] = ["business", "technology"];
