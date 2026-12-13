'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Coffee, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2">
      <div className="flex items-center justify-between rounded-full border border-brand-charcoal/10 bg-white/80 px-4 py-2 shadow-lg backdrop-blur-md sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-brand-charcoal">
          <Coffee className="h-5 w-5 text-brand-orange" />
          <span className="font-display text-lg font-bold tracking-tight">786 Journey</span>
        </Link>

        <nav className="hidden items-center gap-1 sm:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                pathname === link.href
                  ? 'bg-brand-charcoal text-white'
                  : 'text-brand-charcoal/70 hover:bg-brand-charcoal/5 hover:text-brand-charcoal'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-full p-2 text-brand-charcoal sm:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mt-2 rounded-2xl border border-brand-charcoal/10 bg-white/95 p-2 shadow-xl backdrop-blur-md sm:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                'block rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                pathname === link.href
                  ? 'bg-brand-charcoal text-white'
                  : 'text-brand-charcoal/70 hover:bg-brand-charcoal/5'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}