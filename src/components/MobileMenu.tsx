"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { MAIN_NAV, EXPLORE_NAV } from "@/lib/nav";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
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

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-paper-light lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div className="atlas-container flex items-center justify-between py-5">
        <span className="font-serif-display text-2xl font-semibold text-ink">UTAH ATLAS</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="focus-ring p-2 text-ink hover:text-clay"
        >
          <X size={24} aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Mobile primary" className="atlas-container flex-1 overflow-y-auto pb-10">
        <ul className="border-t border-line">
          {MAIN_NAV.map((item) => (
            <li key={item.href} className="border-b border-line">
              <Link
                href={item.href}
                onClick={onClose}
                className="focus-ring block py-4 font-serif-display text-xl text-ink hover:text-clay"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="label-eyebrow mt-8 mb-3 text-ink-soft">Explore</p>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
          {EXPLORE_NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className="focus-ring block text-sm text-ink-soft hover:text-clay"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
