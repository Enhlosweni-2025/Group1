import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | Eco-Blithe",
};

const PHOTOS = [
  { file: "gallery-1.jpg", caption: "Reusable pad packs ready for distribution" },
  { file: "gallery-2.jpg", caption: "Handing over a donation of pad packs" },
  { file: "gallery-3.jpg", caption: "Students receiving pad packs and information at an outreach event" },
  { file: "gallery-4.jpg", caption: "Presenting at a school hygiene awareness event" },
  { file: "gallery-5.jpg", caption: "A learner reading Eco-Blithe's information pamphlet" },
  { file: "gallery-6.jpg", caption: "The Eco-Blithe team at Karabelo Primary School" },
  { file: "gallery-7.jpg", caption: "Showcasing a reusable pad and packaging" },
  { file: "gallery-8.jpg", caption: "Recognised at an entrepreneurship competition" },
];

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-petal">
        Gallery
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
        Our outreach in pictures
      </h1>
      <p className="mt-4 max-w-xl text-charcoal/70">
        Moments from our school visits, hygiene campaigns, and community
        partnerships across the Free State.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PHOTOS.map((photo) => (
          <figure
            key={photo.file}
            className="overflow-hidden rounded-2xl bg-sage/40"
          >
            <img
              src={`/images/${photo.file}`}
              alt={photo.caption}
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="p-3 text-sm text-charcoal/70">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
