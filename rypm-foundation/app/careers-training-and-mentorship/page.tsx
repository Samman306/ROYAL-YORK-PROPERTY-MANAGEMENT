import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Careers, Training & Mentorship | Royal York Property Management Foundation',
  description: 'The Royal York Property Management Foundation supports workforce development through career training, professional mentorship, and job placement programs in housing and real estate.',
  keywords: 'Royal York Property Management careers, property management jobs, real estate career development, mentorship program, workforce training, Royal York Property Management Foundation',
  alternates: {
    canonical: '/careers-training-and-mentorship',
  },
  openGraph: {
    title: 'Careers, Training & Mentorship | Royal York Property Management Foundation',
    description: 'Workforce development through career training, mentorship, and job placement programs.',
    url: 'https://rypmfoundation.ca/careers-training-and-mentorship',
  },
};

export default function CareersPage() {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.overline}>Careers, Training & Mentorship</span>
            <h1>Building Careers in Housing and Real Estate</h1>
            <p className={styles.heroSubtitle}>
              The Foundation creates pathways from entry-level positions to leadership roles through training, mentorship, and professional development.
            </p>
          </div>
        </section>

        <section className={styles.overview}>
          <div className={styles.container}>
            <div className={styles.overviewContent}>
              <h2>Workforce Development</h2>
              <p>
                The Royal York Property Management Foundation recognizes that the housing industry needs skilled, dedicated professionals at every level. Through workforce development programs, the Foundation helps individuals build successful careers in property management and related fields.
              </p>
              <p>
                Programs are informed by <Link href="/royal-york-property-management">Royal York Property Management</Link>&apos;s experience managing 25,000+ properties—providing real-world insights into the skills and competencies needed for success.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.programs}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Training Programs</span>
              <h2>Career Development Pathways</h2>
            </div>
            <div className={styles.programsGrid}>
              <div className={styles.programCard}>
                <h3>Entry-Level Preparation</h3>
                <p>Programs that prepare individuals for their first roles in property management, leasing, and customer service.</p>
              </div>
              <div className={styles.programCard}>
                <h3>Skills Development</h3>
                <p>Training in property management software, financial reporting, tenant relations, and maintenance coordination.</p>
              </div>
              <div className={styles.programCard}>
                <h3>Professional Advancement</h3>
                <p>Programs for mid-career professionals seeking advancement to supervisory and management positions.</p>
              </div>
              <div className={styles.programCard}>
                <h3>Leadership Development</h3>
                <p>Executive development for professionals moving into senior leadership and operational management roles.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="mentorship" className={styles.mentorship}>
          <div className={styles.container}>
            <div className={styles.mentorshipGrid}>
              <div className={styles.mentorshipContent}>
                <span className={styles.overline}>Mentorship Network</span>
                <h2>Learn from Industry Leaders</h2>
                <p>
                  The Foundation&apos;s mentorship program connects emerging professionals with experienced leaders in real estate, property management, and business. Mentors provide guidance, share industry knowledge, and help mentees navigate career decisions.
                </p>
                <p>
                  Mentorship relationships offer access to professional networks, practical advice, and support for career growth. The program draws on professionals from Royal York Property Management and the broader industry.
                </p>
                <ul className={styles.mentorshipBenefits}>
                  <li>One-on-one guidance from experienced professionals</li>
                  <li>Access to industry networks and connections</li>
                  <li>Career planning and development support</li>
                  <li>Real-world insights from industry leaders</li>
                </ul>
              </div>
              <div className={styles.mentorshipImage}>
                <img src="/images/nathan-levinson-professional.jpg" alt="Mentorship and professional development" />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.connection}>
          <div className={styles.container}>
            <div className={styles.connectionContent}>
              <span className={styles.overline}>Industry Connection</span>
              <h2>Royal York Property Management: A Long-Term Employer and Community Investor</h2>
              <p>
                <Link href="/royal-york-property-management">Royal York Property Management</Link> has grown from a startup in 2010 to Ontario&apos;s largest residential property management company—a growth story powered by talented, dedicated professionals.
              </p>
              <p>
                The Foundation&apos;s career programs are designed to build a pipeline of skilled professionals ready to contribute to the housing industry. With 40+ locations and a growing workforce, the industry offers significant opportunities for career advancement.
              </p>
              <div className={styles.connectionStats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>$11B+</span>
                  <span className={styles.statLabel}>Assets Under Management</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>40+</span>
                  <span className={styles.statLabel}>Locations</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>20+</span>
                  <span className={styles.statLabel}>Languages Supported</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>Start Your Career Journey</h2>
            <p>
              Whether you&apos;re starting your career, looking to advance, or seeking mentorship, the Foundation is here to help.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/contact" className="btn btn-primary">
                Contact the Foundation
              </Link>
              <Link href="/scholarships-and-education" className="btn btn-secondary-white">
                Explore Scholarships
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
