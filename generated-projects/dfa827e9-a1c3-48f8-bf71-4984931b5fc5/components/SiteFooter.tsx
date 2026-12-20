import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-16 border-t-[3px] border-ink bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime">
          Let&apos;s brew something
        </p>
        <Link
          href="/contact"
          className="display mt-4 block text-[13vw] leading-[0.82] text-cream transition-colors hover:text-ember sm:text-[9vw] lg:text-[7rem]"
        >
          Talk to us
        </Link>
        <div className="mt-10 flex flex-col gap-4 border-t border-cream/20 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-cream/70">
            © {new Date().getFullYear()} 786 Journey Coffee. Roasted in small batches.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-4">
            <Link href="/" className="hover:text-lime">
              Home
            </Link>
            <Link href="/services" className="hover:text-lime">
              Services
            </Link>
            <Link href="/contact" className="hover:text-lime">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
