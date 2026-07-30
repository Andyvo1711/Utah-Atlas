import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Get in touch with the Utah Atlas editorial team.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="atlas-container py-12 md:py-16">
      <AtlasBreadcrumb segments={[{ label: "CONTACT" }]} />
      <div className="atlas-column mt-8">
        <p className="label-eyebrow text-forest">Get in Touch</p>
        <h1 className="font-serif-display mt-2 text-4xl font-semibold text-ink md:text-5xl">Contact Utah Atlas</h1>
        <div className="prose-atlas mt-8">
          <p>
            We welcome story tips, corrections, and feedback from readers across every region of Utah. Whether
            you have a lead in Moab or a correction from Logan, we want to hear from you.
          </p>
          <h2>Editorial Tips</h2>
          <p>Email: <a href="mailto:tips@utahatlas.example">tips@utahatlas.example</a></p>
          <h2>General Inquiries</h2>
          <p>Email: <a href="mailto:hello@utahatlas.example">hello@utahatlas.example</a></p>
          <h2>Mailing Address</h2>
          <p>Utah Atlas Editorial Office<br />Salt Lake City, Utah</p>
        </div>
      </div>
    </div>
  );
}
