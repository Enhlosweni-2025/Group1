"use client";

import { useState } from "react";

export default function NewBlogPostPage() {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, excerpt, content }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setTitle("");
      setExcerpt("");
      setContent("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="mx-auto max-w-2xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-petal">
        Team only
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink">
        Write a blog post
      </h1>
      <p className="mt-2 text-sm text-charcoal/60">
        This page requires the admin password to reach. New posts are
        saved as drafts. Publish them from the admin dashboard.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="title" className="text-sm font-medium text-charcoal">
            Title
          </label>
          <input
            id="title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded-lg border border-sage px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="excerpt"
            className="text-sm font-medium text-charcoal"
          >
            Short summary (optional, shown on the blog list page)
          </label>
          <input
            id="excerpt"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="mt-1 w-full rounded-lg border border-sage px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="content"
            className="text-sm font-medium text-charcoal"
          >
            Full post
          </label>
          <textarea
            id="content"
            required
            rows={10}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="mt-1 w-full rounded-lg border border-sage px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-petal disabled:opacity-60"
        >
          {status === "sending" ? "Saving" : "Save draft"}
        </button>

        {status === "sent" && (
          <p className="text-sm text-ink">
            Saved as a draft. Go to the admin dashboard to publish it.
          </p>
        )}
        {status === "error" && (
          <p className="text-sm text-petal">
            Something went wrong. Try again.
          </p>
        )}
      </form>
    </section>
  );
}
