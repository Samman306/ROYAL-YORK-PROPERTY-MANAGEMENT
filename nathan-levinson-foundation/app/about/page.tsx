import { Metadata } from 'next';
import About from '@/components/About';
import Pillars from '@/components/Pillars';
import Impact from '@/components/Impact';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About | Nathan Levinson Foundation | Our Mission & Story',
  description: 'Learn about the Nathan Levinson Foundation, founded by Nathan Levinson of Royal York Property Management. Our mission: investing in youth entrepreneurship, education, and community development.',
  keywords: 'about Nathan Levinson Foundation, Nathan Levinson story, Royal York Property Management founder, charitable foundation Toronto, youth entrepreneurship foundation',
  openGraph: {
    title: 'About the Nathan Levinson Foundation',
    description: 'Founded by Nathan Levinson to invest in youth entrepreneurship, education, and community development.',
    type: 'website',
  },
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.overline}>About Us</span>
          <h1>Our Mission & Story</h1>
          <p>
            Building tomorrow&apos;s leaders through strategic investment in
            youth entrepreneurship, education, and community development.
          </p>
        </div>
      </section>

      <About />
      <Pillars />
      <Impact />
    </main>
  );
}
