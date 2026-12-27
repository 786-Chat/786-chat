"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const METHODS = [
  { id: "pour", label: "Pour-over", time: "3:20", note: "Bright, clean, floral." },
  { id: "press", label: "French press", time: "4:00", note: "Full body, cocoa finish." },
  { id: "cold", label: "Cold brew", time: "16:00", note: "Smooth, low acid, sweet." }
] as const;

export function BrewDemo() {
  const [active, setActive] = useState<(typeof METHODS)[number]["id"]>("pour");
  const current = METHODS.find((m) => m.id === active) ?? METHODS[0];

  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-20">
      <div className="glass-strong ring-refract p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <p className="eyebrow">Interactive demo</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Pick your brew method.</h2>
            <p className="mt-3 text-sm text-white/70">
              Switch between methods to preview the brew time and tasting note for today&apos;s Ethiopia Guji lot.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Brew methods">
            {METHODS.map((method) => (
              <button
                key={method.id}
                type="button"
                role="tab"
                aria-selected={active === method.id}
                onClick={() => setActive(method.id)}
                className={cn(
                  "min-h-[44px] rounded-full px-5 text-sm font-medium transition",
                  active === method.id
                    ? "bg-gradient-to-r from-cyanGlow to-violetGlow text-ink"
                    : "border border-white/20 bg-white/[0.06] text-white/80 hover:bg-white/10"
                )}
              >
                {method.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="glass-soft p-5">
            <p className="text-xs uppercase tracking-[0.25em] text-white/60">Brew time</p>
            <p className="mt-2 text-3xl font-semibold text-cyanGlow">{current.time}</p>
          </div>
          <div className="glass-soft p-5">
            <p className="text-xs uppercase tracking-[0.25em] text-white/60">Tasting note</p>
            <p className="mt-2 text-lg font-medium">{current.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
