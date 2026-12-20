"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-6 sm:grid-cols-2"
      aria-label="Contact 786 Journey Coffee"
    >
      <div className="sm:col-span-1">
        <label htmlFor="name" className="text-xs font-bold uppercase tracking-[0.2em]">
          Name
        </label>
        <input id="name" name="name" type="text" required placeholder="Your name" className="field mt-1" />
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="email" className="text-xs font-bold uppercase tracking-[0.2em]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="field mt-1"
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="topic" className="text-xs font-bold uppercase tracking-[0.2em]">
          What do you need?
        </label>
        <select id="topic" name="topic" className="field mt-1" defaultValue="tasting">
          <option value="tasting">Book a tasting</option>
          <option value="wholesale">Wholesale beans</option>
          <option value="workshop">Brew workshop</option>
          <option value="cafe">Café takeover</option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-xs font-bold uppercase tracking-[0.2em]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Tell us about your coffee plans..."
          className="field mt-1 resize-y"
        />
      </div>

      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="magnetic inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-ink bg-ember px-7 text-sm font-bold text-ink"
        >
          Send message
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
        {submitted && (
          <p role="status" className="text-sm font-semibold text-ink">
            Thanks — we&apos;ll get back to you within two working days.
          </p>
        )}
      </div>
    </form>
  );
}
