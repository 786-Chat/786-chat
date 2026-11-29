import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-coffee-light via-accent-light to-coffee-light py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-coffee-dark mb-4">
              Contact Us
            </h1>
            <p className="text-lg text-coffee-dark/70 max-w-2xl mx-auto">
              Have a question or want to work with us? We&apos;d love to hear from you.
            </p>
          </div>
        </section>
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-display font-semibold text-coffee-dark mb-6">
                  Send a Message
                </h2>
                <ContactForm />
              </div>
              <div>
                <h2 className="text-2xl font-display font-semibold text-coffee-dark mb-6">
                  Visit or Reach Out
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-coffee-dark" />
                    </div>
                    <div>
                      <h3 className="font-medium text-coffee-dark">Address</h3>
                      <p className="text-coffee-dark/70">786 Journey Lane, Portland, OR 97205</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-coffee-dark" />
                    </div>
                    <div>
                      <h3 className="font-medium text-coffee-dark">Email</h3>
                      <p className="text-coffee-dark/70">hello@786journeycoffee.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-coffee-dark" />
                    </div>
                    <div>
                      <h3 className="font-medium text-coffee-dark">Phone</h3>
                      <p className="text-coffee-dark/70">+1 (555) 786-2326</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}