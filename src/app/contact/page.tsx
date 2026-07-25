import type { Metadata } from "next";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Eco-Blithe",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-petal">
        Contact Us
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
        Get in touch
      </h1>
      <p className="mt-4 max-w-xl text-charcoal/70">
        The fastest way to reach us is WhatsApp. We are also reachable by
        phone and email during business hours.
      </p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <div className="space-y-4 text-charcoal/80">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-ink">
              Phone / WhatsApp
            </p>
            <p>+27 60 957 1894</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-ink">
              Email
            </p>
            <p>Ecoblithe3@gmail.com</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-ink">
              Business Hours
            </p>
            <p>Monday to Friday, 08:00 to 17:00</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-ink">
              Address
            </p>
            <p>University of the Free State, Bloemfontein, Free State</p>
          </div>
        </div>

        <a
          href={buildWhatsAppLink(
            "Hi Eco-Blithe! I'd like to get in touch."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center rounded-2xl bg-ink p-8 text-center text-paper transition hover:bg-petal"
        >
          <p className="font-display text-xl font-semibold">
            Message us on WhatsApp
          </p>
          <p className="mt-2 text-sm text-paper/80">
            Usually the quickest way to get a reply
          </p>
        </a>
      </div>

      {/* Google Maps */}
      <div className="mt-12">
        <h2 className="font-display text-xl font-semibold text-ink">
          Find us
        </h2>
        <div className="mt-4 overflow-hidden rounded-2xl border border-sage">
          <iframe
            src="https://maps.google.com/maps?q=University+of+the+Free+State,+205+Nelson+Mandela+Drive,+Park+West,+Bloemfontein,+9301&hl=en&z=16&ie=UTF8&iwloc=B&output=embed"
            width="100%"
            height="320"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Eco-Blithe location at University of the Free State, Bloemfontein"
          />
        </div>
        <p className="mt-2 text-xs text-charcoal/50">
          University of the Free State, 205 Nelson Mandela Drive, Park West, Bloemfontein, 9301
        </p>
      </div>

      <div className="mt-16 max-w-lg">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Or send us a message
        </h2>
        <p className="mt-2 text-sm text-charcoal/60">
          Prefer not to use WhatsApp? Fill in the form below and we will
          reply by email.
        </p>
        <div className="mt-6">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}