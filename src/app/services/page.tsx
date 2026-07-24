import type { Metadata } from "next";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Services | Eco-Blithe",
};

const SERVICES = [
  {
    name: "Menstrual Health Workshops",
    detail:
      "Interactive sessions for schools, NGOs, and community groups covering menstrual health basics, correct product use and care, and breaking the stigma around periods.",
  },
  {
    name: "Hygiene Campaigns",
    detail:
      "On-the-ground campaigns pairing product donations with education, run at schools and in communities where period poverty affects attendance and confidence.",
  },
  {
    name: "Corporate Partnerships",
    detail:
      "We work with companies who want to fund outreach at scale. Your sponsorship translates directly into pad packs and workshops delivered to schools in your communities of impact, with reporting you can share internally.",
  },
];

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-petal">
        Services
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
        Education and outreach, not just products
      </h1>
      <p className="mt-4 max-w-xl text-charcoal/70">
        A pad alone does not fix period poverty. Eco-Blithe pairs every
        product with education, so girls and women know how to use, care
        for, and talk about reusable products with confidence.
      </p>

      <div className="mt-12 space-y-8">
        {SERVICES.map((service) => (
          <div
            key={service.name}
            className="border-b border-sage pb-8 last:border-none"
          >
            <h2 className="font-display text-2xl font-semibold text-ink">
              {service.name}
            </h2>
            <p className="mt-2 max-w-2xl text-charcoal/70">
              {service.detail}
            </p>
            <a
              href={buildWhatsAppLink(
                `Hi Eco-Blithe! I'd like to submit a partnership request for: ${service.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-semibold text-ink underline decoration-petal decoration-2 underline-offset-4"
            >
              Request a Partnership on WhatsApp
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
