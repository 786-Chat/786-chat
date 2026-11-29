import Link from 'next/link';
import { Coffee, Truck, Users, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Coffee,
    title: 'Fresh Roasts',
    description: 'Small-batch roasted beans delivered fresh to your door or picked up in-store.',
  },
  {
    icon: Truck,
    title: 'Wholesale Supply',
    description: 'Partner with us for reliable, high-quality coffee for your café or office.',
  },
  {
    icon: Users,
    title: 'Coffee Workshops',
    description: 'Learn brewing techniques and taste the journey from bean to cup.',
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-coffee-dark mb-4">
            What We Offer
          </h2>
          <p className="text-coffee-dark/70 max-w-2xl mx-auto">
            From your morning ritual to your business needs, we&apos;ve got you covered.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-coffee-light/50 rounded-2xl p-8 border border-coffee/10 hover:border-accent/50 transition-colors"
            >
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-coffee-dark" />
              </div>
              <h3 className="text-xl font-display font-semibold text-coffee-dark mb-2">
                {service.title}
              </h3>
              <p className="text-coffee-dark/70 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-coffee-dark font-medium hover:text-accent transition-colors"
          >
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}