import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Scholarships & Education | Royal York Property Management Foundation',
  description: 'The Royal York Property Management Foundation provides scholarships and educational funding for students pursuing careers in real estate, property management, business, and trades. Apply for scholarships today.',
  keywords: 'Royal York Property Management scholarships, real estate scholarships, property management education, career scholarships, Royal York Property Management Foundation scholarships, housing industry education',
  alternates: {
    canonical: '/scholarships-and-education',
  },
  openGraph: {
    title: 'Scholarships & Education | Royal York Property Management Foundation',
    description: 'Scholarships and educational funding for students pursuing careers in real estate and property management.',
    url: 'https://rypmfoundation.ca/scholarships-and-education',
  },
};

export default function ScholarshipsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.overline}>Scholarships & Education</span>
            <h1>Investing in the Next Generation of Housing Professionals</h1>
            <p className={styles.heroSubtitle}>
              The Royal York Property Management Foundation provides scholarships and educational support for students pursuing careers in real estate, property management, business, and trades.
            </p>
          </div>
        </section>

        <section className={styles.overview}>
          <div className={styles.container}>
            <div className={styles.overviewContent}>
              <h2>Removing Barriers to Education</h2>
              <p>
                The Foundation believes that financial circumstances should not limit access to education and career development. Through scholarship programs, the Foundation supports individuals who demonstrate potential and commitment to building careers in housing and real estate.
              </p>
              <p>
                Scholarships fund tuition, professional certifications, skills training, and educational materials. Recipients benefit from <Link href="/royal-york-property-management">Royal York Property Management</Link>&apos;s industry expertise and connections through mentorship and career guidance.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.programs}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Scholarship Programs</span>
              <h2>Areas of Support</h2>
            </div>
            <div className={styles.programsGrid}>
              <div className={styles.programCard}>
                <h3>Real Estate & Property Management</h3>
                <p>Scholarships for students pursuing degrees or certifications in real estate, property management, and housing administration.</p>
              </div>
              <div className={styles.programCard}>
                <h3>Business & Administration</h3>
                <p>Support for business administration, finance, and management programs that prepare students for leadership roles in the housing industry.</p>
              </div>
              <div className={styles.programCard}>
                <h3>Trades & Technical Skills</h3>
                <p>Funding for trade certifications including HVAC, plumbing, electrical, and construction—essential skills for property maintenance.</p>
              </div>
              <div className={styles.programCard}>
                <h3>Professional Certifications</h3>
                <p>Support for industry certifications that advance career development in property management and real estate.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.eligibility}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2>Who Can Apply</h2>
            </div>
            <div className={styles.eligibilityGrid}>
              <div className={styles.eligibilityCard}>
                <h3>Students</h3>
                <p>High school seniors and post-secondary students pursuing education in relevant fields.</p>
              </div>
              <div className={styles.eligibilityCard}>
                <h3>Career Changers</h3>
                <p>Individuals transitioning to careers in real estate, property management, or related fields.</p>
              </div>
              <div className={styles.eligibilityCard}>
                <h3>Underserved Communities</h3>
                <p>Priority consideration for applicants from underrepresented backgrounds facing financial barriers.</p>
              </div>
              <div className={styles.eligibilityCard}>
                <h3>Current Professionals</h3>
                <p>Industry professionals seeking additional certifications or advanced education.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.connection}>
          <div className={styles.container}>
            <div className={styles.connectionContent}>
              <span className={styles.overline}>Industry Connection</span>
              <h2>Powered by Royal York Property Management Expertise</h2>
              <p>
                Scholarship recipients benefit from the Foundation&apos;s connection to <Link href="/royal-york-property-management">Royal York Property Management</Link>—Ontario&apos;s largest residential property management company. This includes access to mentorship, industry insights, and potential career pathways.
              </p>
              <div className={styles.connectionStats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>25,000+</span>
                  <span className={styles.statLabel}>Properties Managed</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>40+</span>
                  <span className={styles.statLabel}>Locations</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>15+</span>
                  <span className={styles.statLabel}>Years Experience</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>Apply for a Scholarship</h2>
            <p>
              Ready to take the next step in your education and career? Contact the Foundation to learn more about scholarship opportunities and application requirements.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/contact" className="btn btn-primary">
                Contact the Foundation
              </Link>
              <Link href="/careers-training-and-mentorship" className="btn btn-secondary-white">
                Explore Career Programs
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
