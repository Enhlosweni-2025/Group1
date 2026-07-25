import Link from "next/link";
import ComingSoonLink from "./ComingSoonLink";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-sage bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold">Eco-Blithe</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/80">
            Empowering girls. Restoring dignity. Creating sustainable change.
            A women-led social enterprise based at the University of the Free
            State, Bloemfontein.
          </p>
          <div className="mt-4">
            <ComingSoonLink className="text-sm text-ochre hover:text-white underline decoration-ochre underline-offset-4">
              Download company profile
            </ComingSoonLink>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-ochre">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li>WhatsApp / Calls: +27 60 957 1894</li>
            <li>
              <a
              href="mailto:ecoblithe3@gmail.com"
              className="text-ochre/90 transition hover:text-ochre"
            >
              ecoblithe3@gmail.com
            </a>
              
              
              
              </li>
            <li>Mon - Fri, 08:00 - 17:00</li>
            <li>University of the Free State, Bloemfontein</li>
            <li>
              <a
                href="https://www.instagram.com/ecoblithe"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ochre/90 transition hover:text-ochre"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-ochre">
            Explore
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-paper/80">
            <li><Link href="/products" className="hover:text-white">Products</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/gallery" className="hover:text-white">Gallery</Link></li>
            <li><Link href="/testimonials" className="hover:text-white">Testimonials</Link></li>
            <li><Link href="/faqs" className="hover:text-white">FAQs</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar — developer credit */}
      <div className="border-t border-paper/10 px-5 py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center text-xs text-paper/50 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Eco-Blithe. Choose Health · Choose
            Dignity · Choose Sustainability.
          </p>
          <p>
            Designed & developed by{" "}
            <a
              href="mailto:velenkosininkosi02@gmail.com"
              className="text-ochre/90 transition hover:text-ochre"
            >
              Darrell Velenkosini Nkosi
            </a>
            <span className="hidden sm:inline"> · </span>
            <br className="sm:hidden" />
            Full-Stack Developer · StartupX Pilot Buildathon 2026
          </p>
        </div>
      </div>
    </footer>
  );
}