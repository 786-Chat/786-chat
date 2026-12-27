import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact · 786 Journey Coffee",
  description: "Reach 786 Journey Coffee about tastings, wholesale supply or brew workshops."
};

export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-10 sm:pt-16">
      <div className="max-w-2xl">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Let&apos;s talk coffee.</h1>
        <p className="mt-4 text-base text-white/70">
          Send a note about tastings, wholesale orders or workshops and we&apos;ll reply within one business day.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <div className="glass-soft flex items-start gap-3 p-5">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-cyanGlow" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold">Email</p>
              <a href={`mailto:${SITE.contactEmail}`} className="text-sm text-white/70 hover:text-white">
                {SITE.contactEmail}
              </a>
            </div>
          </div>
          <div className="glass-soft flex items-start gap-3 p-5">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-violetGlow" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold">Phone</p>
              <a href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`} className="text-sm text-white/70 hover:text-white">
                {SITE.phone}
              </a>
            </div>
          </div>
          <div className="glass-soft flex items-start gap-3 p-5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyanGlow" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold">Roastery</p>
              <p className="text-sm text-white/70">{SITE.location}</p>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
