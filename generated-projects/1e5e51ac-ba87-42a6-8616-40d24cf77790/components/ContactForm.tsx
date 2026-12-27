"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { SITE } from "@/lib/site";

type Status = "idle" | "error" | "ready";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      setError("Please complete your name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(`Journey inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${SITE.contactEmail}?subject=${subject}&body=${body}`;
    setStatus("ready");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-strong ring-refract space-y-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm text-white/80">Name</label>
          <input id="name" name="name" type="text" autoComplete="name" className="field" placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm text-white/80">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" className="field" placeholder="you@example.com" />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm text-white/80">Message</label>
        <textarea id="message" name="message" rows={5} className="field resize-y" placeholder="Tell us about your event, wholesale order or tasting." />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-2xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </p>
      )}
      {status === "ready" && (
        <p role="status" className="rounded-2xl border border-cyanGlow/40 bg-cyanGlow/10 px-4 py-3 text-sm text-cyanGlow">
          Your email draft is opening — send it to finish reaching us.
        </p>
      )}

      <button type="submit" className="pill-btn w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden="true" />
        Send message
      </button>
    </form>
  );
}
