import Link from 'next/link';
import { Coffee, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-coffee-dark text-coffee-light mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-display text-xl font-bold mb-4">
              <Coffee className="w-6 h-6 text-accent" />
              786 Journey Coffee
            </div>
            <p className="text-sm text-coffee-light/80">
              A warm cup for every journey. Ethically sourced, roasted with care.
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-accent" /> hello@786journeycoffee.com</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-accent" /> +1 (555) 786-2326</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-accent" /> 786 Journey Lane, Portland, OR</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-coffee-light/20 mt-8 pt-8 text-center text-sm text-coffee-light/60">
          &copy; {new Date().getFullYear()} 786 Journey Coffee. All rights reserved.
        </div>
      </div>
    </footer>
  );
}