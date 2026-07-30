import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "The Utah Atlas terms of use.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="atlas-container py-12 md:py-16">
      <AtlasBreadcrumb segments={[{ label: "TERMS" }]} />
      <div className="atlas-column mt-8">
        <p className="label-eyebrow text-forest">Legal</p>
        <h1 className="font-serif-display mt-2 text-4xl font-semibold text-ink md:text-5xl">Terms of Use</h1>
        <div className="prose-atlas mt-8">
          <p>
            By accessing Utah Atlas, you agree to the following terms. Utah Atlas content is provided for
            informational and editorial purposes only.
          </p>
          <h2>Content Use</h2>
          <p>
            Articles, photographs, and other content published on Utah Atlas are the property of Utah Atlas or
            its contributors and may not be reproduced without permission, except for brief excerpts with
            attribution.
          </p>
          <h2>No Warranty</h2>
          <p>
            Utah Atlas strives for accuracy but makes no warranty regarding the completeness or timeliness of
            published information.
          </p>
          <h2>Changes</h2>
          <p>These terms may be updated periodically. Continued use of the site constitutes acceptance of the current terms.</p>
        </div>
      </div>
    </div>
  );
}
