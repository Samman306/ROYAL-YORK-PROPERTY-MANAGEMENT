import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Contact & Get Involved | Royal York Property Management Foundation',
  description: 'Contact the Royal York Property Management Foundation for scholarship inquiries, career program information, partnership opportunities, or general questions.',
  keywords: 'Royal York Property Management Foundation contact, get involved, scholarship inquiries, partnership opportunities, Foundation contact',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact & Get Involved | Royal York Property Management Foundation',
    description: 'Get in touch with the Foundation for scholarship, career, or partnership inquiries.',
    url: 'https://royalyorkfoundation.org/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.overline}>Contact & Get Involved</span>
            <h1>Connect with the Foundation</h1>
            <p className={styles.heroSubtitle}>
              We welcome inquiries about scholarships, career programs, community partnerships, and opportunities to support the Foundation&apos;s mission.
            </p>
          </div>
        </section>

        <section className={styles.contact}>
          <div className={styles.container}>
            <div className={styles.contactGrid}>
              <div className={styles.contactInfo}>
                <h2>Foundation Contact</h2>
                <div className={styles.infoCard}>
                  <h3>Royal York Property Management Foundation</h3>
                  <address>
                    311 Bowes Road, Suite B4<br />
                    Vaughan, Ontario L4K 3M6<br />
                    Canada
                  </address>
                  <p className={styles.contactItem}>
                    <strong>Phone:</strong> <a href="tel:+18336663306">(833) 666-3306</a>
                  </p>
                </div>
                <div className={styles.inquiryTypes}>
                  <h3>Inquiry Types</h3>
                  <ul>
                    <li><strong>Scholarship Inquiries:</strong> Questions about scholarship programs, eligibility, and applications</li>
                    <li><strong>Career Programs:</strong> Information about training, mentorship, and workforce development</li>
                    <li><strong>Partnership Opportunities:</strong> Community partnerships and collaborative initiatives</li>
                    <li><strong>Media Inquiries:</strong> Press and media requests</li>
                    <li><strong>General Questions:</strong> Information about the Foundation or Royal York Property Management</li>
                  </ul>
                </div>
              </div>
              <div className={styles.getInvolved}>
                <h2>Ways to Get Involved</h2>
                <div className={styles.involvedGrid}>
                  <div className={styles.involvedCard}>
                    <h3>Apply for Scholarships</h3>
                    <p>Explore scholarship opportunities for students pursuing careers in real estate, property management, and related fields.</p>
                    <Link href="/scholarships-and-education">Learn More</Link>
                  </div>
                  <div className={styles.involvedCard}>
                    <h3>Career Programs</h3>
                    <p>Discover training and mentorship programs that build careers in the housing industry.</p>
                    <Link href="/careers-training-and-mentorship">Learn More</Link>
                  </div>
                  <div className={styles.involvedCard}>
                    <h3>Community Partnerships</h3>
                    <p>Partner with the Foundation on initiatives that support housing stability and economic opportunity.</p>
                    <Link href="/community-initiatives">Learn More</Link>
                  </div>
                  <div className={styles.involvedCard}>
                    <h3>Mentorship</h3>
                    <p>Connect with the Foundation&apos;s mentorship network for professional guidance and growth.</p>
                    <Link href="/careers-training-and-mentorship#mentorship">Learn More</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.rypm}>
          <div className={styles.container}>
            <div className={styles.rypmContent}>
              <span className={styles.overline}>Company Contact</span>
              <h2>Royal York Property Management</h2>
              <p>
                For inquiries specifically about <Link href="/royal-york-property-management">Royal York Property Management</Link> services, please visit the official company website.
              </p>
              <div className={styles.rypmInfo}>
                <div className={styles.rypmCard}>
                  <h3>Official Website</h3>
                  <a href="https://royalyorkpropertymanagement.ca" target="_blank" rel="noopener noreferrer">
                    royalyorkpropertymanagement.ca
                  </a>
                </div>
                <div className={styles.rypmCard}>
                  <h3>Phone</h3>
                  <a href="tel:+18336663306">(833) 666-3306</a>
                </div>
                <div className={styles.rypmCard}>
                  <h3>Headquarters</h3>
                  <span>311 Bowes Road, Suite B4, Vaughan, Ontario</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.social}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Connect Online</span>
              <h2>Follow Royal York Property Management</h2>
            </div>
            <div className={styles.socialGrid}>
              <a href="https://www.linkedin.com/company/royalyorkpropertymanagement" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>LinkedIn</a>
              <a href="https://www.instagram.com/royalyork.pm/" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>Instagram</a>
              <a href="https://x.com/RoyalYorkPM" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>X (Twitter)</a>
              <a href="https://www.youtube.com/@royalyorkpropertymanagement" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>YouTube</a>
              <a href="https://www.facebook.com/p/Royal-York-Property-Management-61560067003999/" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>Facebook</a>
              <a href="https://www.tiktok.com/@royalyork.pm" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>TikTok</a>
            </div>
          </div>
        </section>

        <section className={styles.faq}>
          <div className={styles.container}>
            <h2>Looking for Answers?</h2>
            <p>
              Visit our FAQs page for answers to common questions about Royal York Property Management and the Foundation.
            </p>
            <Link href="/faqs" className="btn btn-primary">
              View FAQs
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
