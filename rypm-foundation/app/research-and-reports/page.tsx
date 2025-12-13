import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Research, Reports & Transparency | Royal York Property Management Foundation',
  description: 'The Royal York Property Management Foundation maintains transparency through regular reporting on programs, impact, and resource allocation. Access Foundation reports and research.',
  keywords: 'Royal York Property Management Foundation reports, transparency, annual reports, impact reports, Foundation research',
  alternates: {
    canonical: '/research-and-reports',
  },
  openGraph: {
    title: 'Research, Reports & Transparency | Royal York Property Management Foundation',
    description: 'Foundation transparency through regular reporting on programs and impact.',
    url: 'https://rypmfoundation.ca/research-and-reports',
  },
};

export default function ResearchAndReportsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.overline}>Research, Reports & Transparency</span>
            <h1>Transparency & Accountability</h1>
            <p className={styles.heroSubtitle}>
              The Royal York Property Management Foundation is committed to transparency in its operations, reporting, and impact measurement.
            </p>
          </div>
        </section>

        <section className={styles.commitment}>
          <div className={styles.container}>
            <div className={styles.commitmentContent}>
              <h2>Our Commitment to Transparency</h2>
              <p>
                The Foundation believes that transparency is essential to maintaining trust with the communities it serves, program participants, and partners. Regular reporting ensures stakeholders understand how resources are allocated and impact is achieved.
              </p>
              <p>
                As the Foundation grows, it will expand its reporting to include detailed program outcomes, financial information, and impact metrics.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.areas}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Reporting Areas</span>
              <h2>What We Report On</h2>
            </div>
            <div className={styles.areasGrid}>
              <div className={styles.areaCard}>
                <h3>Program Outcomes</h3>
                <p>Tracking and reporting on scholarship awards, career program participation, mentorship relationships, and community initiative results.</p>
              </div>
              <div className={styles.areaCard}>
                <h3>Resource Allocation</h3>
                <p>Transparent reporting on how Foundation resources are directed toward scholarships, programs, operations, and community investment.</p>
              </div>
              <div className={styles.areaCard}>
                <h3>Impact Measurement</h3>
                <p>Assessing and communicating the long-term impact of Foundation programs on participants and communities.</p>
              </div>
              <div className={styles.areaCard}>
                <h3>Partnership Updates</h3>
                <p>Information on community partnerships, collaborative initiatives, and the combined impact of Foundation-supported programs.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.context}>
          <div className={styles.container}>
            <div className={styles.contextContent}>
              <span className={styles.overline}>Context</span>
              <h2>Supported by Royal York Property Management&apos;s Track Record</h2>
              <p>
                The Foundation benefits from its connection to <Link href="/royal-york-property-management">Royal York Property Management</Link>, a company with a 15+ year track record of operational excellence and growth. This foundation of experience informs the Foundation&apos;s approach to accountability and impact.
              </p>
              <div className={styles.contextStats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>15+</span>
                  <span className={styles.statLabel}>Years in Business</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>$11B+</span>
                  <span className={styles.statLabel}>Assets Under Management</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>25,000+</span>
                  <span className={styles.statLabel}>Properties Managed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>Questions About the Foundation?</h2>
            <p>
              Contact us for more information about Foundation programs, governance, or reporting.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/contact" className="btn btn-primary">
                Contact Us
              </Link>
              <Link href="/faqs" className="btn btn-secondary-white">
                View FAQs
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
