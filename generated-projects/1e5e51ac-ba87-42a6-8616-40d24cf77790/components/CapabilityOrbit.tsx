import { Coffee, Leaf, Package, Users } from "lucide-react";

const CAPABILITIES = [
  { icon: Coffee, title: "Guided tastings", copy: "A flight of three origins poured side by side." },
  { icon: Leaf, title: "Single-origin beans", copy: "Traceable lots roasted within 48 hours of shipping." },
  { icon: Package, title: "Wholesale supply", copy: "Weekly deliveries for cafés and offices." },
  { icon: Users, title: "Brew workshops", copy: "Hands-on sessions for home baristas." }
];

export function CapabilityOrbit() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-20">
      <div className="mb-8 max-w-2xl">
        <p className="eyebrow">Capability orbit</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Everything we pour, in one orbit.</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CAPABILITIES.map(({ icon: Icon, title, copy }) => (
          <article key={title} className="glass ring-refract p-6 transition duration-300 hover:-translate-y-1">
            <span className="mb-4 inline-grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-cyanGlow">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-white/70">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
