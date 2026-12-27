"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-5xl px-4">
      <nav
        aria-label="Primary"
        className="glass-strong ring-refract flex flex-wrap items-center justify-between gap-3 rounded-full px-4 py-2 sm:px-6"
      >
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-wide">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-cyanGlow to-violetGlow text-ink">
            <Coffee className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">{SITE.name}</span>
          <span className="sm:hidden">786</span>
        </Link>

        <ul className="flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-medium transition",
                    active
                      ? "bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
