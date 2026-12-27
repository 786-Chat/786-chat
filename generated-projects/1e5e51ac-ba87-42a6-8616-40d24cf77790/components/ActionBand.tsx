import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ActionBand() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-20">
      <div className="glass-strong ring-refract flex flex-col items-center gap-5 p-8 text-center sm:p-12">
        <p className="eyebrow">Ready when you are</p>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Let&apos;s plan your next pour.
        </h2>
        <p className="max-w-xl text-sm text-white/70">
          Tell us about your event, wholesale needs or tasting curiosity and we&apos;ll reply within one business day.
        </p>
        <Link href="/contact" className="pill-btn">
          Start a conversation
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
