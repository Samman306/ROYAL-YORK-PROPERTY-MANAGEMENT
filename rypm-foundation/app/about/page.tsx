import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About the Foundation | Royal York Property Management Foundation',
  description: 'Learn about the Royal York Property Management Foundation, a philanthropic organization established by Nathan Levinson to support career development, scholarships, and community initiatives in housing and real estate.',
  keywords: 'Royal York Property Management Foundation, about, Nathan Levinson, philanthropy, community impact, scholarships, career development, housing industry',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About the Foundation | Royal York Property Management Foundation',
    description: 'A philanthropic organization supporting career development, scholarships, and community initiatives.',
    url: 'https://rypmfoundation.ca/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.overline}>About the Foundation</span>
            <h1>Royal York Property Management Foundation</h1>
            <p className={styles.heroSubtitle}>
              A community-focused philanthropic organization creating pathways for careers, education,
              and economic mobility in housing and real estate.
            </p>
          </div>
        </section>

        {/* Introduction Section */}
        <section className={styles.intro}>
          <div className={styles.containerWide}>
            <div className={styles.introGrid}>
              <div className={styles.introContent}>
                <h2>Our Purpose</h2>
                <p>
                  The Royal York Property Management Foundation is a philanthropic organization
                  established to create meaningful opportunities in housing, real estate, and related
                  industries. The Foundation operates as a public-benefit, non-commercial entity focused
                  on long-term community investment.
                </p>
                <p>
                  Supported by <Link href="/royal-york-property-management">Royal York Property Management</Link>—Ontario&apos;s
                  largest residential property management company—the Foundation channels resources toward
                  scholarships, workforce development, mentorship, and community initiatives that create
                  lasting economic mobility.
                </p>
                <p>
                  The Foundation was established by <Link href="/leadership-and-governance">Nathan Levinson</Link>,
                  Founder and CEO of Royal York Property Management, with the mission of giving back to the
                  communities and industries that have enabled the company&apos;s success.
                </p>
              </div>
              <div className={styles.introStats}>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>$11B+</span>
                  <span className={styles.statLabel}>Assets Under Management by RYPM</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>25,000+</span>
                  <span className={styles.statLabel}>Properties Managed</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>40+</span>
                  <span className={styles.statLabel}>Locations Across North America</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>2010</span>
                  <span className={styles.statLabel}>Year RYPM Founded</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className={styles.mission}>
          <div className={styles.containerWide}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Our Mission</span>
              <h2>Creating Pathways for Economic Mobility</h2>
            </div>
            <div className={styles.missionGrid}>
              <div className={styles.missionCard}>
                <h3>Scholarships & Education</h3>
                <p>
                  The Foundation provides financial support for students pursuing education in real estate,
                  property management, business administration, trades, and related fields. Scholarships
                  are designed to remove financial barriers and create access to professional careers.
                </p>
                <Link href="/scholarships-and-education">Explore Scholarships</Link>
              </div>
              <div className={styles.missionCard}>
                <h3>Career Development</h3>
                <p>
                  Through workforce development programs and training initiatives, the Foundation helps
                  individuals enter and advance in the housing industry. Programs range from entry-level
                  preparation to leadership development.
                </p>
                <Link href="/careers-training-and-mentorship">View Career Programs</Link>
              </div>
              <div className={styles.missionCard}>
                <h3>Mentorship Network</h3>
                <p>
                  The Foundation connects emerging professionals with experienced leaders in real estate,
                  property management, and business. Mentorship relationships provide guidance, support,
                  and access to professional networks.
                </p>
                <Link href="/careers-training-and-mentorship#mentorship">Learn About Mentorship</Link>
              </div>
              <div className={styles.missionCard}>
                <h3>Community Investment</h3>
                <p>
                  The Foundation invests in local and international community initiatives that support
                  housing stability, neighborhood development, and economic opportunity. Partnerships
                  with aligned organizations extend the Foundation&apos;s impact.
                </p>
                <Link href="/community-initiatives">Community Programs</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className={styles.founder}>
          <div className={styles.containerWide}>
            <div className={styles.founderGrid}>
              <div className={styles.founderImage}>
                <img
                  src="/images/nathan-levinson-professional.jpg"
                  alt="Nathan Levinson, Founder of Royal York Property Management and the Royal York Property Management Foundation"
                />
              </div>
              <div className={styles.founderContent}>
                <span className={styles.overline}>Founder</span>
                <h2>Nathan Levinson</h2>
                <p>
                  Nathan Levinson founded Royal York Property Management in 2010 with a vision to redefine
                  property management through innovation, transparency, and exceptional service. Under his
                  leadership, the company has grown to become Ontario&apos;s largest residential property
                  management firm.
                </p>
                <p>
                  Today, Royal York Property Management oversees more than 25,000 properties with assets
                  exceeding $11 billion. The company operates across 40+ locations in North America and
                  internationally, serving clients in over 20 languages.
                </p>
                <p>
                  The Royal York Property Management Foundation represents Nathan Levinson&apos;s commitment
                  to creating opportunities for others—particularly those entering the housing and real
                  estate industries. The Foundation embodies the values of hard work, accessibility, and
                  community that have defined Royal York Property Management&apos;s success.
                </p>
                <Link href="/leadership-and-governance" className="btn btn-primary">
                  Meet Our Leadership
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Connection to RYPM */}
        <section className={styles.connection}>
          <div className={styles.containerWide}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Our Support</span>
              <h2>Supported by Royal York Property Management</h2>
              <p>
                The Foundation is supported by Royal York Property Management, Ontario&apos;s largest residential
                property management company. This connection enables the Foundation to leverage industry
                expertise, professional networks, and resources for community benefit.
              </p>
            </div>
            <div className={styles.connectionDetails}>
              <div className={styles.connectionItem}>
                <h3>Industry Expertise</h3>
                <p>
                  Royal York Property Management brings over 15 years of experience in residential property
                  management, providing the Foundation with deep knowledge of workforce needs, career pathways,
                  and industry best practices.
                </p>
              </div>
              <div className={styles.connectionItem}>
                <h3>Professional Network</h3>
                <p>
                  The company&apos;s network of property owners, tenants, contractors, and industry partners
                  extends the Foundation&apos;s reach and creates opportunities for scholarship recipients and
                  program participants.
                </p>
              </div>
              <div className={styles.connectionItem}>
                <h3>Operational Scale</h3>
                <p>
                  Managing 25,000+ properties across 40+ locations provides a platform for workforce development
                  programs, internships, and career entry opportunities that benefit Foundation participants.
                </p>
              </div>
            </div>
            <div className={styles.connectionCta}>
              <Link href="/royal-york-property-management" className="btn btn-primary">
                Learn About Royal York Property Management
              </Link>
              <Link href="/faqs" className="btn btn-secondary">
                FAQs & Public Information
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.cta}>
          <div className={styles.container}>
            <div className={styles.ctaLogo}>
              <div className={styles.ctaLogoIcon}>
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="48" height="48" rx="10" fill="white"/>
                  <path d="M12 14h10v5h-10v-5zm0 7h10v13h-4v-9h-2v9h-4v-13zm14-7h10v20h-4v-16h-2v16h-4v-20z" fill="#044d8c"/>
                </svg>
              </div>
              <span className={styles.ctaLogoText}>
                <span className={styles.ctaLogoName}>Royal York</span>
                <span className={styles.ctaLogoFoundation}>Property Management Foundation</span>
              </span>
            </div>
            <h2>Get Involved with the Foundation</h2>
            <p>
              Whether you&apos;re interested in scholarships, career programs, or community partnerships,
              the Royal York Property Management Foundation welcomes your involvement.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/contact" className="btn btn-primary">
                Contact Us
              </Link>
              <Link href="/scholarships-and-education" className="btn btn-secondary-white">
                Apply for Scholarships
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
