"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Search, ChevronDown } from "lucide-react";
import { MAIN_NAV, EXPLORE_NAV } from "@/lib/nav";
import MobileMenu from "@/components/MobileMenu";
import SearchModal from "@/components/SearchModal";

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const exploreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleScroll() {
      setIsSticky(window.scrollY > window.innerHeight * 0.6);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (exploreRef.current && !exploreRef.current.contains(event.target as Node)) {
        setIsExploreOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsExploreOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      <header
        className={`top-0 z-40 w-full border-b border-line bg-paper transition-shadow ${
          isSticky ? "sticky shadow-[0_1px_0_0_var(--color-line)]" : "relative"
        }`}
      >
        <div className="atlas-container flex items-center justify-between gap-6 py-5 md:py-6">
          <div>
            <Link href="/" className="focus-ring inline-block">
              <span className="font-serif-display text-2xl md:text-3xl font-semibold tracking-tight text-ink">
                UTAH ATLAS
              </span>
            </Link>
            <p className="mt-1 hidden text-xs leading-tight text-ink-soft md:block">
              Exploring the State.
              <br />
              Understanding the Stories.
            </p>
          </div>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-7">
            {MAIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring label-eyebrow text-ink-soft hover:text-clay transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="relative" ref={exploreRef}>
              <button
                type="button"
                onClick={() => setIsExploreOpen((v) => !v)}
                aria-expanded={isExploreOpen}
                aria-haspopup="true"
                className="focus-ring label-eyebrow flex items-center gap-1 text-ink-soft hover:text-clay transition-colors"
              >
                Explore
                <ChevronDown size={13} aria-hidden="true" />
              </button>
              {isExploreOpen && (
                <div className="absolute right-0 top-full mt-3 w-56 border border-line bg-paper-light py-2 shadow-sm">
                  {EXPLORE_NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsExploreOpen(false)}
                      className="focus-ring block px-4 py-2 text-sm text-ink hover:bg-stone/40 hover:text-clay"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
              className="focus-ring p-2 text-ink hover:text-clay transition-colors"
            >
              <Search size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              className="focus-ring p-2 text-ink hover:text-clay transition-colors lg:hidden"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
