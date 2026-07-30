export default function Newsletter() {
  return (
    <section className="border-y border-line bg-stone/30" aria-labelledby="newsletter-heading">
      <div className="atlas-container py-16 md:py-20">
        <div className="mx-auto max-w-xl text-center">
          <p className="label-eyebrow text-clay-dark">The Field Notes</p>
          <h2 id="newsletter-heading" className="font-serif-display mt-3 text-3xl md:text-4xl font-semibold text-ink">
            A thoughtful Utah briefing
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            A thoughtful Utah briefing covering communities, public lands, business, travel, culture, and local
            life — delivered when there is something worth reading.
          </p>
          <form className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center" aria-label="Newsletter signup">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@example.com"
              className="focus-ring w-full border border-line bg-paper-light px-4 py-3 text-sm text-ink placeholder:text-ink-soft sm:max-w-xs"
            />
            <button
              type="submit"
              className="focus-ring whitespace-nowrap bg-forest px-6 py-3 text-sm font-medium tracking-wide text-white hover:bg-forest-dark transition-colors"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-4 text-xs text-ink-soft">
            We respect your privacy. Unsubscribe anytime. No spam, ever.
          </p>
        </div>
      </div>
    </section>
  );
}
