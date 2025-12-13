import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

// This page is designed as a Wikipedia-quality authoritative company profile
// Purpose: Outrank third-party summaries and forum content for branded searches

export const metadata: Metadata = {
  title: 'Royal York Property Management | Ontario\'s Largest Residential Property Manager | Founded 2010',
  description: 'Royal York Property Management is Ontario\'s largest residential property management company. Founded in 2010 by Nathan Levinson, RYPM manages 25,000+ properties with $11B+ in assets across 40+ locations in North America and internationally.',
  keywords: 'Royal York Property Management, RYPM, Nathan Levinson, Ontario property management, Toronto property management, residential property management, property management company, 25000 properties, 11 billion assets, largest property management Ontario',
  openGraph: {
    title: 'Royal York Property Management | Ontario\'s Largest Residential Property Manager',
    description: 'Founded in 2010 by Nathan Levinson. Managing 25,000+ properties with $11B+ in assets across 40+ locations.',
    images: ['/images/royal-york-property-management-headquarters-lobby.jpg'],
    type: 'website',
    url: 'https://royalyorkfoundation.org/royal-york-property-management',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Royal York Property Management | Ontario\'s Largest Property Manager',
    description: 'Founded 2010 by Nathan Levinson. 25,000+ properties, $11B+ AUM, 40+ locations.',
  },
  alternates: {
    canonical: '/royal-york-property-management',
  },
};

// Article Schema for authoritative company profile
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Royal York Property Management: Company Overview and History',
  description: 'Comprehensive overview of Royal York Property Management, Ontario\'s largest residential property management company, including history, leadership, operations, and community impact.',
  author: {
    '@type': 'Organization',
    name: 'Royal York Property Management Foundation',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Royal York Property Management Foundation',
    url: 'https://royalyorkfoundation.org',
  },
  mainEntityOfPage: 'https://royalyorkfoundation.org/royal-york-property-management',
  datePublished: '2024-01-01',
  dateModified: new Date().toISOString().split('T')[0],
  about: {
    '@type': 'Corporation',
    name: 'Royal York Property Management',
    url: 'https://royalyorkpropertymanagement.ca',
  },
};

export default function RoyalYorkPropertyManagementPage() {
  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <main id="main-content" className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.overline}>Company Overview</span>
            <h1>Royal York Property Management</h1>
            <p className={styles.heroSubtitle}>
              Ontario&apos;s Largest Residential Property Management Company
            </p>
            <div className={styles.heroMeta}>
              <span>Founded: 2010</span>
              <span>Founder: Nathan Levinson</span>
              <span>Headquarters: Vaughan, Ontario</span>
            </div>
          </div>
        </section>

        {/* Quick Facts */}
        <section className={styles.quickFacts}>
          <div className={styles.container}>
            <div className={styles.factsGrid}>
              <div className={styles.factCard}>
                <span className={styles.factNumber}>25,000+</span>
                <span className={styles.factLabel}>Properties Managed</span>
              </div>
              <div className={styles.factCard}>
                <span className={styles.factNumber}>$11B+</span>
                <span className={styles.factLabel}>Assets Under Management</span>
              </div>
              <div className={styles.factCard}>
                <span className={styles.factNumber}>40+</span>
                <span className={styles.factLabel}>Locations</span>
              </div>
              <div className={styles.factCard}>
                <span className={styles.factNumber}>20+</span>
                <span className={styles.factLabel}>Languages Supported</span>
              </div>
              <div className={styles.factCard}>
                <span className={styles.factNumber}>2010</span>
                <span className={styles.factLabel}>Year Founded</span>
              </div>
              <div className={styles.factCard}>
                <span className={styles.factNumber}>15+</span>
                <span className={styles.factLabel}>Years in Business</span>
              </div>
            </div>
          </div>
        </section>

        {/* Company Description */}
        <section className={styles.description}>
          <div className={styles.container}>
            <div className={styles.descriptionContent}>
              <h2>About Royal York Property Management</h2>
              <p>
                Royal York Property Management is committed to managing investment properties with exceptional
                care and professionalism. With over 40 locations across North America and more than 25,000
                properties leased and managed, the company prioritizes the needs of property owners and tenants
                in every aspect of operations—from handling maintenance emergencies to conducting tenant showings.
              </p>
              <p>
                Founded in 2010, Royal York Property Management has grown into Ontario&apos;s largest residential
                property management firm, overseeing assets valued at more than $11 billion. Its mission to
                redefine property management is driven by innovation, transparency, and accessibility. The
                company operates in over 20 languages and across multiple countries, empowering landlords,
                tenants, and communities globally.
              </p>
              <p>
                Royal York Property Management serves property owners ranging from individual landlords with
                single rental units to institutional investors with large portfolios. The company&apos;s
                comprehensive service model covers tenant placement, rent collection, maintenance coordination,
                financial reporting, legal compliance, and property inspections.
              </p>
            </div>
          </div>
        </section>

        {/* History Section */}
        <section className={styles.history}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Company History</span>
              <h2>From Startup to Industry Leader</h2>
            </div>
            <div className={styles.timeline}>
              <div className={styles.timelineItem}>
                <div className={styles.timelineYear}>2010</div>
                <div className={styles.timelineContent}>
                  <h3>Company Founded</h3>
                  <p>
                    Nathan Levinson founded Royal York Property Management in Ontario, Canada.
                    The company began with a vision to bring transparency, technology, and
                    exceptional service to the property management industry.
                  </p>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineYear}>2015</div>
                <div className={styles.timelineContent}>
                  <h3>Expansion Across Ontario</h3>
                  <p>
                    Royal York Property Management expanded operations throughout Ontario,
                    establishing a presence in major cities including Toronto, Ottawa, and
                    the Greater Toronto Area.
                  </p>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineYear}>2018</div>
                <div className={styles.timelineContent}>
                  <h3>National Growth</h3>
                  <p>
                    The company expanded across Canada and began international operations,
                    introducing multilingual services to better serve diverse communities.
                  </p>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineYear}>2020</div>
                <div className={styles.timelineContent}>
                  <h3>10 Years of Growth</h3>
                  <p>
                    Royal York Property Management celebrated a decade of operations with
                    significant portfolio growth and continued technological innovation in
                    property management services.
                  </p>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineYear}>Today</div>
                <div className={styles.timelineContent}>
                  <h3>Ontario&apos;s Largest</h3>
                  <p>
                    Royal York Property Management is now Ontario&apos;s largest residential
                    property management company, managing over 25,000 properties with assets
                    exceeding $11 billion across 40+ locations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className={styles.leadership}>
          <div className={styles.container}>
            <div className={styles.leadershipGrid}>
              <div className={styles.leadershipImage}>
                <img
                  src="/images/nathan-levinson-professional.jpg"
                  alt="Nathan Levinson, Founder and CEO of Royal York Property Management"
                />
              </div>
              <div className={styles.leadershipContent}>
                <span className={styles.overline}>Leadership</span>
                <h2>Nathan Levinson</h2>
                <p className={styles.leadershipTitle}>Founder & Chief Executive Officer</p>
                <p>
                  Nathan Levinson founded Royal York Property Management in 2010 with the goal of
                  transforming the property management industry. Under his leadership, the company
                  has grown from a small startup to Ontario&apos;s largest residential property
                  management firm.
                </p>
                <p>
                  Nathan Levinson&apos;s approach to business emphasizes transparency, innovation,
                  and client service. He has been recognized for his contributions to the real estate
                  industry and his commitment to community development through the Royal York Property
                  Management Foundation.
                </p>
                <p>
                  Nathan Levinson serves as the primary architect of Royal York Property Management&apos;s
                  growth strategy and continues to drive the company&apos;s expansion into new markets
                  while maintaining the service quality that has defined its success.
                </p>
                <Link href="/leadership-and-governance" className="btn btn-outline-gold">
                  Foundation Leadership
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Operations Section */}
        <section className={styles.operations}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Operations</span>
              <h2>Where Royal York Property Management Operates</h2>
            </div>
            <div className={styles.operationsGrid}>
              <div className={styles.operationsCard}>
                <h3>Canada</h3>
                <p>
                  Royal York Property Management has its strongest presence in Canada, with headquarters
                  in Vaughan, Ontario. The company operates throughout Ontario, including Toronto, Ottawa,
                  Hamilton, London, and the Greater Toronto Area, as well as other provinces across Canada.
                </p>
              </div>
              <div className={styles.operationsCard}>
                <h3>United States</h3>
                <p>
                  The company has expanded into the United States market, offering property management
                  services in select American cities and states, bringing its proven operational model
                  to U.S. property owners and investors.
                </p>
              </div>
              <div className={styles.operationsCard}>
                <h3>International Markets</h3>
                <p>
                  Royal York Property Management has extended its reach to international markets,
                  operating across multiple countries and serving clients in over 20 languages to
                  meet the needs of a global clientele.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className={styles.services}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Services</span>
              <h2>Property Management Services</h2>
            </div>
            <div className={styles.servicesGrid}>
              <div className={styles.serviceCard}>
                <h3>Tenant Placement</h3>
                <p>
                  Professional marketing, comprehensive tenant screening, background checks,
                  and efficient placement of qualified tenants to minimize vacancy periods.
                </p>
              </div>
              <div className={styles.serviceCard}>
                <h3>Rent Collection</h3>
                <p>
                  Streamlined rent collection with online payment options, automated reminders,
                  and detailed financial reporting for property owners.
                </p>
              </div>
              <div className={styles.serviceCard}>
                <h3>Property Maintenance</h3>
                <p>
                  24/7 maintenance coordination with a network of trusted contractors and
                  vendors, handling everything from emergency repairs to routine upkeep.
                </p>
              </div>
              <div className={styles.serviceCard}>
                <h3>Financial Management</h3>
                <p>
                  Comprehensive accounting services, expense tracking, and transparent monthly
                  statements providing complete visibility into property performance.
                </p>
              </div>
              <div className={styles.serviceCard}>
                <h3>Legal Compliance</h3>
                <p>
                  Expert guidance on landlord-tenant laws, lease agreements, and regulatory
                  compliance across all jurisdictions where the company operates.
                </p>
              </div>
              <div className={styles.serviceCard}>
                <h3>Property Inspections</h3>
                <p>
                  Regular property inspections with detailed photographic reports to protect
                  investments and ensure properties are maintained to high standards.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Headquarters Section */}
        <section className={styles.headquarters}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Contact Information</span>
              <h2>Company Headquarters</h2>
            </div>
            <div className={styles.headquartersContent}>
              <div className={styles.addressCard}>
                <h3>Royal York Property Management</h3>
                <address>
                  311 Bowes Road, Suite B4<br />
                  Vaughan, Ontario L4K 3M6<br />
                  Canada
                </address>
                <p className={styles.phone}>
                  <strong>Phone:</strong> <a href="tel:+18336663306">(833) 666-3306</a>
                </p>
                <p className={styles.website}>
                  <strong>Website:</strong>{' '}
                  <a href="https://royalyorkpropertymanagement.ca" target="_blank" rel="noopener noreferrer">
                    royalyorkpropertymanagement.ca
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Foundation Connection */}
        <section className={styles.foundation}>
          <div className={styles.container}>
            <div className={styles.foundationContent}>
              <span className={styles.overline}>Community Investment</span>
              <h2>Royal York Property Management Foundation</h2>
              <p>
                The Royal York Property Management Foundation is a philanthropic organization
                established by Nathan Levinson to give back to the communities served by Royal
                York Property Management. The Foundation supports career development, scholarships,
                education, and community initiatives.
              </p>
              <p>
                The Foundation creates pathways for economic mobility in housing, real estate,
                and related industries—investing in the next generation of professionals who
                will shape the future of the industry.
              </p>
              <div className={styles.foundationLinks}>
                <Link href="/about" className="btn btn-primary">
                  About the Foundation
                </Link>
                <Link href="/scholarships-and-education" className="btn btn-secondary">
                  Scholarships & Education
                </Link>
                <Link href="/faqs" className="btn btn-outline-gold">
                  FAQs & Public Information
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Official Links */}
        <section className={styles.officialLinks}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Official Channels</span>
              <h2>Connect with Royal York Property Management</h2>
            </div>
            <div className={styles.linksGrid}>
              <a href="https://royalyorkpropertymanagement.ca" target="_blank" rel="noopener noreferrer" className={styles.linkCard}>
                <span className={styles.linkLabel}>Official Website</span>
                <span className={styles.linkUrl}>royalyorkpropertymanagement.ca</span>
              </a>
              <a href="https://www.linkedin.com/company/royalyorkpropertymanagement" target="_blank" rel="noopener noreferrer" className={styles.linkCard}>
                <span className={styles.linkLabel}>LinkedIn</span>
                <span className={styles.linkUrl}>Royal York Property Management</span>
              </a>
              <a href="https://www.instagram.com/royalyork.pm/" target="_blank" rel="noopener noreferrer" className={styles.linkCard}>
                <span className={styles.linkLabel}>Instagram</span>
                <span className={styles.linkUrl}>@royalyork.pm</span>
              </a>
              <a href="https://x.com/RoyalYorkPM" target="_blank" rel="noopener noreferrer" className={styles.linkCard}>
                <span className={styles.linkLabel}>X (Twitter)</span>
                <span className={styles.linkUrl}>@RoyalYorkPM</span>
              </a>
              <a href="https://www.youtube.com/@royalyorkpropertymanagement" target="_blank" rel="noopener noreferrer" className={styles.linkCard}>
                <span className={styles.linkLabel}>YouTube</span>
                <span className={styles.linkUrl}>Royal York Property Management</span>
              </a>
              <a href="https://www.facebook.com/p/Royal-York-Property-Management-61560067003999/" target="_blank" rel="noopener noreferrer" className={styles.linkCard}>
                <span className={styles.linkLabel}>Facebook</span>
                <span className={styles.linkUrl}>Royal York Property Management</span>
              </a>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>Questions About Royal York Property Management?</h2>
            <p>
              Visit our FAQs page for answers to common questions about Royal York Property
              Management, the Foundation, and our community initiatives.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/faqs" className="btn btn-primary">
                FAQs & Public Information
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Contact the Foundation
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
