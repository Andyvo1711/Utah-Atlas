"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X, Search } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    onClose();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/70 pt-24 md:pt-32"
      role="dialog"
      aria-modal="true"
      aria-label="Search Utah Atlas"
      onClick={onClose}
    >
      <div
        className="atlas-container w-full max-w-2xl bg-paper-light p-6 md:p-8 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <span className="label-eyebrow text-ink-soft">Search Utah Atlas</span>
          <button type="button" onClick={onClose} aria-label="Close search" className="focus-ring p-1 text-ink hover:text-clay">
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <form onSubmit={handleSubmit} role="search" className="flex items-center gap-3 border-b-2 border-ink pb-3">
          <Search size={20} className="text-ink-soft" aria-hidden="true" />
          <label htmlFor="atlas-search-input" className="sr-only">
            Search articles
          </label>
          <input
            ref={inputRef}
            id="atlas-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search communities, parks, stories…"
            className="focus-ring w-full bg-transparent font-serif-display text-xl text-ink placeholder:text-ink-soft outline-none"
          />
        </form>
        <button
          type="submit"
          onClick={handleSubmit}
          className="focus-ring mt-6 bg-forest px-5 py-2.5 text-sm font-medium tracking-wide text-white hover:bg-forest-dark transition-colors"
        >
          Search Atlas
        </button>
      </div>
    </div>
  );
}
