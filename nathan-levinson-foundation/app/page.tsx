import Hero from '@/components/Hero';
import About from '@/components/About';
import Pillars from '@/components/Pillars';
import Impact from '@/components/Impact';
import Programs from '@/components/Programs';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Pillars />
      <Impact />
      <Programs />
      <CTA />
    </main>
  );
}
