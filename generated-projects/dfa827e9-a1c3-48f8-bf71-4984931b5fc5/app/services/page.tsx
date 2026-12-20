import Link from "next/link";
import { ArrowUpRight, Coffee, Flame, Leaf, Users } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const services = [
  {
    icon: Coffee,
    title: "Wholesale beans",
    copy: "Freshly roasted single origins and blends delivered on a schedule that fits your bar.",
    accent: "bg-ember text-ink",
  },
  {
    icon: Flame,
    title: "Brew workshops",
    copy: "Hands-on sessions covering espresso, pour-over and cold brew for teams and cafés.",
    accent: "bg-cobalt text-cream",
  },
  {
    icon: Users,
    title: "Café takeovers",
    copy: "We bring the roastery to your space for a day of coffee, tastings and conversation.",
    accent: "bg-lime text-ink",
  },
  {
    icon: Leaf,
    title: "Compostable packaging",
    copy: "Every bag and cup we ship is designed to break down, not linger.",
    accent: "bg-cream text-ink",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="px-4 pb-10 pt-12 sm:px-6 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-ember">Services</p>
            <h1 className="display mt-4 text-[15vw] leading-[0.82] sm:text-[10vw] lg:text-[6rem]">
              What we do
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
              From wholesale beans to hands-on workshops, 786 Journey Coffee helps cafés,
              studios and teams serve coffee they are proud of.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 80}>
                <article
                  className={`tilt flex h-full flex-col rounded-[2rem] border-[3px] border-ink p-7 ${service.accent}`}
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-current">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="display mt-6 text-3xl leading-none">{service.title}</h2>
                  <p className="mt-3 text-sm opacity-80">{service.copy}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-t-[3px] border-ink bg-ink px-4 py-16 text-cream sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="display text-[11vw] leading-[0.85] sm:text-[6vw] lg:text-[4rem]">
              Ready to start?
            </h2>
            <p className="mt-4 max-w-lg text-base text-cream/75">
              Tell us which service fits your plans and we&apos;ll send a tailored quote.
            </p>
            <Link
              href="/contact"
              className="magnetic mt-8 inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-cream bg-lime px-8 text-base font-bold text-ink"
            >
              Get in touch
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
