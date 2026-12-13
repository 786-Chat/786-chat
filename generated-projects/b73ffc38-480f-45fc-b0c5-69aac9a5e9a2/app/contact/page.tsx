import Header from '@/components/Header';
import ContactForm from '@/components/ContactForm';

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="px-4 pt-32 pb-24">
        <div className="mx-auto max-w-2xl">
          <div className="mb-12 text-center">
            <h1 className="font-display text-4xl font-black tracking-tight text-brand-charcoal sm:text-5xl">
              Get in touch
            </h1>
            <p className="mt-4 text-brand-charcoal/60">
              We’d love to hear from you. Fill out the form and we’ll respond within 24 hours.
            </p>
          </div>
          <ContactForm />
        </div>
      </main>
    </>
  );
}