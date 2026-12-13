// synthetic-journey-edit:748426af-167c-45e3-888f-f364ee8c333a
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <section id="contact" className="px-4 py-24">
          <div className="mx-auto max-w-2xl">
            <div className="mb-12 text-center">
              <h2 className="font-display text-4xl font-black tracking-tight text-brand-charcoal sm:text-5xl">
                Let’s talk coffee
              </h2>
              <p className="mt-4 text-brand-charcoal/60">
                Whether you’re a café owner or a coffee enthusiast, we’d love to hear from you.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="border-t border-brand-charcoal/10 px-4 py-8 text-center text-sm text-brand-charcoal/40">
        © {new Date().getFullYear()} 786 Journey Coffee. All rights reserved.
      </footer>
    </>
  );
}