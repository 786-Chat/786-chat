import Link from 'next/link';
import { ArrowRight, Coffee } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-coffee-light via-accent-light to-coffee-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-accent/20 text-coffee-dark px-4 py-2 rounded-full text-sm font-medium">
              <Coffee className="w-4 h-4" />
              Brewing since 2018
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-coffee-dark leading-tight text-balance">
              A warm cup for every journey
            </h1>
            <p className="text-lg text-coffee-dark/80 max-w-md">
              Ethically sourced beans, roasted with care. Whether you&apos;re starting your day or taking a break, we&apos;re here to fuel your path.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-coffee-dark text-coffee-light px-6 py-3 rounded-full font-medium hover:bg-coffee transition-colors"
              >
                Explore Our Services <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border-2 border-coffee-dark text-coffee-dark px-6 py-3 rounded-full font-medium hover:bg-coffee-dark hover:text-coffee-light transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 bg-accent/30 rounded-full flex items-center justify-center">
              <Coffee className="w-32 h-32 md:w-40 md:h-40 text-coffee-dark" strokeWidth={1.5} />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/20 rounded-full" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-coffee/10 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}