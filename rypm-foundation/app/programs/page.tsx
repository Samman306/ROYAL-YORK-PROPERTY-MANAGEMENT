import { Metadata } from 'next';
import Programs from '@/components/Programs';
import CTA from '@/components/CTA';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Foundation Programs | Royal York Property Management Foundation | Grants & Scholarships',
  description: 'Explore the Royal York Property Management Foundation programs: Young Founders Grant ($10K-$25K for entrepreneurs 16-25), Future Leaders Scholarship, Community Impact Fund, and Mentorship Network.',
  keywords: 'Royal York Property Management Foundation programs, young founders grant, entrepreneur grants Canada, youth scholarships, community grants, mentorship program, startup funding Toronto',
  openGraph: {
    title: 'Foundation Programs | Royal York Property Management Foundation',
    description: 'Grants up to $25,000 for young entrepreneurs, university scholarships, community funding, and mentorship opportunities.',
    type: 'website',
  },
  alternates: {
    canonical: '/programs',
  },
};

export default function ProgramsPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.overline}>Our Programs</span>
          <h1>Pathways to Success</h1>
          <p>
            The Royal York Property Management Foundation offers multiple programs designed to support
            entrepreneurs, students, and communities at every stage of their journey.
          </p>
        </div>
      </section>

      <Programs />
      <CTA />
    </main>
  );
}
