import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";

export default function ContactPage() {
  return (
    <section className="px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-ember">Contact</p>
          <h1 className="display mt-4 text-[15vw] leading-[0.82] sm:text-[10vw] lg:text-[6rem]">
            Say hello
          </h1>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="space-y-6">
              <p className="max-w-md text-base leading-relaxed text-ink/75 sm:text-lg">
                Whether you run a café, plan a workshop or just want better beans at home,
                we&apos;d love to hear from you.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-lime">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold">hello@786journeycoffee.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-ember">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold">+1 (555) 786-0142</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-cobalt text-cream">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold">Roastery &amp; studio, open by appointment</span>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="chromatic-frame-ember rounded-[2.5rem] bg-cream p-6 sm:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
