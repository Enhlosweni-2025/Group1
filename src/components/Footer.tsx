import Link from "next/link";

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
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-ochre">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li>WhatsApp / Calls: +27 60 957 1894</li>
            <li>Ecoblithe3@gmail.com</li>
            <li>Mon-Fri, 08:00-17:00</li>
            <li>University of the Free State, Bloemfontein</li>
            <li>
              <a
                href="https://www.instagram.com/ecoblithe"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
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

      <div className="border-t border-paper/10 px-5 py-5 text-center text-xs text-paper/60">
        © {new Date().getFullYear()} Eco-Blithe. Choose Health · Choose
        Dignity · Choose Sustainability.
        <br className="sm:hidden" />
        <span className="text-ochre sm:before:content-['_·_']">
          Website by Darrell Velenkosini Nkosi -{" "}
          <a
            href="mailto:velenkosininkosi02@gmail.com"
            className="text-ochre hover:text-sm font-semibold uppercase tracking-wide"
          >
            velenkosininkosi02@gmail.com
          </a>
        </span>

      </div>
    </footer>
  );
}
