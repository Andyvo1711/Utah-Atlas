import Link from "next/link";

export default function NotFound() {
  return (
    <div className="atlas-container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="label-eyebrow text-clay-dark">Page Not Found</p>
      <h1 className="font-serif-display mt-3 text-5xl font-semibold text-ink md:text-6xl">
        This entry isn&rsquo;t in the atlas.
      </h1>
      <p className="mt-4 max-w-md text-ink-soft leading-relaxed">
        The page you&rsquo;re looking for may have moved or never existed. Try returning home or searching the
        full archive.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link href="/" className="focus-ring bg-forest px-6 py-3 text-sm font-medium tracking-wide text-white hover:bg-forest-dark transition-colors">
          Return Home
        </Link>
        <Link href="/archive" className="focus-ring label-eyebrow text-clay-dark hover:text-clay">
          Browse the Atlas Archive
        </Link>
      </div>
    </div>
  );
}
