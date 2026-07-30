import Link from "next/link";

interface AtlasBreadcrumbProps {
  segments: { label: string; href?: string }[];
}

export default function AtlasBreadcrumb({ segments }: AtlasBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="label-eyebrow flex flex-wrap items-center gap-x-2 text-ink-soft">
      <Link href="/" className="focus-ring hover:text-clay">
        ATLAS
      </Link>
      <span aria-hidden="true">•</span>
      <span>UTAH</span>
      {segments.map((segment, index) => (
        <span key={index} className="flex items-center gap-x-2">
          <span aria-hidden="true">•</span>
          {segment.href ? (
            <Link href={segment.href} className="focus-ring hover:text-clay">
              {segment.label}
            </Link>
          ) : (
            <span className="text-ink">{segment.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
