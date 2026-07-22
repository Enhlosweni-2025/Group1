"use client";

import Link from "next/link";
import { useState } from "react";

const LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/team", label: "Team" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/faqs", label: "FAQs" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sage bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/images/logo.jpg"
            alt="Eco-Blithe"
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="font-display text-xl font-semibold text-ink">
            Eco-Blithe
          </span>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm font-medium text-charcoal">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-petal">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/contact"
          className="hidden rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper transition hover:bg-petal md:inline-block"
        >
          Support Our Mission
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
          className="rounded-md p-2 md:hidden"
        >
          <span className="sr-only">Menu</span>
          <div className="flex h-5 w-6 flex-col justify-between">
            <span className="h-0.5 w-full bg-charcoal" />
            <span className="h-0.5 w-full bg-charcoal" />
            <span className="h-0.5 w-full bg-charcoal" />
          </div>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="border-t border-sage bg-paper md:hidden">
          <ul className="flex flex-col gap-1 px-5 py-4 text-sm font-medium text-charcoal">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-2 hover:bg-sage/60"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-ink px-4 py-2 text-center font-semibold text-paper"
              >
                Support Our Mission
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
