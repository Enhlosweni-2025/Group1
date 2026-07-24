"use client";

import { useMemo, useState } from "react";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";

const PACK_PRICE = 60;
// Reusable pad packs typically last 3-5 years with proper care and
// washing, per Eco-Blithe. No specific school-days-per-pack figure is
// shown, since Eco-Blithe has not yet collected impact data to state
// one confidently. The widget uses general wording instead until that
// data exists.

function SnapCounter({
  label,
  value,
  onChange,
  accent,
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
  accent: "ink" | "petal";
}) {
  const accentBorder = accent === "ink" ? "border-ink/40" : "border-petal/50";

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    if (raw === "") {
      onChange(0);
      return;
    }
    const parsed = parseInt(raw, 10);
    if (Number.isNaN(parsed)) return;
    onChange(Math.max(0, parsed));
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm font-semibold text-charcoal">{label}</p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          aria-label={`Decrease ${label}`}
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-charcoal/20 text-lg font-bold text-charcoal transition hover:border-charcoal/40 active:scale-95"
        >
          –
        </button>

        <input
          type="number"
          inputMode="numeric"
          min={0}
          value={value}
          onChange={handleInputChange}
          aria-label={`${label} quantity, type a number for bulk amounts`}
          className={`h-11 w-16 rounded-full border-2 ${accentBorder} text-center text-lg font-semibold text-charcoal focus-visible:outline-none`}
        />

        <button
          type="button"
          onClick={() => onChange(value + 1)}
          aria-label={`Increase ${label}`}
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-charcoal/20 text-lg font-bold text-charcoal transition hover:border-charcoal/40 active:scale-95"
        >
          +
        </button>
      </div>
      <p className="font-mono tabular text-sm text-charcoal/70">
        {value} pack{value === 1 ? "" : "s"}
      </p>
    </div>
  );
}

export default function SponsorWidget() {
  const [personalPacks, setPersonalPacks] = useState(1);
  const [sponsoredPacks, setSponsoredPacks] = useState(1);

  const total = (personalPacks + sponsoredPacks) * PACK_PRICE;

  const whatsappHref = useMemo(
    () =>
      buildWhatsAppLink(buildOrderMessage({ personalPacks, sponsoredPacks })),
    [personalPacks, sponsoredPacks]
  );

  return (
    <div className="relative overflow-hidden rounded-pad border-2 border-ink/10 bg-white p-6 shadow-sm sm:p-10">
      <p className="font-display text-2xl font-semibold text-ink sm:text-3xl">
        Build your order
      </p>
      <p className="mt-2 max-w-xl text-sm text-charcoal/70">
        Every pack is R{PACK_PRICE}. Add a pack for yourself, sponsor one for
        a girl who can&apos;t afford one, or both, and see the impact update
        as you go.
      </p>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <SnapCounter
          label="For yourself"
          value={personalPacks}
          onChange={setPersonalPacks}
          accent="ink"
        />
        <SnapCounter
          label="Sponsor a girl"
          value={sponsoredPacks}
          onChange={setSponsoredPacks}
          accent="petal"
        />
      </div>

      <div className="mt-8 rounded-2xl bg-sage/50 p-5">
        <p className="font-mono tabular text-3xl font-semibold text-ink">
          R{total}
        </p>
        <p className="mt-1 text-sm text-charcoal/70">
          {sponsoredPacks > 0
            ? "Your sponsorship helps a girl stay in school with dignity and confidence by providing access to reusable sanitary pads."
            : "Add a sponsored pack to help a girl stay in school with dignity."}
        </p>
      </div>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-ochre px-6 py-4 text-center font-semibold text-charcoal transition hover:bg-ochre/90 sm:w-auto"
      >
        Order via WhatsApp →
      </a>
    </div>
  );
}
