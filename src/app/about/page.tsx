import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: "About Utah Atlas, a living editorial atlas of the State of Utah.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="atlas-container py-12 md:py-16">
      <AtlasBreadcrumb segments={[{ label: "ABOUT" }]} />
      <div className="atlas-column mt-8">
        <p className="label-eyebrow text-forest">About Utah Atlas</p>
        <h1 className="font-serif-display mt-2 text-4xl font-semibold text-ink md:text-5xl">
          A Living Atlas of Utah
        </h1>
        <div className="prose-atlas mt-8">
          <p>
            Utah Atlas is an independent editorial publication dedicated to covering the full breadth of the
            State of Utah — from the Wasatch Front to the red-rock canyons of the south, from Salt Lake City
            boardrooms to Cache Valley farms.
          </p>
          <p>
            We built Utah Atlas around a simple idea: the state deserves to be read like a field journal, not a
            headline feed. Every story is a place in the atlas — a community, a landscape, a business, an idea —
            and every reader is invited to explore it one entry at a time.
          </p>
          <h2>What We Cover</h2>
          <p>
            Our reporting spans statewide policy and government, local community life, public lands and
            conservation, business and technology, travel and outdoor culture, beauty and wellness, sports, and
            opinion. We report from Salt Lake City, Provo, Ogden, St. George, Logan, Moab, Park City, Cedar
            City, and the rural counties in between.
          </p>
          <h2>Our Approach</h2>
          <p>
            Utah Atlas is produced with care for accuracy, context, and readability. We do not chase
            sensationalism, and we do not treat any single region of the state as more newsworthy than another.
            Every corner of Utah has a story worth telling well.
          </p>
        </div>
      </div>
    </div>
  );
}
