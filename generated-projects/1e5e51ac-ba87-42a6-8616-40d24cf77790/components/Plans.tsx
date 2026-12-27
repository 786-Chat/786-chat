import Link from "next/link";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Taster",
    price: "$18",
    cadence: "per visit",
    features: ["Three-origin flight", "Guided tasting notes", "One take-home sample"]
  },
  {
    name: "Journey Club",
    price: "$42",
    cadence: "per month",
    features: ["Two 250g bags monthly", "Free local delivery", "Member brew workshop"]
  },
  {
    name: "Wholesale",
    price: "Custom",
    cadence: "weekly supply",
    features: ["Volume pricing", "Scheduled deliveries", "Barista training session"]
  }
];

export function Plans() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-20">
      <div className="mb-8 max-w-2xl">
        <p className="eyebrow">Plans</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Choose your pace.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((plan) => (
          <article key={plan.name} className="glass ring-refract flex flex-col p-6">
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <p className="mt-3 text-3xl font-semibold text-cyanGlow">{plan.price}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">{plan.cadence}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm text-white/75">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-violetGlow" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="pill-btn-ghost mt-6 w-full">
              Inquire
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
