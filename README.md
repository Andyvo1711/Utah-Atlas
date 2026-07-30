# Utah Atlas

**Exploring the State. Understanding the Stories.**
*A Journal of the Beehive State*

Utah Atlas is a premium, editorial local-news publication covering the entire State of Utah — statewide policy, local communities, public lands, business and technology, travel, wellness, sports, and opinion. It is built as a living atlas: every story is a place to explore, not just a headline in a feed.

Built with Next.js App Router, TypeScript, and Tailwind CSS. Content is authored entirely in Markdown — there is no database, no CMS, and no required external API.

## Getting Started

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the site locally.

To build for production:

```bash
npm run build
npm run start
```

The production build completes with zero TypeScript errors, zero ESLint errors, and full static generation across every article, category, and location page.

## Environment Variables

Create a `.env.local` file (optional) to set the canonical site URL used for metadata, Open Graph tags, and the sitemap:

```bash
NEXT_PUBLIC_SITE_URL=https://your-deployed-domain.com
```

If unset, the site safely falls back to `http://localhost:3000` for local development.

## Publishing a New Article

Utah Atlas supports an **unlimited** number of Markdown articles with no source-code changes required. To publish a new story:

1. Create a new `.md` file inside `content/articles/`.
2. Add valid YAML frontmatter (see format below).
3. Write the article body in Markdown — paragraphs, `##`/`###` headings, lists, blockquotes, links, bold/italic, and images are all supported.
4. Commit the new file.
5. Push to GitHub.
6. Let Vercel (or your host) redeploy automatically.

The new article will automatically appear in:

- Its category archive (`/category/[category]`)
- Its location archive (`/local/[location]`), if a recognized location is set
- Every matching tag archive (`/tag/[tag]`)
- Full-text search (`/search`, `/api/search`)
- The sitemap (`/sitemap.xml`)
- Related-story recommendations on other articles

No article filenames are hardcoded anywhere in the codebase, and there is no fixed article limit.

### Frontmatter Reference

```yaml
---
title: "Your Headline Here"
slug: "your-headline-here"
excerpt: "A one- or two-sentence summary shown in cards and search results."
date: "2026-07-30"
author: "Utah Atlas Staff"
authorRole: "Contributing Columnist"   # optional, used for opinion bylines
category: "state"                      # state | communities | parks | business |
                                        # technology | travel | beauty-wellness | sports | opinion
location: "Salt Lake City"             # optional, free text; matched against known locations
image: "https://images.unsplash.com/photo-XXXXXXX?q=80&w=1600&auto=format&fit=crop"
featured: false
breaking: false
tags:
  - Utah
  - Growth
---

Article body in Markdown starts here.
```

Only `images.unsplash.com` is configured as an approved remote image domain (see `next.config.ts`). Missing or invalid images automatically fall back to a local placeholder graphic — nothing crashes if `image` is omitted.

### Homepage vs. Full Archive

The homepage displays a curated, limited selection of stories per section (this is intentional editorial curation, not a publishing limit). The complete, paginated collection of every article is always available through:

- `/archive` — the full Atlas Archive
- `/category/[category]` — every story in a section
- `/local/[location]` — every story from a community or region
- `/tag/[tag]` — every story sharing a tag
- `/search` — full-text search across all articles

Pagination defaults to 12 articles per page and is configurable in `src/lib/pagination.ts`.

## Project Structure

```text
content/articles/       Markdown source files (unlimited, dynamically read)
src/app/                Routes (App Router)
src/components/         Header, chapter sections, cards, pagination, etc.
src/lib/                Article parsing, dates, search, pagination, SEO, utilities
src/types/article.ts    Shared TypeScript types, category/location enums
public/images/          Local placeholder fallback images
```

## Git Setup

```bash
git init
git add .
git commit -m "Initial Utah Atlas website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, click **New Project** and import the repository.
3. Framework preset: **Next.js** (detected automatically).
4. Add the `NEXT_PUBLIC_SITE_URL` environment variable set to your production domain.
5. Deploy. Every subsequent push to `main` redeploys automatically, including any new Markdown articles added to `content/articles/`.

No database, authentication, or paid API keys are required.

## Design System

- **Palette:** paper, stone, clay, and forest tones inspired by Utah's landscape — no red-rock orange overload, no neon, no glassmorphism.
- **Typography:** Cormorant Garamond for headlines and editorial display type; IBM Plex Sans for body copy and interface elements.
- **Editorial naming:** category slugs stay SEO-stable (`/category/beauty-wellness`, `/category/business`, etc.) while navigation labels use the Utah Atlas voice (Wellness, Growth, Trails, Perspectives, The State, Communities).

## Build Safety

The site is designed to never fail on incomplete or malformed content: missing dates, missing images, missing authors, empty categories, invalid pagination values, and unknown slugs all resolve to safe fallbacks or a custom 404 page rather than a build or runtime crash.
