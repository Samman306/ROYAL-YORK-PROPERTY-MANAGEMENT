import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Our Mission & Impact | Royal York Property Management Foundation',
  description: 'The Royal York Property Management Foundation is dedicated to creating pathways for economic mobility through scholarships, career development, mentorship, and community initiatives in housing and real estate.',
  keywords: 'Royal York Property Management Foundation mission, community impact, scholarships, career development, Nathan Levinson foundation, housing industry philanthropy',
  alternates: {
    canonical: '/mission-and-impact',
  },
  openGraph: {
    title: 'Our Mission & Impact | Royal York Property Management Foundation',
    description: 'Creating pathways for economic mobility through scholarships, career development, and community initiatives.',
    url: 'https://royalyorkfoundation.org/mission-and-impact',
  },
};

export default function MissionAndImpactPage() {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.overline}>Our Mission & Impact</span>
            <h1>Creating Pathways for Economic Mobility</h1>
            <p className={styles.heroSubtitle}>
              The Royal York Property Management Foundation invests in careers, education, and communities—building opportunities for the next generation of housing and real estate professionals.
            </p>
          </div>
        </section>

        <section className={styles.mission}>
          <div className={styles.container}>
            <div className={styles.missionContent}>
              <h2>Our Mission</h2>
              <p className={styles.missionStatement}>
                The Royal York Property Management Foundation exists to create meaningful opportunities in housing, real estate, and related industries through scholarships, workforce development, mentorship, and community investment.
              </p>
              <p>
                Supported by <Link href="/royal-york-property-management">Royal York Property Management</Link>—Ontario&apos;s largest residential property management company—the Foundation channels resources toward programs that create lasting economic mobility. The Foundation operates as a public-benefit, non-commercial organization focused on long-term community impact.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.pillars}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Strategic Focus Areas</span>
              <h2>Four Pillars of Impact</h2>
            </div>
            <div className={styles.pillarsGrid}>
              <div className={styles.pillarCard}>
                <h3>Scholarships & Education</h3>
                <p>
                  Removing financial barriers to education for students pursuing careers in real estate, property management, business, and trades. The Foundation funds tuition, certification programs, and professional development.
                </p>
                <Link href="/scholarships-and-education">Learn More</Link>
              </div>
              <div className={styles.pillarCard}>
                <h3>Careers & Workforce Development</h3>
                <p>
                  Building pathways from entry-level positions to leadership roles. Programs include job training, skills development, and career placement support for individuals entering the housing industry.
                </p>
                <Link href="/careers-training-and-mentorship">Learn More</Link>
              </div>
              <div className={styles.pillarCard}>
                <h3>Mentorship Network</h3>
                <p>
                  Connecting emerging professionals with experienced leaders in real estate and business. The mentorship program provides guidance, professional networks, and support for career growth.
                </p>
                <Link href="/careers-training-and-mentorship#mentorship">Learn More</Link>
              </div>
              <div className={styles.pillarCard}>
                <h3>Community Investment</h3>
                <p>
                  Supporting local and international initiatives that promote housing stability, neighborhood development, and economic opportunity. The Foundation partners with aligned organizations for greater impact.
                </p>
                <Link href="/community-initiatives">Learn More</Link>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.impact}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Foundation Support</span>
              <h2>Backed by Royal York Property Management&apos;s Legacy</h2>
            </div>
            <div className={styles.impactGrid}>
              <div className={styles.impactCard}>
                <span className={styles.impactNumber}>25,000+</span>
                <span className={styles.impactLabel}>Properties Managed by RYPM</span>
              </div>
              <div className={styles.impactCard}>
                <span className={styles.impactNumber}>$11B+</span>
                <span className={styles.impactLabel}>Assets Under Management</span>
              </div>
              <div className={styles.impactCard}>
                <span className={styles.impactNumber}>40+</span>
                <span className={styles.impactLabel}>Locations</span>
              </div>
              <div className={styles.impactCard}>
                <span className={styles.impactNumber}>15+</span>
                <span className={styles.impactLabel}>Years of Industry Experience</span>
              </div>
            </div>
            <p className={styles.impactDescription}>
              The Foundation benefits from Royal York Property Management&apos;s industry expertise, professional networks, and operational scale—resources that strengthen every program and initiative.
            </p>
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>Get Involved</h2>
            <p>
              Join us in creating pathways for economic mobility. Whether you&apos;re interested in scholarships, career programs, or community partnerships, the Foundation welcomes your involvement.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/scholarships-and-education" className="btn btn-primary">
                Explore Scholarships
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
