import Link from "next/link";
import { ArrowUpRight, Bean, Flame, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-3 py-1 text-xs font-bold uppercase tracking-[0.2em]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Small-batch roastery
          </p>

          <h1 className="display mt-5 text-[15vw] leading-[0.82] sm:text-[11vw] lg:text-[6.6rem]">
            Slow roast,
            <span className="block text-ember">long road.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/75 sm:text-lg">
            786 Journey Coffee is a roastery and coffee studio for people who take the
            long way. We source single-origin beans, roast them in tiny batches, and
            teach you how to brew them properly.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/services"
              className="magnetic inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-ink bg-ink px-6 text-sm font-bold text-cream"
            >
              Explore services
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="magnetic inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-ink bg-lime px-6 text-sm font-bold text-ink"
            >
              Book a tasting
            </Link>
          </div>
        </div>

        {/* Kinetic artwork composed of layered planes */}
        <div className="relative mx-auto h-[320px] w-full max-w-sm sm:h-[420px] lg:h-[480px]">
          <div className="absolute inset-0 rounded-[2.5rem] border-[3px] border-ink bg-cobalt" />
          <div className="animate-drift absolute right-4 top-6 h-40 w-40 rounded-full border-[3px] border-ink bg-ember sm:h-52 sm:w-52" />
          <div className="absolute bottom-6 left-4 h-44 w-44 rotate-6 rounded-3xl border-[3px] border-ink bg-lime sm:h-56 sm:w-56" />
          <div className="tilt absolute left-1/2 top-1/2 grid h-40 w-40 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-ink bg-cream sm:h-52 sm:w-52">
            <div className="text-center">
              <Bean className="mx-auto h-8 w-8" aria-hidden="true" />
              <p className="display mt-2 text-2xl leading-none">786</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em]">Journey</p>
            </div>
          </div>
          <div className="absolute bottom-2 right-2 flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-3 py-1.5 text-xs font-bold">
            <Flame className="h-3.5 w-3.5 text-ember" aria-hidden="true" />
            Roasted weekly
          </div>
        </div>
      </div>
    </section>
  );
}
