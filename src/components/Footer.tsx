import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { FOOTER_CATEGORY_NAV, FOOTER_COMMUNITY_NAV } from "@/lib/nav";

const ABOUT_LINKS = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Editorial Standards", href: "/editorial-standards" },
  { label: "Corrections", href: "/corrections" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Sitemap", href: "/sitemap.xml" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-dark text-paper-light">
      <div className="atlas-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <span className="font-serif-display text-2xl font-semibold text-white">UTAH ATLAS</span>
            <p className="mt-3 text-sm leading-relaxed text-stone">
              Exploring the State. Understanding the Stories.
            </p>
            <p className="mt-2 text-xs text-stone-dark">A Journal of the Beehive State</p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" aria-label="Utah Atlas on Facebook" className="focus-ring text-stone hover:text-white">
                <Facebook size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="Utah Atlas on Instagram" className="focus-ring text-stone hover:text-white">
                <Instagram size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="Utah Atlas on X" className="focus-ring text-stone hover:text-white">
                <Twitter size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="label-eyebrow text-stone-dark">Sections</p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_CATEGORY_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="focus-ring text-sm text-stone hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-eyebrow text-stone-dark">Communities</p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_COMMUNITY_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="focus-ring text-sm text-stone hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-eyebrow text-stone-dark">About</p>
            <ul className="mt-4 space-y-2.5">
              {ABOUT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="focus-ring text-sm text-stone hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-forest pt-6 text-xs text-stone-dark">
          <p>© {year} Utah Atlas. All rights reserved. Independent editorial coverage of the State of Utah.</p>
        </div>
      </div>
    </footer>
  );
}
