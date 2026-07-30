import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import AtlasBreadcrumb from "@/components/AtlasBreadcrumb";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "The Utah Atlas privacy policy.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="atlas-container py-12 md:py-16">
      <AtlasBreadcrumb segments={[{ label: "PRIVACY" }]} />
      <div className="atlas-column mt-8">
        <p className="label-eyebrow text-forest">Legal</p>
        <h1 className="font-serif-display mt-2 text-4xl font-semibold text-ink md:text-5xl">Privacy Policy</h1>
        <div className="prose-atlas mt-8">
          <p>
            Utah Atlas respects reader privacy. This policy describes the limited information we collect and how
            it is used.
          </p>
          <h2>Newsletter Signup</h2>
          <p>
            If you subscribe to The Field Notes, we collect only your email address for the purpose of sending
            editorial updates. We do not sell or share subscriber information with third parties.
          </p>
          <h2>Analytics</h2>
          <p>
            We may use basic, privacy-respecting analytics to understand aggregate readership trends. This data
            is not used to identify individual readers.
          </p>
          <h2>Cookies</h2>
          <p>Utah Atlas uses minimal cookies necessary for basic site functionality.</p>
          <h2>Contact</h2>
          <p>Questions about this policy may be directed to <a href="mailto:privacy@utahatlas.example">privacy@utahatlas.example</a>.</p>
        </div>
      </div>
    </div>
  );
}
