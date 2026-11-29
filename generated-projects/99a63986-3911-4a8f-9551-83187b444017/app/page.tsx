// synthetic-journey-edit:377dc855-c737-4ac9-8d33-81405fa8f39c
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ServicesPreview from '@/components/ServicesPreview';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <ServicesPreview />
      </main>
      <Footer />
    </>
  );
}