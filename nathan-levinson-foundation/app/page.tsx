import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Pillars from '@/components/Pillars';
import Impact from '@/components/Impact';
import Programs from '@/components/Programs';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Pillars />
        <Impact />
        <Programs />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
