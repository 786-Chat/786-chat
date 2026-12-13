'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 pb-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-brand-orange/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-brand-teal/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm font-medium uppercase tracking-widest text-brand-orange"
        >
          From bean to cup
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl font-black leading-[1.1] tracking-tight text-brand-charcoal sm:text-7xl md:text-8xl"
        >
          A journey
          <br />
          <span className="text-brand-orange">through coffee</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-6 max-w-xl text-lg text-brand-charcoal/70"
        >
          We source, roast, and brew with intention. Every cup tells a story of
          farmers, roasters, and the hands that bring it to you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-charcoal px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-brand-orange hover:shadow-lg"
          >
            Explore our services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-charcoal px-8 py-4 text-sm font-semibold text-brand-charcoal transition-all hover:bg-brand-charcoal hover:text-white"
          >
            Get in touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}