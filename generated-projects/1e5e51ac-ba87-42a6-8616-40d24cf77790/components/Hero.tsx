import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-5xl px-4 pt-10 sm:pt-16">
      <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <span className="eyebrow inline-flex items-center gap-2">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Small-batch roastery
          </span>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Every cup is a <span className="bg-gradient-to-r from-cyanGlow to-violetGlow bg-clip-text text-transparent">journey</span> worth slowing for.
          </h1>
          <p className="max-w-xl text-base text-white/70 sm:text-lg">
            786 Journey Coffee roasts single-origin beans in small batches, then pours them through a glass-forward tasting experience built for curious drinkers.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/services" className="pill-btn">
              Explore services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="pill-btn-ghost">
              Book a tasting
            </Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyanGlow/30 to-violetGlow/30 blur-2xl" aria-hidden="true" />
          <div className="glass-strong ring-refract relative grid h-full place-items-center rounded-full p-8 text-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">Today&apos;s pour</p>
              <p className="mt-2 text-2xl font-semibold">Ethiopia Guji</p>
              <p className="mt-1 text-sm text-white/70">Jasmine · Peach · Honey</p>
            </div>
          </div>
          <div className="glass-soft animate-float absolute -left-4 top-6 rounded-2xl px-4 py-3 text-xs sm:-left-8">
            <p className="font-semibold text-cyanGlow">Roast level</p>
            <p className="text-white/70">Light-medium</p>
          </div>
          <div className="glass-soft animate-float absolute -right-2 bottom-8 rounded-2xl px-4 py-3 text-xs [animation-delay:1.5s] sm:-right-6">
            <p className="font-semibold text-violetGlow">Brew time</p>
            <p className="text-white/70">3 min 20 s</p>
          </div>
        </div>
      </div>
    </section>
  );
}
