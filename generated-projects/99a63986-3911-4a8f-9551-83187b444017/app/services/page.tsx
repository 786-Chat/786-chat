import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Coffee, Truck, Users, BookOpen, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    icon: Coffee,
    title: 'Fresh Roasts',
    description: 'Small-batch roasted beans delivered fresh to your door or picked up in-store. Choose from light, medium, and dark roasts.',
  },
  {
    icon: Truck,
    title: 'Wholesale Supply',
    description: 'Partner with us for reliable, high-quality coffee for your café, restaurant, or office. Flexible delivery schedules available.',
  },
  {
    icon: Users,
    title: 'Coffee Workshops',
    description: 'Learn brewing techniques and taste the journey from bean to cup. Perfect for team-building or personal enrichment.',
  },
  {
    icon: BookOpen,
    title: 'Subscription Box',
    description: 'Never run out of great coffee. Monthly subscriptions with curated beans and exclusive roasts.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-coffee-light via-accent-light to-coffee-light py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-coffee-dark mb-4">
              Our Services
            </h1>
            <p className="text-lg text-coffee-dark/70 max-w-2xl mx-auto">
              From your morning ritual to your business needs, we&apos;ve got you covered.
            </p>
          </div>
        </section>
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="bg-coffee-light/50 rounded-2xl p-8 border border-coffee/10 hover:border-accent/50 transition-colors"
                >
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-coffee-dark" />
                  </div>
                  <h2 className="text-xl font-display font-semibold text-coffee-dark mb-2">
                    {service.title}
                  </h2>
                  <p className="text-coffee-dark/70 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-coffee-dark text-coffee-light px-8 py-3 rounded-full font-medium hover:bg-coffee transition-colors"
              >
                Get in Touch <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}