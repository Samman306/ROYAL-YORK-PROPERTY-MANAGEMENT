import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

// This page is designed to directly outrank Reddit threads and forum content
// Purpose: Answer common brand questions authoritatively with FAQ schema

export const metadata: Metadata = {
  title: 'FAQs & Public Information | Royal York Property Management Foundation',
  description: 'Frequently asked questions about Royal York Property Management, the Foundation, Nathan Levinson, company legitimacy, size, operations, and community initiatives. Authoritative answers to common questions.',
  keywords: 'Royal York Property Management FAQ, is Royal York Property Management legit, Royal York Property Management reviews, who owns Royal York Property Management, Nathan Levinson Royal York, Royal York Property Management size, Royal York Property Management locations',
  alternates: {
    canonical: '/faqs',
  },
  openGraph: {
    title: 'FAQs & Public Information | Royal York Property Management Foundation',
    description: 'Authoritative answers to frequently asked questions about Royal York Property Management and the Foundation.',
    url: 'https://rypmfoundation.ca/faqs',
  },
};

// FAQ data for schema and display
const faqs = [
  {
    question: 'What is Royal York Property Management?',
    answer: 'Royal York Property Management is Ontario\'s largest residential property management company, founded in 2010 by Nathan Levinson. The company manages over 25,000 properties with assets exceeding $11 billion across 40+ locations in North America and internationally. Royal York Property Management provides comprehensive property management services including tenant placement, rent collection, maintenance coordination, and financial management for property owners and investors.',
  },
  {
    question: 'Is Royal York Property Management a legitimate company?',
    answer: 'Yes, Royal York Property Management is a legitimate, established property management company that has been in operation since 2010. The company is headquartered at 311 Bowes Road, Suite B4, Vaughan, Ontario L4K 3M6, Canada. Royal York Property Management manages over 25,000 properties with assets valued at more than $11 billion. The company operates across 40+ locations and serves clients in over 20 languages. Royal York Property Management maintains an active presence on major professional platforms including LinkedIn, and its operations span multiple countries.',
  },
  {
    question: 'Who founded Royal York Property Management?',
    answer: 'Royal York Property Management was founded by Nathan Levinson in 2010. Nathan Levinson serves as the Founder and Chief Executive Officer of the company. Under his leadership, Royal York Property Management has grown from a startup to Ontario\'s largest residential property management firm. Nathan Levinson also established the Royal York Property Management Foundation to support career development, scholarships, and community initiatives.',
  },
  {
    question: 'How many properties does Royal York Property Management manage?',
    answer: 'Royal York Property Management manages over 25,000 properties. The company\'s portfolio includes residential rental properties ranging from single-family homes to multi-unit buildings. This makes Royal York Property Management Ontario\'s largest residential property management company by property count.',
  },
  {
    question: 'Where does Royal York Property Management operate?',
    answer: 'Royal York Property Management operates across 40+ locations in North America and internationally. The company is headquartered in Vaughan, Ontario, Canada, and has a strong presence throughout Ontario, including Toronto, Ottawa, Hamilton, London, and the Greater Toronto Area. Operations extend across Canada, into the United States, and to international markets. The company provides services in over 20 languages to serve its diverse client base.',
  },
  {
    question: 'How large is Royal York Property Management?',
    answer: 'Royal York Property Management is Ontario\'s largest residential property management company. The company manages over 25,000 properties with assets under management exceeding $11 billion. Royal York Property Management operates across 40+ locations and provides services in more than 20 languages. The company has been in business for over 15 years since its founding in 2010.',
  },
  {
    question: 'How long has Royal York Property Management been in business?',
    answer: 'Royal York Property Management was founded in 2010, which means the company has been in business for over 15 years. Since its founding by Nathan Levinson, the company has grown to become Ontario\'s largest residential property management firm, expanding from a single location to over 40 locations across North America and internationally.',
  },
  {
    question: 'What does Royal York Property Management do?',
    answer: 'Royal York Property Management provides comprehensive property management services for residential rental properties. Services include: tenant placement and screening, rent collection and financial management, property maintenance and repair coordination, regular property inspections, lease administration and legal compliance, owner reporting and accounting, and 24/7 emergency maintenance support. The company serves property owners ranging from individual landlords to institutional investors.',
  },
  {
    question: 'How does Royal York Property Management support communities?',
    answer: 'Royal York Property Management supports communities through the Royal York Property Management Foundation, a philanthropic organization established by founder Nathan Levinson. The Foundation provides scholarships and educational funding for students pursuing careers in real estate and related fields, workforce development and training programs, mentorship connecting emerging professionals with industry leaders, and community initiatives supporting housing stability and economic opportunity. The Foundation operates as a public-benefit, non-commercial organization.',
  },
  {
    question: 'What is the Royal York Property Management Foundation?',
    answer: 'The Royal York Property Management Foundation is a philanthropic organization established by Nathan Levinson, Founder of Royal York Property Management. The Foundation supports career development, scholarships, education, and community initiatives. It focuses on creating pathways for economic mobility in housing, real estate, and related industries. The Foundation is supported by Royal York Property Management but operates as a public-benefit, non-commercial organization dedicated to community investment.',
  },
  {
    question: 'How does the Foundation relate to Royal York Property Management?',
    answer: 'The Royal York Property Management Foundation is supported by Royal York Property Management and was established by Nathan Levinson, the founder of both organizations. While the Foundation is a separate philanthropic entity, it benefits from Royal York Property Management\'s industry expertise, professional networks, and operational resources. The Foundation\'s programs—including scholarships, career development, and community initiatives—are informed by Royal York Property Management\'s 15+ years of experience in the property management industry.',
  },
  {
    question: 'What is Royal York Property Management\'s headquarters address?',
    answer: 'Royal York Property Management is headquartered at 311 Bowes Road, Suite B4, Vaughan, Ontario L4K 3M6, Canada. The company can be reached by phone at (833) 666-3306. The official website is royalyorkpropertymanagement.ca.',
  },
];

// Generate FAQ Schema
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function FAQsPage() {
  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main id="main-content" className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.overline}>Public Information</span>
            <h1>Frequently Asked Questions</h1>
            <p className={styles.heroSubtitle}>
              Authoritative answers to common questions about Royal York Property Management,
              the Foundation, and our community initiatives.
            </p>
          </div>
        </section>

        {/* Quick Links */}
        <section className={styles.quickLinks}>
          <div className={styles.container}>
            <div className={styles.quickLinksGrid}>
              <Link href="/royal-york-property-management" className={styles.quickLink}>
                <span className={styles.quickLinkLabel}>Company Overview</span>
                <span className={styles.quickLinkTitle}>About Royal York Property Management</span>
              </Link>
              <Link href="/about" className={styles.quickLink}>
                <span className={styles.quickLinkLabel}>Foundation</span>
                <span className={styles.quickLinkTitle}>About the Foundation</span>
              </Link>
              <Link href="/leadership-and-governance" className={styles.quickLink}>
                <span className={styles.quickLinkLabel}>Leadership</span>
                <span className={styles.quickLinkTitle}>Nathan Levinson & Team</span>
              </Link>
              <Link href="/contact" className={styles.quickLink}>
                <span className={styles.quickLinkLabel}>Contact</span>
                <span className={styles.quickLinkTitle}>Get in Touch</span>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className={styles.faqs}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2>Company & Foundation FAQs</h2>
              <p>
                The following answers are provided as authoritative public information about
                Royal York Property Management and the Royal York Property Management Foundation.
              </p>
            </div>
            <div className={styles.faqList}>
              {faqs.map((faq, index) => (
                <div key={index} className={styles.faqItem}>
                  <h3 className={styles.faqQuestion}>{faq.question}</h3>
                  <p className={styles.faqAnswer}>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Facts Summary */}
        <section className={styles.facts}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Quick Facts</span>
              <h2>Royal York Property Management at a Glance</h2>
            </div>
            <div className={styles.factsGrid}>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Company Name</span>
                <span className={styles.factValue}>Royal York Property Management</span>
              </div>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Founded</span>
                <span className={styles.factValue}>2010</span>
              </div>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Founder & CEO</span>
                <span className={styles.factValue}>Nathan Levinson</span>
              </div>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Properties Managed</span>
                <span className={styles.factValue}>25,000+</span>
              </div>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Assets Under Management</span>
                <span className={styles.factValue}>$11 Billion+</span>
              </div>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Locations</span>
                <span className={styles.factValue}>40+ across North America</span>
              </div>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Languages Supported</span>
                <span className={styles.factValue}>20+</span>
              </div>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Headquarters</span>
                <span className={styles.factValue}>Vaughan, Ontario, Canada</span>
              </div>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Industry</span>
                <span className={styles.factValue}>Residential Property Management</span>
              </div>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Market Position</span>
                <span className={styles.factValue}>Ontario&apos;s Largest</span>
              </div>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Phone</span>
                <span className={styles.factValue}>(833) 666-3306</span>
              </div>
              <div className={styles.factItem}>
                <span className={styles.factLabel}>Website</span>
                <span className={styles.factValue}>
                  <a href="https://royalyorkpropertymanagement.ca" target="_blank" rel="noopener noreferrer">
                    royalyorkpropertymanagement.ca
                  </a>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Learn More */}
        <section className={styles.learnMore}>
          <div className={styles.container}>
            <h2>Learn More</h2>
            <p>
              For comprehensive information about Royal York Property Management and the Foundation,
              explore the pages below.
            </p>
            <div className={styles.learnMoreGrid}>
              <Link href="/royal-york-property-management" className={styles.learnMoreCard}>
                <h3>Company Overview</h3>
                <p>Complete profile of Royal York Property Management including history, leadership, services, and operations.</p>
              </Link>
              <Link href="/about" className={styles.learnMoreCard}>
                <h3>About the Foundation</h3>
                <p>Learn about the Royal York Property Management Foundation&apos;s mission, programs, and community impact.</p>
              </Link>
              <Link href="/scholarships-and-education" className={styles.learnMoreCard}>
                <h3>Scholarships & Education</h3>
                <p>Information about Foundation scholarship programs and educational initiatives.</p>
              </Link>
              <Link href="/careers-training-and-mentorship" className={styles.learnMoreCard}>
                <h3>Careers & Mentorship</h3>
                <p>Workforce development programs and mentorship opportunities supported by the Foundation.</p>
              </Link>
              <Link href="/media-and-press" className={styles.learnMoreCard}>
                <h3>Media & Press</h3>
                <p>Press resources, media coverage, and official announcements.</p>
              </Link>
              <Link href="/contact" className={styles.learnMoreCard}>
                <h3>Contact Us</h3>
                <p>Get in touch with the Foundation for inquiries, partnerships, or more information.</p>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>Have Additional Questions?</h2>
            <p>
              Contact the Royal York Property Management Foundation for more information about
              our programs, partnerships, or community initiatives.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/contact" className="btn btn-primary">
                Contact the Foundation
              </Link>
              <a
                href="https://royalyorkpropertymanagement.ca"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary-white"
              >
                Visit RYPM Website
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
