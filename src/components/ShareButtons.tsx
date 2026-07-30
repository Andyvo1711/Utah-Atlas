import { Facebook, Twitter, Mail, Link2 } from "lucide-react";
import { getSiteUrl } from "@/lib/metadata";

interface ShareButtonsProps {
  slug: string;
  title: string;
}

export default function ShareButtons({ slug, title }: ShareButtonsProps) {
  const url = `${getSiteUrl()}/article/${slug}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      label: "Share on Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: Facebook,
    },
    {
      label: "Share on X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: Twitter,
    },
    {
      label: "Share by email",
      href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
      icon: Mail,
    },
  ];

  return (
    <div className="flex items-center gap-3 border-t border-b border-line py-4">
      <span className="label-eyebrow text-ink-soft">Share</span>
      <div className="flex items-center gap-2">
        {links.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="focus-ring p-2 text-ink-soft hover:text-clay transition-colors"
          >
            <Icon size={17} aria-hidden="true" />
          </a>
        ))}
        <span className="p-2 text-ink-soft" title={url} aria-hidden="true">
          <Link2 size={17} />
        </span>
      </div>
    </div>
  );
}
