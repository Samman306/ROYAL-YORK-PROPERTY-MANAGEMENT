import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Leadership & Governance | Royal York Property Management Foundation',
  description: 'Learn about the leadership of the Royal York Property Management Foundation, including founder Nathan Levinson and the governance structure guiding the Foundation\'s mission.',
  keywords: 'Nathan Levinson, Royal York Property Management leadership, Foundation governance, Nathan Levinson Royal York, Foundation board, leadership team',
  alternates: {
    canonical: '/leadership-and-governance',
  },
  openGraph: {
    title: 'Leadership & Governance | Royal York Property Management Foundation',
    description: 'The leadership team guiding the Foundation\'s mission of career development, scholarships, and community investment.',
    url: 'https://royalyorkfoundation.org/leadership-and-governance',
  },
};

// Person schema for Nathan Levinson
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Nathan Levinson',
  jobTitle: 'Founder',
  description: 'Nathan Levinson is the Founder of Royal York Property Management and the Royal York Property Management Foundation. He founded Royal York Property Management in 2010 and has grown it into Ontario\'s largest residential property management company.',
  worksFor: [
    {
      '@type': 'Corporation',
      name: 'Royal York Property Management',
      url: 'https://royalyorkpropertymanagement.ca',
    },
    {
      '@type': 'NGO',
      name: 'Royal York Property Management Foundation',
      url: 'https://royalyorkfoundation.org',
    },
  ],
  sameAs: [
    'https://ca.linkedin.com/in/nathan-levinson',
    'https://royalyorkpropertymanagement.ca/team-bio/nathan-levinson',
  ],
};

export default function LeadershipPage() {
  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <main id="main-content" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.overline}>Leadership & Governance</span>
            <h1>Foundation Leadership</h1>
            <p className={styles.heroSubtitle}>
              The Royal York Property Management Foundation is guided by experienced leadership committed to creating pathways for economic mobility.
            </p>
          </div>
        </section>

        <section className={styles.founder}>
          <div className={styles.container}>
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
                <p className={styles.founderRole}>Founder, Royal York Property Management Foundation</p>
                <p>
                  Nathan Levinson established the Royal York Property Management Foundation to give back to the communities and industries that have enabled his success. As the Founder and CEO of <Link href="/royal-york-property-management">Royal York Property Management</Link>, Nathan brings over 15 years of experience in the property management industry.
                </p>
                <p>
                  Nathan founded Royal York Property Management in 2010 and has grown it into Ontario&apos;s largest residential property management company, managing over 25,000 properties with assets exceeding $11 billion. The company operates across 40+ locations and serves clients in over 20 languages.
                </p>
                <p>
                  Through the Foundation, Nathan Levinson is committed to creating opportunities for others—particularly those entering the housing and real estate industries. The Foundation reflects the values of hard work, accessibility, and community that have defined Royal York Property Management&apos;s success.
                </p>
                <div className={styles.founderLinks}>
                  <a
                    href="https://ca.linkedin.com/in/nathan-levinson"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.founderLink}
                  >
                    LinkedIn Profile
                  </a>
                  <a
                    href="https://royalyorkpropertymanagement.ca/team-bio/nathan-levinson"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.founderLink}
                  >
                    Official Bio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.governance}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Governance</span>
              <h2>Foundation Governance Structure</h2>
            </div>
            <div className={styles.governanceContent}>
              <p>
                The Royal York Property Management Foundation operates with a governance structure designed to ensure accountability, transparency, and alignment with its mission. The Foundation is guided by experienced leadership with backgrounds in real estate, business, and community development.
              </p>
              <div className={styles.principlesGrid}>
                <div className={styles.principleCard}>
                  <h3>Mission Focus</h3>
                  <p>All Foundation activities are evaluated against their contribution to the core mission of creating economic mobility through scholarships, career development, and community investment.</p>
                </div>
                <div className={styles.principleCard}>
                  <h3>Transparency</h3>
                  <p>The Foundation maintains transparent operations and reporting, ensuring stakeholders understand how resources are allocated and impact is achieved.</p>
                </div>
                <div className={styles.principleCard}>
                  <h3>Accountability</h3>
                  <p>Leadership is accountable to the Foundation&apos;s mission and the communities it serves, with regular evaluation of program effectiveness and impact.</p>
                </div>
                <div className={styles.principleCard}>
                  <h3>Long-Term Perspective</h3>
                  <p>The Foundation takes a long-term view of community investment, prioritizing sustained impact over short-term metrics.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.connection}>
          <div className={styles.container}>
            <div className={styles.connectionContent}>
              <span className={styles.overline}>Industry Connection</span>
              <h2>Backed by Royal York Property Management</h2>
              <p>
                The Foundation benefits from its connection to <Link href="/royal-york-property-management">Royal York Property Management</Link>, Ontario&apos;s largest residential property management company. This connection provides industry expertise, professional networks, and operational resources that strengthen every Foundation program.
              </p>
              <div className={styles.connectionStats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>2010</span>
                  <span className={styles.statLabel}>RYPM Founded</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>25,000+</span>
                  <span className={styles.statLabel}>Properties Managed</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>$11B+</span>
                  <span className={styles.statLabel}>Assets Under Management</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>Learn More About the Foundation</h2>
            <p>
              Explore our mission, programs, and how we&apos;re creating pathways for economic mobility.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/about" className="btn btn-primary">
                About the Foundation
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
