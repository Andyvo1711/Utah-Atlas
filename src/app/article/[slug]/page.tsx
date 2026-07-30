import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAllArticles, getArticleBySlug, getAdjacentArticles } from "@/lib/articles";
import { getRelatedArticles } from "@/lib/related";
import { getCategoryMeta } from "@/lib/categories";
import { getLocationMeta } from "@/lib/locations";
import { formatDate } from "@/lib/dates";
import { getSafeImage } from "@/lib/images";
import { articleMetadata, buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/metadata";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";
import ShareButtons from "@/components/ShareButtons";
import RelatedArticles from "@/components/RelatedArticles";
import Newsletter from "@/components/Newsletter";
import { tagLabel } from "@/lib/utils";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Story Not Found | Utah Atlas" };
  }
  return articleMetadata(article);
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const categoryMeta = getCategoryMeta(article.category);
  const locationMeta = getLocationMeta(article.location);
  const image = getSafeImage(article.image, "landscape");
  const related = getRelatedArticles(article, 3);
  const { previous, next } = getAdjacentArticles(article);
  const articleJsonLd = buildArticleJsonLd(article);
  const breadcrumbSegments = [
    { label: categoryMeta?.breadcrumbLabel ?? article.category.toUpperCase(), href: `/category/${article.category}` },
  ];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Atlas", path: "/" },
    { name: "Utah", path: "/" },
    { name: categoryMeta?.breadcrumbLabel ?? article.category, path: `/category/${article.category}` },
    { name: article.title, path: `/article/${article.slug}` },
  ]);

  return (
    <article>
      {articleJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <div className="atlas-container pt-8 md:pt-12">
        <AtlasBreadcrumb segments={breadcrumbSegments} />

        <header className="atlas-column mt-8">
          {locationMeta && <p className="label-eyebrow text-clay-dark">{locationMeta.label}</p>}
          <h1 className="font-serif-display mt-3 text-4xl font-semibold leading-tight text-ink md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-xl leading-relaxed text-ink-soft">{article.excerpt}</p>
          <div className="label-eyebrow mt-6 flex flex-wrap items-center gap-x-2 text-ink-soft">
            <span>{article.author}</span>
            {article.authorRole && <span>— {article.authorRole}</span>}
            <span aria-hidden="true">•</span>
            <span>{formatDate(article.date)}</span>
            <span aria-hidden="true">•</span>
            <span>{article.readingTime} min read</span>
          </div>
        </header>
      </div>

      <div className="atlas-container mt-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone">
          <Image src={image.src} alt={article.title} fill sizes="100vw" priority className="object-cover" />
        </div>
      </div>

      <div className="atlas-container mt-12">
        <div className="atlas-column">
          <div className="prose-atlas">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content}</ReactMarkdown>
          </div>

          {article.tags && article.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tag/${tag}`}
                  className="focus-ring border border-line px-3 py-1 text-xs text-ink-soft hover:border-clay hover:text-clay"
                >
                  {tagLabel(tag)}
                </Link>
              ))}
            </div>
          )}

          <div className="mt-10">
            <ShareButtons slug={article.slug} title={article.title} />
          </div>

          <nav aria-label="Article navigation" className="mt-10 grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {previous ? (
              <Link href={`/article/${previous.slug}`} className="focus-ring group block">
                <span className="label-eyebrow flex items-center gap-1 text-ink-soft">
                  <ArrowLeft size={14} aria-hidden="true" /> Previous Story
                </span>
                <span className="font-serif-display mt-1 block text-lg text-ink group-hover:text-clay-dark">
                  {previous.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/article/${next.slug}`} className="focus-ring group block text-left sm:text-right">
                <span className="label-eyebrow flex items-center justify-start gap-1 text-ink-soft sm:justify-end">
                  Next Story <ArrowRight size={14} aria-hidden="true" />
                </span>
                <span className="font-serif-display mt-1 block text-lg text-ink group-hover:text-clay-dark">
                  {next.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </div>

      <div className="atlas-container mt-16">
        <RelatedArticles articles={related} />
      </div>

      <div className="mt-16">
        <Newsletter />
      </div>
    </article>
  );
}
