import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";

export const metadata: Metadata = buildMetadata({
  title: "Editorial Standards",
  description: "The editorial standards and principles that guide Utah Atlas reporting.",
  path: "/editorial-standards",
});

export default function EditorialStandardsPage() {
  return (
    <div className="atlas-container py-12 md:py-16">
      <AtlasBreadcrumb segments={[{ label: "EDITORIAL STANDARDS" }]} />
      <div className="atlas-column mt-8">
        <p className="label-eyebrow text-forest">Our Principles</p>
        <h1 className="font-serif-display mt-2 text-4xl font-semibold text-ink md:text-5xl">Editorial Standards</h1>
        <div className="prose-atlas mt-8">
          <p>
            Utah Atlas is committed to accurate, fair, and contextual reporting on every community we cover. Our
            editorial standards guide how we research, write, and publish.
          </p>
          <h2>Accuracy</h2>
          <p>
            We verify facts with primary sources wherever possible and correct errors promptly and transparently.
          </p>
          <h2>Fairness</h2>
          <p>
            We seek comment from the people and organizations we report on and represent multiple perspectives on
            contested issues.
          </p>
          <h2>Independence</h2>
          <p>
            Utah Atlas does not accept payment in exchange for favorable coverage. Sponsored or promotional
            content, where it exists, is clearly labeled.
          </p>
          <h2>Statewide Balance</h2>
          <p>
            We intentionally report across the entire state — not only Salt Lake City or the national parks —
            because every Utah community deserves serious coverage.
          </p>
        </div>
      </div>
    </div>
  );
}
