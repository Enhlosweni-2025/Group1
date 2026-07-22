import type { Metadata } from "next";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Products & Services | Eco-Blithe",
};

const OFFERINGS = [
  {
    name: "Reusable Sanitary Pad Pack",
    price: "R60",
    description:
      "100% washable and reusable. Cost-effective, eco-friendly, comfortable and secure, a healthier choice than disposables, with real long-term savings.",
  },
  {
    name: "Menstrual Health Workshops",
    price: "On quotation",
    description:
      "Education sessions for schools and organisations covering menstrual health, hygiene, and confident, informed product use.",
  },
  {
    name: "Hygiene Campaigns",
    price: "On quotation",
    description:
      "Outreach campaigns that pair product donations with education, run in partnership with schools and community organisations.",
  },
  {
    name: "Corporate Partnerships",
    price: "On quotation",
    description:
      "Sponsor outreach at scale, corporate partners fund pad packs and workshops for schools in their communities of impact.",
  },
];

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="font-display text-4xl font-semibold text-ink">
        Products &amp; Services
      </h1>
      <p className="mt-3 max-w-xl text-charcoal/70">
        Reusable, affordable, and built around education, not just a
        product.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {OFFERINGS.map((item) => {
          const message = `Hi Eco-Blithe! I'd like to enquire about: ${item.name}.`;
          return (
            <div
              key={item.name}
              className="flex flex-col rounded-2xl border border-sage bg-white p-6"
            >
              <p className="font-display text-xl font-semibold text-ink">
                {item.name}
              </p>
              <p className="mt-1 font-mono text-petal">{item.price}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/70">
                {item.description}
              </p>
              <a
                href={buildWhatsAppLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block w-fit rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-petal"
              >
                Enquire on WhatsApp
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
