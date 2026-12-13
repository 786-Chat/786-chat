'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border border-brand-teal/30 bg-brand-teal/5 p-8 text-center"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-teal/20">
          <Send className="h-6 w-6 text-brand-teal" />
        </div>
        <h3 className="font-display text-2xl font-bold text-brand-charcoal">Message sent!</h3>
        <p className="mt-2 text-brand-charcoal/60">We’ll get back to you within 24 hours.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-brand-charcoal">
            Name
          </label>
          <input
            id="name"
            type="text"
            required
            className="w-full rounded-xl border border-brand-charcoal/20 bg-white px-4 py-3 text-brand-charcoal transition-colors focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-brand-charcoal">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            className="w-full rounded-xl border border-brand-charcoal/20 bg-white px-4 py-3 text-brand-charcoal transition-colors focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-brand-charcoal">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          className="w-full rounded-xl border border-brand-charcoal/20 bg-white px-4 py-3 text-brand-charcoal transition-colors focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
          placeholder="Tell us about your coffee needs..."
        />
      </div>
      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-charcoal px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-brand-orange hover:shadow-lg sm:w-auto"
      >
        Send message
        <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}