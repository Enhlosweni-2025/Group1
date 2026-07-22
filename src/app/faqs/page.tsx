import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | Eco-Blithe",
};

const FAQS = [
  {
    q: "Are reusable pads hygienic?",
    a: "Yes. When washed and dried properly after each use, reusable pads are a hygienic and safe alternative to disposables. We cover correct care in every workshop.",
  },
  {
    q: "How long do they last?",
    a: "With proper care, a reusable pad pack is built to last far longer than a single month of disposables, making it a lasting saving for the people who use it.",
  },
  {
    q: "Do you deliver?",
    a: "Yes, we deliver. There is no delivery fee within Bloemfontein. Outside Bloemfontein, delivery is by courier.",
  },
  {
    q: "Can organisations partner with Eco-Blithe?",
    a: "Yes. Schools, NGOs, and corporates can partner with us on hygiene campaigns, workshops, and sponsorship. See our Services page or message us on WhatsApp to start the conversation.",
  },
];

export default function FaqsPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-petal">
        FAQs
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
        Common questions
      </h1>

      <div className="mt-10 divide-y divide-sage">
        {FAQS.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-display text-lg font-semibold text-ink">
              {item.q}
              <span className="ml-4 text-2xl text-petal group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <p className="mt-3 text-charcoal/70">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
