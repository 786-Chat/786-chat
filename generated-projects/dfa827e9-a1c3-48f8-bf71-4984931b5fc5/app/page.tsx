// synthetic-journey-edit:1e20ca0b-f8b4-482c-8700-49db9e4050bf
import Link from "next/link";
import { ArrowUpRight, Coffee, Compass, Flame, Leaf, Sparkles, Users } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";

const featured = [
  {
    title: "Yirgacheffe Lot 786",
    tag: "Single origin",
    note: "Jasmine, bergamot, stone fruit.",
    className: "bg-ember text-ink",
  },
  {
    title: "Midnight Espresso",
    tag: "Blend",
    note: "Dark cocoa, toasted almond, brown sugar.",
    className: "bg-cobalt text-cream",
  },
  {
    title: "Roadside Decaf",
    tag: "Swiss water",
    note: "Caramel, red apple, clean finish.",
    className: "bg-lime text-ink",
  },
];

const capabilities = [
  { icon: Coffee, label: "Small-batch roasting" },
  { icon: Compass, label: "Origin sourcing" },
  { icon: Flame, label: "Brew guidance" },
  { icon: Leaf, label: "Compostable packaging" },
  { icon: Users, label: "Café takeovers" },
  { icon: Sparkles, label: "Wholesale programs" },
];

const process = [
  { step: "01", title: "Source", copy: "We visit farms and co-ops, cup every lot, and pay above market." },
  { step: "02", title: "Roast", copy: "Tiny 6kg batches, profiled by hand and logged every single time." },
  { step: "03", title: "Brew", copy: "We teach the recipe so your cup tastes like our cupping table." },
  { step: "04", title: "Share", copy: "Beans, workshops and pop-ups that travel well beyond the roastery." },
];

const clients = ["Field Notes Café", "The Long Way Bakery", "Studio 786", "Northbound Hostel", "Paper & Pour"];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Manifesto */}
      <section className="border-y-[3px] border-ink bg-ink px-4 py-16 text-cream sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-lime">Manifesto</p>
            <p className="display mt-6 max-w-4xl text-[9vw] leading-[0.9] sm:text-[6vw] lg:text-[4.2rem]">
              Coffee is a journey, not a transaction. We roast for the people who notice the
              difference.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Featured work */}
      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[12vw] leading-[0.85] sm:text-[7vw] lg:text-[4.5rem]">
              Featured roasts
            </h2>
            <Link
              href="/services"
              className="magnetic inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-ink bg-cream px-5 text-sm font-bold"
            >
              All services
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <article
                  className={`tilt flex h-full flex-col justify-between rounded-[2rem] border-[3px] border-ink p-6 ${item.className} ${
                    index === 1 ? "md:translate-y-8" : ""
                  }`}
                >
                  <div>
                    <span className="inline-block rounded-full border-2 border-current px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em]">
                      {item.tag}
                    </span>
                    <h3 className="display mt-6 text-3xl leading-none">{item.title}</h3>
                    <p className="mt-3 text-sm opacity-80">{item.note}</p>
                  </div>
                  <span className="mt-8 inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-current">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-y-[3px] border-ink bg-cream px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="display text-[12vw] leading-[0.85] sm:text-[7vw] lg:text-[4.5rem]">
              Capabilities
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap, index) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.label} delay={index * 60}>
                  <div className="flex items-center gap-4 rounded-2xl border-2 border-ink bg-cream p-5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-ink bg-lime">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="text-base font-semibold">{cap.label}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="display text-[12vw] leading-[0.85] sm:text-[7vw] lg:text-[4.5rem]">
              The process
            </h2>
          </Reveal>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item, index) => (
              <Reveal key={item.step} delay={index * 80}>
                <li className="flex h-full flex-col rounded-[2rem] border-[3px] border-ink bg-cream p-6">
                  <span className="display text-5xl leading-none text-ember">{item.step}</span>
                  <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-ink/70">{item.copy}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Selected clients */}
      <section className="border-y-[3px] border-ink bg-cobalt px-4 py-16 text-cream sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-lime">
              Selected clients
            </p>
            <h2 className="display mt-4 text-[11vw] leading-[0.85] sm:text-[6vw] lg:text-[4rem]">
              Poured with
            </h2>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            {clients.map((client, index) => (
              <Reveal key={client} delay={index * 60}>
                <span className="inline-flex min-h-[44px] items-center rounded-full border-2 border-cream/70 px-5 text-sm font-semibold">
                  {client}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="chromatic-frame rounded-[2.5rem] bg-cream p-8 sm:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-ember">
                Start a conversation
              </p>
              <h2 className="display mt-4 text-[11vw] leading-[0.85] sm:text-[6vw] lg:text-[4rem]">
                Let&apos;s brew together
              </h2>
              <p className="mt-4 max-w-lg text-base text-ink/75">
                Tell us about your café, your team or your next event. We&apos;ll reply with a
                plan and a tasting box.
              </p>
              <Link
                href="/contact"
                className="magnetic mt-8 inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-ink bg-ink px-8 text-base font-bold text-cream"
              >
                Contact us
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
