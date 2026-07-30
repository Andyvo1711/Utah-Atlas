import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  searchParams?: Record<string, string | undefined>;
}

function buildHref(basePath: string, page: number, searchParams?: Record<string, string | undefined>): string {
  const params = new URLSearchParams();
  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      if (value) params.set(key, value);
    }
  }
  if (page > 1) params.set("page", String(page));
  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

export default function Pagination({ currentPage, totalPages, basePath, searchParams }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: number[] = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 border-t border-line pt-8">
      {currentPage > 1 ? (
        <Link
          href={buildHref(basePath, currentPage - 1, searchParams)}
          className="focus-ring flex items-center gap-1 px-3 py-2 text-sm text-ink hover:text-clay"
          aria-label="Previous page"
        >
          <ChevronLeft size={16} aria-hidden="true" />
          Previous
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-3 py-2 text-sm text-stone-dark" aria-hidden="true">
          <ChevronLeft size={16} />
          Previous
        </span>
      )}

      <div className="flex items-center gap-1">
        {start > 1 && (
          <>
            <Link href={buildHref(basePath, 1, searchParams)} className="focus-ring px-3 py-2 text-sm text-ink hover:text-clay">
              1
            </Link>
            {start > 2 && <span className="px-1 text-ink-soft">…</span>}
          </>
        )}
        {pages.map((page) => (
          <Link
            key={page}
            href={buildHref(basePath, page, searchParams)}
            aria-current={page === currentPage ? "page" : undefined}
            className={`focus-ring px-3 py-2 text-sm ${
              page === currentPage ? "bg-forest text-white" : "text-ink hover:text-clay"
            }`}
          >
            {page}
          </Link>
        ))}
        {end < totalPages && (
          <>
            {end < totalPages - 1 && <span className="px-1 text-ink-soft">…</span>}
            <Link
              href={buildHref(basePath, totalPages, searchParams)}
              className="focus-ring px-3 py-2 text-sm text-ink hover:text-clay"
            >
              {totalPages}
            </Link>
          </>
        )}
      </div>

      {currentPage < totalPages ? (
        <Link
          href={buildHref(basePath, currentPage + 1, searchParams)}
          className="focus-ring flex items-center gap-1 px-3 py-2 text-sm text-ink hover:text-clay"
          aria-label="Next page"
        >
          Next
          <ChevronRight size={16} aria-hidden="true" />
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-3 py-2 text-sm text-stone-dark" aria-hidden="true">
          Next
          <ChevronRight size={16} />
        </span>
      )}
    </nav>
  );
}
