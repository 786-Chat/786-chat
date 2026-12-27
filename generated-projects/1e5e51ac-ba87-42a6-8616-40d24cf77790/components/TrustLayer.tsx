import { ShieldCheck, Truck, HeartHandshake } from "lucide-react";

const TRUST = [
  { icon: ShieldCheck, title: "Freshness promise", copy: "Beans ship within 48 hours of roasting, sealed with a one-way valve." },
  { icon: Truck, title: "Local delivery", copy: "Free same-week delivery across the Riverside district." },
  { icon: HeartHandshake, title: "Farmer-first sourcing", copy: "Direct trade relationships with transparent pricing." }
];

export function TrustLayer() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-20">
      <div className="mb-8 max-w-2xl">
        <p className="eyebrow">Trust layer</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Roasted with accountability.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {TRUST.map(({ icon: Icon, title, copy }) => (
          <article key={title} className="glass-soft p-6">
            <Icon className="mb-4 h-6 w-6 text-violetGlow" aria-hidden="true" />
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-white/70">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
