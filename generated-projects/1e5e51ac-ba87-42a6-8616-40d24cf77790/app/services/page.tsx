import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Coffee, Leaf, Package, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Services · 786 Journey Coffee",
  description: "Guided tastings, single-origin beans, wholesale supply and brew workshops."
};

const SERVICES = [
  {
    icon: Coffee,
    title: "Guided tastings",
    copy: "A seated flight of three single-origin pours with tasting notes and a roaster walkthrough.",
    detail: "45 minutes · up to 8 guests"
  },
  {
    icon: Leaf,
    title: "Single-origin beans",
    copy: "Traceable lots roasted in small batches and sealed within 48 hours for peak freshness.",
    detail: "250g and 1kg bags"
  },
  {
    icon: Package,
    title: "Wholesale supply",
    copy: "Weekly scheduled deliveries and volume pricing for cafés, offices and restaurants.",
    detail: "Custom schedules"
  },
  {
    icon: Users,
    title: "Brew workshops",
    copy: "Hands-on sessions covering pour-over, French press and cold brew fundamentals.",
    detail: "90 minutes · small groups"
  }
];

export default function ServicesPage() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-10 sm:pt-16">
      <div className="max-w-2xl">
        <p className="eyebrow">Services</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Ways to journey with us.</h1>
        <p className="mt-4 text-base text-white/70">
          From a first tasting flight to a weekly wholesale schedule, every service is built around fresh, traceable coffee.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {SERVICES.map(({ icon: Icon, title, copy, detail }) => (
          <article key={title} className="glass ring-refract p-6 transition duration-300 hover:-translate-y-1">
            <span className="mb-4 inline-grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-cyanGlow">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-white/70">{copy}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-violetGlow">{detail}</p>
          </article>
        ))}
      </div>

      <div className="glass-strong ring-refract mt-10 flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h2 className="text-xl font-semibold">Not sure which service fits?</h2>
          <p className="mt-1 text-sm text-white/70">Tell us what you&apos;re planning and we&apos;ll recommend the right pour.</p>
        </div>
        <Link href="/contact" className="pill-btn shrink-0">
          Contact us
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
