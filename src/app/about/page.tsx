import type { Metadata } from "next";
import ComingSoonLink from "@/components/ComingSoonLink";

export const metadata: Metadata = {
  title: "About Us | Eco-Blithe",
};

const VALUES = [
  "Dignity",
  "Empowerment",
  "Sustainability",
  "Innovation",
  "Community",
  "Integrity",
  "Inclusion",
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-petal">
        About Us
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
        A future where no girl misses opportunities because of period
        poverty.
      </h1>

      <p className="mt-6 text-lg leading-relaxed text-charcoal/80">
        Eco-Blithe is a women-led social enterprise providing affordable
        reusable sanitary pads, menstrual health education, and hygiene
        outreach to reduce period poverty. We are based at the University of
        the Free State in Bloemfontein.
      </p>

      <div className="mt-8">
        <ComingSoonLink className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-paper">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Download company profile
        </ComingSoonLink>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        <div className="rounded-2xl bg-sage/40 p-6">
          <h2 className="font-display text-xl font-semibold text-ink">
            Our Mission
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
            To empower girls and women through affordable reusable menstrual
            hygiene solutions while promoting education, dignity, and
            sustainability.
          </p>
        </div>
        <div className="rounded-2xl bg-sage/40 p-6">
          <h2 className="font-display text-xl font-semibold text-ink">
            Our Vision
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
            A future where no girl or woman misses opportunities because of
            period poverty.
          </p>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="font-display text-xl font-semibold text-ink">
          The Problem We Solve
        </h2>
        <p className="mt-3 text-charcoal/80">
          Eco-Blithe provides affordable menstrual products to girls and
          women who cannot consistently afford disposable sanitary pads,
          combining sustainability, affordability, and social impact through
          reusable products and education.
        </p>
      </div>

      <div className="mt-12">
        <h2 className="font-display text-xl font-semibold text-ink">
          Our Values
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {VALUES.map((value) => (
            <li
              key={value}
              className="rounded-full border border-ink/20 px-4 py-1.5 text-sm font-medium text-ink"
            >
              {value}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
