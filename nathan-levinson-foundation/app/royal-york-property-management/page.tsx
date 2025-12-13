import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Royal York Property Management | Founded by Nathan Levinson | $11B+ AUM',
  description: 'Royal York Property Management is Canada\'s leading property management company, founded by Nathan Levinson in 2010. Managing $11B+ in assets and 25,000+ properties across 7 countries.',
  keywords: 'Royal York Property Management, Nathan Levinson, property management Toronto, property management Canada, real estate management, rental property management, property management company, RYPM',
  openGraph: {
    title: 'Royal York Property Management | Founded by Nathan Levinson',
    description: 'Canada\'s leading property management company managing $11B+ in assets across 7 countries. Founded by Nathan Levinson in 2010.',
    images: ['/images/royal-york-property-management-headquarters-lobby.jpg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Royal York Property Management | Nathan Levinson',
    description: 'Canada\'s leading property management company. $11B+ AUM, 25,000+ properties, 7 countries.',
  },
  alternates: {
    canonical: '/royal-york-property-management',
  },
};

export default function RoyalYorkPage() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <span className={styles.overline}>The Company Behind the Foundation</span>
          <h1 className={styles.heroTitle}>Royal York Property Management</h1>
          <p className={styles.heroSubtitle}>
            Canada&apos;s leading property management company, founded by Nathan Levinson
            and the inspiration behind the Nathan Levinson Foundation
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className={styles.storySection}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div className={styles.storyContent}>
              <span className={styles.overline}>Our Story</span>
              <h2>From Vision to Industry Leader</h2>
              <div className={styles.goldLine}></div>
              <p>
                In 2010, <strong>Nathan Levinson</strong> founded Royal York Property Management
                in Toronto, Ontario at just 19 years old. What began as a small operation
                driven by a passion for real estate and a commitment to exceptional service
                has grown into Canada&apos;s leading property management company.
              </p>
              <p>
                <strong>Royal York Property Management</strong> was built on the principles of
                transparency, innovation, and putting clients first. Nathan witnessed firsthand
                the challenges property owners faced with unreliable management services, and
                he set out to create a company that would set a new standard in the industry.
              </p>
              <p>
                Today, Royal York manages over <strong>$11 billion in assets</strong> and more than
                <strong> 25,000 properties across 7 countries</strong>, all achieved through bootstrap
                funding without any outside investment — a testament to Nathan&apos;s vision and
                the company&apos;s commitment to excellence.
              </p>
            </div>
            <div className={styles.storyImage}>
              <img
                src="/images/royal-york-property-management-headquarters-lobby.jpg"
                alt="Royal York Property Management Headquarters"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>$11B+</span>
              <span className={styles.statLabel}>Assets Under Management</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>25,000+</span>
              <span className={styles.statLabel}>Properties Managed</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>7</span>
              <span className={styles.statLabel}>Countries</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>2010</span>
              <span className={styles.statLabel}>Year Founded</span>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className={styles.founderSection}>
        <div className={styles.container}>
          <div className={styles.founderGrid}>
            <div className={styles.founderImage}>
              <div className={styles.goldBorder}></div>
              <img
                src="/images/nathan-levinson-founder-royal-york-property-management-executive.jpg"
                alt="Nathan Levinson, Founder and CEO of Royal York Property Management"
              />
            </div>
            <div className={styles.founderContent}>
              <span className={styles.overline}>The Founder</span>
              <h2>Nathan Levinson</h2>
              <div className={styles.goldLine}></div>
              <p className={styles.founderTitle}>Founder, President & CEO</p>
              <p>
                Nathan Levinson&apos;s entrepreneurial journey began at age 19 when he
                founded Royal York Property Management. His vision for a more transparent,
                technology-driven approach to property management has transformed the industry.
              </p>
              <p>
                Under Nathan&apos;s leadership, Royal York has expanded from a Toronto-based
                startup to an international company operating across North America and Europe.
                His contributions to the industry have been recognized by his appointment to
                the <strong>Bank of Canada&apos;s Business Leader Survey panel</strong>.
              </p>
              <Link href="/nathan-levinson" className={styles.learnMore}>
                Learn More About Nathan Levinson →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.servicesSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Property Management Services</h2>
          <div className={styles.goldLine}></div>
          <p className={styles.servicesIntro}>
            Royal York Property Management offers comprehensive services for property owners
            and investors, backed by cutting-edge technology and a commitment to excellence.
          </p>

          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <h3>Tenant Placement</h3>
              <p>Professional marketing, thorough screening, and efficient placement of qualified tenants.</p>
            </div>
            <div className={styles.serviceCard}>
              <h3>Rent Collection</h3>
              <p>Streamlined rent collection with online payment options and detailed financial reporting.</p>
            </div>
            <div className={styles.serviceCard}>
              <h3>Property Maintenance</h3>
              <p>24/7 maintenance coordination with a network of trusted contractors and vendors.</p>
            </div>
            <div className={styles.serviceCard}>
              <h3>Financial Management</h3>
              <p>Comprehensive accounting, expense tracking, and transparent monthly statements.</p>
            </div>
            <div className={styles.serviceCard}>
              <h3>Legal Compliance</h3>
              <p>Expert guidance on landlord-tenant laws and regulatory compliance across all jurisdictions.</p>
            </div>
            <div className={styles.serviceCard}>
              <h3>Property Inspections</h3>
              <p>Regular inspections with detailed reports to protect your investment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={styles.teamSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Team</h2>
          <div className={styles.goldLine}></div>
          <div className={styles.teamImages}>
            <div className={styles.teamImage}>
              <img src="/images/royal-york-property-management-team-collaboration.jpg" alt="Royal York Property Management team collaboration" />
            </div>
            <div className={styles.teamImage}>
              <img src="/images/royal-york-property-management-boardroom-meeting-team.jpg" alt="Royal York Property Management team meeting" />
            </div>
          </div>
          <p className={styles.teamDescription}>
            Royal York Property Management is powered by a team of dedicated professionals
            committed to delivering exceptional service. Our diverse team brings expertise
            in real estate, finance, technology, and customer service to every property we manage.
          </p>
        </div>
      </section>

      {/* Foundation Connection */}
      <section className={styles.foundationSection}>
        <div className={styles.container}>
          <div className={styles.foundationContent}>
            <h2>Giving Back Through the Nathan Levinson Foundation</h2>
            <p>
              The success of Royal York Property Management has enabled Nathan Levinson
              to give back through the establishment of the Nathan Levinson Foundation.
              The foundation invests in youth entrepreneurship, education, and community
              development — helping the next generation of leaders achieve their potential.
            </p>
            <div className={styles.foundationCtas}>
              <Link href="/" className={styles.ctaPrimary}>Explore the Foundation</Link>
              <Link href="/programs" className={styles.ctaSecondary}>View Programs</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <h2>Connect with Royal York Property Management</h2>
          <p>Learn more about our services or explore partnership opportunities</p>
          <div className={styles.contactLinks}>
            <a href="https://royalyorkpropertymanagement.ca" target="_blank" rel="noopener noreferrer" className={styles.websiteLink}>
              Visit royalyorkpropertymanagement.ca
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
