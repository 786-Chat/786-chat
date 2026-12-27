import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-16 w-full max-w-5xl px-4 pb-10">
      <div className="glass-soft flex flex-col items-center justify-between gap-3 rounded-3xl px-6 py-5 text-sm text-white/70 sm:flex-row">
        <p>© {new Date().getFullYear()} {SITE.name}. Roasted with intention.</p>
        <div className="flex items-center gap-4">
          <Link href="/services" className="hover:text-white">Services</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
