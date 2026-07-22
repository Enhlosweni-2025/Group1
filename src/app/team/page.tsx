import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team | Eco-Blithe",
};

const TEAM = [
  {
    name: "Gugulethu Zwane",
    role: "Chief Executive Officer - On the right side",
    bio: "Leads strategy, partnerships, fundraising, and operations.",
    photo: "/images/team-ceo.jpg",
  },
  {
    name: "Owami",
    role: "Finance - On the left side",
    bio: "Manages Eco-Blithe's finances.",
    photo: "/images/team-owami.jpg",
  },
  {
    name: "Nompumelelo Motaung",
    role: "Marketing",
    bio: "Leads Eco-Blithe's marketing.",
    photo: null,
  },
];

export default function TeamPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-petal">
        Our Team
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
        The people behind Eco-Blithe
      </h1>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {TEAM.map((member) => (
          <div key={member.name} className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="aspect-square w-full overflow-hidden rounded-xl bg-sage/40">
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-charcoal/40">
                  Photo coming soon
                </div>
              )}
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold text-ink">
              {member.name}
            </h2>
            <p className="text-sm font-medium text-petal">{member.role}</p>
            <p className="mt-2 text-sm text-charcoal/70">{member.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
