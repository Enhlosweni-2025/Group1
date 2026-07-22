"use client";

import { useEffect, useState } from "react";

type Testimonial = {
  _id: string;
  name: string;
  role: string | null;
  message: string;
};

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  useEffect(() => {
    fetch("/api/testimonials")
      .then((res) => res.json())
      .then((data) => setTestimonials(data.testimonials ?? []))
      .catch(() => setTestimonials([]))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role, message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setName("");
      setRole("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-petal">
        Testimonials
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
        What people say about Eco-Blithe
      </h1>

      <div className="mt-10 space-y-5">
        {loading && (
          <p className="text-sm text-charcoal/50">Loading testimonials.</p>
        )}
        {!loading && testimonials.length === 0 && (
          <p className="text-sm text-charcoal/50">
            No testimonials yet. Be the first to share your experience below.
          </p>
        )}
        {testimonials.map((t) => (
          <blockquote
            key={t._id}
            className="rounded-2xl bg-sage/40 p-6 text-charcoal/80"
          >
            <p className="italic">&ldquo;{t.message}&rdquo;</p>
            <footer className="mt-3 text-sm font-semibold text-ink">
              {t.name}
              {t.role ? `, ${t.role}` : ""}
            </footer>
          </blockquote>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-sage p-6">
        <h2 className="font-display text-xl font-semibold text-ink">
          Share your experience
        </h2>
        <p className="mt-1 text-sm text-charcoal/60">
          Submissions are reviewed before they appear on this page.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="name" className="text-sm font-medium text-charcoal">
              Name
            </label>
            <input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-sage px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="role" className="text-sm font-medium text-charcoal">
              Role or organisation (optional)
            </label>
            <input
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-1 w-full rounded-lg border border-sage px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="text-sm font-medium text-charcoal"
            >
              Your experience
            </label>
            <textarea
              id="message"
              required
              maxLength={600}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full rounded-lg border border-sage px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-petal disabled:opacity-60"
          >
            {status === "sending" ? "Sending" : "Submit for review"}
          </button>

          {status === "sent" && (
            <p className="text-sm text-ink">
              Thank you. Your testimonial has been submitted for review.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-petal">
              Something went wrong. Please try again or message us on
              WhatsApp instead.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
