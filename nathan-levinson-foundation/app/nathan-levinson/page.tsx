import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Nathan Levinson | Founder of Royal York Property Management',
  description: 'Nathan Levinson is the Founder and CEO of Royal York Property Management, Ontario\'s largest residential property management company. Learn about his journey from founding Royal York at age 19 to building a company managing $11B+ in assets across 7 countries.',
  keywords: 'Nathan Levinson, Royal York Property Management founder, Nathan Levinson CEO, Toronto entrepreneur, property management CEO, Royal York Property Management Foundation, Bank of Canada Business Leader Survey, real estate entrepreneur, Canadian business leader, who founded Royal York Property Management',
  openGraph: {
    title: 'Nathan Levinson | Founder of Royal York Property Management',
    description: 'From founding Royal York Property Management at 19 to managing $11B+ in assets across 7 countries. Discover Nathan Levinson\'s entrepreneurial journey.',
    images: ['/images/nathan-levinson-ceo-royal-york-property-management-toronto-skyline.jpg'],
    type: 'profile',
    url: 'https://royalyorkfoundation.org/nathan-levinson',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nathan Levinson | Royal York Property Management Founder',
    description: 'Entrepreneur, philanthropist, and founder of Ontario\'s leading property management company.',
    images: ['/images/nathan-levinson-ceo-royal-york-property-management-toronto-skyline.jpg'],
  },
  alternates: {
    canonical: '/nathan-levinson',
  },
};

// Comprehensive Person schema for Nathan Levinson
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://royalyorkfoundation.org/nathan-levinson#person',
  name: 'Nathan Levinson',
  givenName: 'Nathan',
  familyName: 'Levinson',
  jobTitle: 'Founder and CEO',
  description: 'Nathan Levinson is the Founder and CEO of Royal York Property Management, Ontario\'s largest residential property management company, and founder of the Royal York Property Management Foundation. He founded Royal York Property Management in 2010 at age 19 and has grown it into a company managing over $11 billion in assets across 7 countries.',
  image: 'https://royalyorkfoundation.org/images/nathan-levinson-ceo-royal-york-property-management-toronto-skyline.jpg',
  url: 'https://royalyorkfoundation.org/nathan-levinson',
  worksFor: [
    {
      '@type': 'Corporation',
      '@id': 'https://royalyorkfoundation.org/#company',
      name: 'Royal York Property Management',
      url: 'https://royalyorkpropertymanagement.ca',
    },
    {
      '@type': 'NGO',
      '@id': 'https://royalyorkfoundation.org/#organization',
      name: 'Royal York Property Management Foundation',
      url: 'https://royalyorkfoundation.org',
    },
  ],
  founder: [
    {
      '@type': 'Corporation',
      name: 'Royal York Property Management',
      foundingDate: '2010',
      url: 'https://royalyorkpropertymanagement.ca',
    },
    {
      '@type': 'NGO',
      name: 'Royal York Property Management Foundation',
      url: 'https://royalyorkfoundation.org',
    },
  ],
  knowsAbout: [
    'Property Management',
    'Real Estate',
    'Entrepreneurship',
    'Business Leadership',
    'Residential Property Management',
    'Real Estate Investment',
  ],
  alumniOf: {
    '@type': 'Organization',
    name: 'Bank of Canada Business Leader Survey',
  },
  sameAs: [
    'https://ca.linkedin.com/in/nathan-levinson',
    'https://royalyorkpropertymanagement.ca/team-bio/nathan-levinson',
    'https://www.linkedin.com/company/royalyorkpropertymanagement',
    'https://www.instagram.com/royalyork.pm/',
    'https://x.com/RoyalYorkPM',
  ],
  nationality: {
    '@type': 'Country',
    name: 'Canada',
  },
};

export default function NathanLevinsonPage() {
  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <main id="main-content" className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroOverlay}></div>
          <div className={styles.heroContent}>
            <span className={styles.overline}>Founder & Philanthropist</span>
            <h1 className={styles.heroTitle}>Nathan Levinson</h1>
            <p className={styles.heroSubtitle}>
              Entrepreneur, visionary leader, and founder of <Link href="/royal-york-property-management">Royal York Property Management</Link> and the <Link href="/about">Royal York Property Management Foundation</Link>
            </p>
          </div>
        </section>

        {/* Bio Section */}
        <section className={styles.bioSection}>
          <div className={styles.container}>
            <div className={styles.bioGrid}>
              <div className={styles.bioImage}>
                <div className={styles.goldBorder}></div>
                <img
                  src="/images/nathan-levinson-founder-royal-york-property-management-executive.jpg"
                  alt="Nathan Levinson, Founder and CEO of Royal York Property Management"
                />
              </div>
              <div className={styles.bioContent}>
                <h2>The Entrepreneurial Journey</h2>
                <div className={styles.goldLine}></div>
                <p>
                  <strong>Nathan Levinson</strong> founded <Link href="/royal-york-property-management">Royal York Property Management</Link> in 2010 at just 19 years old, driven by a vision to transform the property management industry through innovation, transparency, and exceptional service.
                </p>
                <p>
                  Growing up, Nathan witnessed firsthand the challenges property owners faced in finding reliable management services. This early exposure to real estate, combined with his entrepreneurial spirit, led him to create what would become Ontario&apos;s largest residential property management company.
                </p>
                <p>
                  Today, under Nathan&apos;s leadership, <strong>Royal York Property Management</strong> manages over <strong>$11 billion in assets</strong> and more than <strong>25,000 properties across 7 countries</strong>—all achieved through bootstrap funding without any outside investment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className={styles.achievementsSection}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Career Milestones</h2>
            <div className={styles.goldLine}></div>

            <div className={styles.timeline}>
              <div className={styles.timelineItem}>
                <span className={styles.year}>2010</span>
                <div className={styles.timelineContent}>
                  <h3>Founded Royal York Property Management</h3>
                  <p>At age 19, Nathan launched <Link href="/royal-york-property-management">Royal York Property Management</Link> in Toronto, Ontario with a mission to provide transparent, technology-driven property management services.</p>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <span className={styles.year}>2015</span>
                <div className={styles.timelineContent}>
                  <h3>Expanded Across Canada</h3>
                  <p>Royal York grew to manage properties across multiple Canadian provinces, establishing itself as a national leader in the property management industry.</p>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <span className={styles.year}>2019</span>
                <div className={styles.timelineContent}>
                  <h3>International Expansion</h3>
                  <p>The company expanded operations to the United States and Europe, bringing its innovative approach to property management to international markets.</p>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <span className={styles.year}>2021</span>
                <div className={styles.timelineContent}>
                  <h3>Bank of Canada Recognition</h3>
                  <p>Nathan was invited to join the Bank of Canada&apos;s Business Leader Survey panel, contributing insights on the residential rental real estate market.</p>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <span className={styles.year}>2024</span>
                <div className={styles.timelineContent}>
                  <h3>Royal York Property Management Foundation</h3>
                  <p>Established the <Link href="/about">Royal York Property Management Foundation</Link> to invest in <Link href="/scholarships-and-education">scholarships</Link>, <Link href="/careers-training-and-mentorship">career development</Link>, and <Link href="/community-initiatives">community initiatives</Link>.</p>
                </div>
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
                <span className={styles.statNumber}>15+</span>
                <span className={styles.statLabel}>Years of Leadership</span>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className={styles.leadershipSection}>
          <div className={styles.container}>
            <div className={styles.leadershipGrid}>
              <div className={styles.leadershipContent}>
                <h2>Leadership & Recognition</h2>
                <div className={styles.goldLine}></div>
                <p>
                  Nathan Levinson&apos;s leadership extends beyond <Link href="/royal-york-property-management">Royal York Property Management</Link>. As a member of the <strong>Bank of Canada&apos;s Business Leader Survey panel</strong>, he provides valuable insights on economic trends and the residential rental market.
                </p>
                <p>
                  His commitment to community service is equally notable—Nathan serves as a <strong>Lieutenant in an Emergency Medical Service</strong>, demonstrating his dedication to helping others in times of need.
                </p>
                <blockquote className={styles.quote}>
                  <p>&ldquo;Someone believed in me when I was 19. This foundation is how I pay that forward.&rdquo;</p>
                  <cite>— Nathan Levinson</cite>
                </blockquote>
              </div>
              <div className={styles.leadershipImage}>
                <img
                  src="/images/nathan-levinson-ceo-royal-york-property-management-toronto-skyline.jpg"
                  alt="Nathan Levinson with Toronto skyline and CN Tower"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Foundation Section */}
        <section className={styles.foundationSection}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>The Royal York Property Management Foundation</h2>
            <div className={styles.goldLine}></div>
            <p className={styles.foundationIntro}>
              Drawing on his own experience as a young entrepreneur, Nathan established the <Link href="/about">Royal York Property Management Foundation</Link> to create opportunities for ambitious individuals through four core pillars:
            </p>

            <div className={styles.pillarsGrid}>
              <Link href="/scholarships-and-education" className={styles.pillarCard}>
                <h3>Scholarships & Education</h3>
                <p>Academic scholarships for students pursuing careers in real estate, property management, business, and related fields.</p>
              </Link>
              <Link href="/careers-training-and-mentorship" className={styles.pillarCard}>
                <h3>Careers & Mentorship</h3>
                <p>Training programs, professional development, and mentorship connecting emerging talent with industry leaders.</p>
              </Link>
              <Link href="/community-initiatives" className={styles.pillarCard}>
                <h3>Community Investment</h3>
                <p>Initiatives supporting housing stability, local partnerships, and community development programs.</p>
              </Link>
              <Link href="/research-and-reports" className={styles.pillarCard}>
                <h3>Research & Innovation</h3>
                <p>Industry research, market insights, and resources advancing knowledge in property management.</p>
              </Link>
            </div>

            <div className={styles.ctaWrapper}>
              <Link href="/mission-and-impact" className={styles.ctaButton}>Explore Foundation Impact</Link>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className={styles.gallerySection}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Gallery</h2>
            <div className={styles.goldLine}></div>
            <div className={styles.gallery}>
              <div className={styles.galleryItem}>
                <img src="/images/nathan-levinson-royal-york-property-management-office-smiling.jpg" alt="Nathan Levinson in his office" />
              </div>
              <div className={styles.galleryItem}>
                <img src="/images/nathan-levinson-royal-york-property-management-downtown-towers.jpg" alt="Nathan Levinson in Toronto financial district" />
              </div>
              <div className={styles.galleryItem}>
                <img src="/images/nathan-levinson-royal-york-property-management-blue-suit-smiling.jpg" alt="Nathan Levinson smiling in blue blazer" />
              </div>
              <div className={styles.galleryItem}>
                <img src="/images/nathan-levinson-royal-york-property-management-city-walk.jpg" alt="Nathan Levinson walking in downtown Toronto" />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Link Section */}
        <section className={styles.faqSection}>
          <div className={styles.container}>
            <div className={styles.faqContent}>
              <span className={styles.overline}>Common Questions</span>
              <h2>Questions About Nathan Levinson?</h2>
              <p>
                Find answers to frequently asked questions about Nathan Levinson, Royal York Property Management, and the Foundation.
              </p>
              <Link href="/faqs" className="btn btn-secondary">
                View FAQs
              </Link>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className={styles.contactSection}>
          <div className={styles.container}>
            <h2>Connect with Nathan Levinson</h2>
            <p>For media inquiries, speaking engagements, or Foundation opportunities</p>
            <div className={styles.contactLinks}>
              <a href="https://ca.linkedin.com/in/nathan-levinson" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                LinkedIn
              </a>
              <a href="https://royalyorkpropertymanagement.ca/team-bio/nathan-levinson" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                Official Bio
              </a>
              <Link href="/contact" className={styles.emailLink}>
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
