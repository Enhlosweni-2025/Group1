"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot, real visitors leave this blank
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [errorText, setErrorText] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorText("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorText(data.error || "Something went wrong.");
        setStatus("error");
        return;
      }
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setErrorText("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-sage/40 p-6 text-center">
        <p className="font-display text-lg font-semibold text-ink">
          Message sent
        </p>
        <p className="mt-2 text-sm text-charcoal/70">
          Thank you for reaching out. We will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot field: hidden from real visitors with CSS, but visible
          to most spam bots, which tend to fill in every field they see. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field blank</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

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
        <label htmlFor="email" className="text-sm font-medium text-charcoal">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border border-sage px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="text-sm font-medium text-charcoal"
        >
          Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-lg border border-sage px-3 py-2 text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-petal disabled:opacity-60"
      >
        {status === "sending" ? "Sending" : "Send message"}
      </button>

      {status === "error" && (
        <p className="text-sm text-petal">{errorText}</p>
      )}
    </form>
  );
}
