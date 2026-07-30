import { formatEditionDate } from "@/lib/dates";

export default function EditionStrip() {
  const today = new Date().toISOString();
  const edition = formatEditionDate(today);

  return (
    <div className="border-b border-line bg-paper-light">
      <div className="atlas-container flex items-center justify-center py-2.5">
        <p className="label-eyebrow text-center text-ink-soft">
          UTAH • {edition} • VOL. 01
        </p>
      </div>
    </div>
  );
}
