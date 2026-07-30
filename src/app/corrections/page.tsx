import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";

export const metadata: Metadata = buildMetadata({
  title: "Corrections",
  description: "How Utah Atlas handles corrections and requests to review published stories.",
  path: "/corrections",
});

export default function CorrectionsPage() {
  return (
    <div className="atlas-container py-12 md:py-16">
      <AtlasBreadcrumb segments={[{ label: "CORRECTIONS" }]} />
      <div className="atlas-column mt-8">
        <p className="label-eyebrow text-forest">Accountability</p>
        <h1 className="font-serif-display mt-2 text-4xl font-semibold text-ink md:text-5xl">Corrections</h1>
        <div className="prose-atlas mt-8">
          <p>
            Utah Atlas corrects factual errors as soon as they are identified and verified. If you believe a
            story contains an inaccuracy, please contact our editorial team with the article title, the specific
            claim in question, and any supporting information.
          </p>
          <p>
            Email corrections requests to <a href="mailto:corrections@utahatlas.example">corrections@utahatlas.example</a>.
          </p>
          <p>
            Substantive corrections are noted directly within the affected article. Utah Atlas does not remove
            published stories except in rare circumstances involving legal or safety concerns.
          </p>
        </div>
      </div>
    </div>
  );
}
