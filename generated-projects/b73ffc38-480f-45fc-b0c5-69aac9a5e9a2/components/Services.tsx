'use client';

import { motion } from 'framer-motion';
import { Coffee, Leaf, Truck, Users } from 'lucide-react';

const services = [
  {
    icon: Coffee,
    title: 'Specialty Roasting',
    description: 'Small-batch roasting that highlights the unique character of each origin.',
    color: 'bg-brand-orange/10 text-brand-orange',
  },
  {
    icon: Leaf,
    title: 'Ethical Sourcing',
    description: 'Direct trade relationships with farmers who prioritize quality and sustainability.',
    color: 'bg-brand-teal/10 text-brand-teal',
  },
  {
    icon: Truck,
    title: 'Wholesale Delivery',
    description: 'Freshly roasted beans delivered to your café, office, or restaurant on schedule.',
    color: 'bg-brand-orange/10 text-brand-orange',
  },
  {
    icon: Users,
    title: 'Barista Training',
    description: 'Hands-on workshops to elevate your team’s brewing and latte art skills.',
    color: 'bg-brand-teal/10 text-brand-teal',
  },
];

export default function Services() {
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-4xl font-black tracking-tight text-brand-charcoal sm:text-5xl">
            What we do
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-charcoal/60">
            From sourcing to serving, we handle every step of the coffee journey.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-3xl border border-brand-charcoal/10 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className={`mb-4 inline-flex rounded-2xl p-3 ${service.color}`}>
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-display text-xl font-bold text-brand-charcoal">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-brand-charcoal/60">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}