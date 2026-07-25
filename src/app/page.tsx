import Link from "next/link";
import SponsorWidget from "@/components/SponsorWidget";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:pt-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-petal">
              A women-led social enterprise
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              Empowering girls. Restoring dignity. Creating sustainable
              change.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-charcoal/80">
              Eco-Blithe provides reusable sanitary pads and menstrual health
              education to empower girls and women, while protecting the
              environment.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#build-your-order"
                className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-petal"
              >
                Support Our Mission
              </Link>
              <Link
                href="/about"
                className="rounded-full border-2 border-ink px-6 py-3 font-semibold text-ink transition hover:bg-sage/50"
              >
                Our Story
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-pad bg-sage sm:aspect-[4/3]">
            <img
              src="/images/outreach-hero.jpg"
              alt="Eco-Blithe team handing over reusable pad donations at a school"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* The problem, in real numbers */}
      <section className="bg-ink py-16 text-paper">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            The conversation has started
          </h2>
          <p className="mt-2 max-w-2xl text-paper/80">
            What are you using during your period? It&apos;s time to rethink
            what we use, and who gets left out when products aren&apos;t
            affordable.
          </p>

          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            <div>
              <p className="font-mono text-4xl font-semibold text-ochre">
                3.7M
              </p>
              <p className="mt-2 text-sm text-paper/80">
                girls in South Africa cannot afford menstrual hygiene products
              </p>
            </div>
            <div>
              <p className="font-mono text-4xl font-semibold text-ochre">
                30%
              </p>
              <p className="mt-2 text-sm text-paper/80">
                of schoolgirls miss school during their periods due to lack of access
              </p>
            </div>
            <div>
              <p className="font-mono text-4xl font-semibold text-ochre">
                R60
              </p>
              <p className="mt-2 text-sm text-paper/80">
                one reusable Eco-Blithe pad pack, built to last far longer
                than the disposables it replaces
              </p>
            </div>
          </div>

          <p className="mt-8 text-xs text-paper/50">
            Sources: MIET Africa / UNESCO Menstrual Health Country Snapshot; Women&apos;s Report Africa (2023) drawing from Statistics South Africa General Household Survey.
          </p>
        </div>
      </section>

      {/* Signature feature */}
      <section id="build-your-order" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-ink">
            Choose Health. Choose Dignity. Choose Sustainability.
          </h2>
          <p className="mt-3 text-charcoal/70">
            Buy for yourself, sponsor a girl who needs it, or both, and see
            what your order means, in real terms, before you send it.
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-2xl">
          <SponsorWidget />
        </div>
      </section>

      {/* Products teaser */}
      <section className="bg-sage/40 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl font-semibold text-ink">
            What we offer
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Reusable Sanitary Pad Pack", price: "R60" },
              { name: "Menstrual Health Workshops", price: "Quotation" },
              { name: "Hygiene Campaigns", price: "Quotation" },
              { name: "Corporate Partnerships", price: "Quotation" },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <p className="font-display text-lg font-semibold text-ink">
                  {item.name}
                </p>
                <p className="mt-2 font-mono text-petal">{item.price}</p>
              </div>
            ))}
          </div>
          <Link
            href="/products"
            className="mt-8 inline-block font-semibold text-ink underline decoration-petal decoration-2 underline-offset-4"
          >
            See all products and services →
          </Link>
        </div>
      </section>
    </>
  );
}
