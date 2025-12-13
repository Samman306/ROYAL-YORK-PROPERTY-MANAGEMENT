import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

// This page serves as an authority stack demonstrating third-party validation
// Purpose: Support SERP credibility through media presence and press resources

export const metadata: Metadata = {
  title: 'Media & Press | Royal York Property Management Foundation',
  description: 'Press resources, media inquiries, and news about the Royal York Property Management Foundation. Official press contact and media kit for journalists and publications.',
  keywords: 'Royal York Property Management press, media inquiries, Foundation news, Nathan Levinson media, RYPM press releases',
  alternates: {
    canonical: '/media-and-press',
  },
  openGraph: {
    title: 'Media & Press | Royal York Property Management Foundation',
    description: 'Press resources and media inquiries for the Royal York Property Management Foundation.',
    url: 'https://royalyorkfoundation.org/media-and-press',
  },
};

export default function MediaAndPressPage() {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.overline}>Media & Press</span>
            <h1>Press Resources</h1>
            <p className={styles.heroSubtitle}>
              Official press resources, media inquiries, and news from the Royal York Property Management Foundation.
            </p>
          </div>
        </section>

        <section className={styles.overview}>
          <div className={styles.container}>
            <div className={styles.overviewContent}>
              <h2>Media Inquiries</h2>
              <p>
                The Royal York Property Management Foundation welcomes media inquiries about our programs, community initiatives, and the impact of our work. For press inquiries, please contact the Foundation directly.
              </p>
              <p>
                For media inquiries specifically about <Link href="/royal-york-property-management">Royal York Property Management</Link>, the company, please visit the official company website at <a href="https://royalyorkpropertymanagement.ca" target="_blank" rel="noopener noreferrer">royalyorkpropertymanagement.ca</a>.
              </p>
              <Link href="/contact" className="btn btn-primary">
                Contact the Foundation
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.keyFacts}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Key Facts</span>
              <h2>About Royal York Property Management</h2>
            </div>
            <div className={styles.factsGrid}>
              <div className={styles.factCard}>
                <h3>Company Overview</h3>
                <p>Royal York Property Management is Ontario&apos;s largest residential property management company, founded in 2010 by Nathan Levinson.</p>
              </div>
              <div className={styles.factCard}>
                <h3>Scale</h3>
                <p>The company manages over 25,000 properties with assets exceeding $11 billion across 40+ locations.</p>
              </div>
              <div className={styles.factCard}>
                <h3>Global Reach</h3>
                <p>Royal York Property Management operates in North America and internationally, serving clients in over 20 languages.</p>
              </div>
              <div className={styles.factCard}>
                <h3>Foundation Mission</h3>
                <p>The Royal York Property Management Foundation supports career development, scholarships, and community initiatives.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.resources}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2>Press Resources</h2>
            </div>
            <div className={styles.resourcesGrid}>
              <Link href="/about" className={styles.resourceCard}>
                <h3>About the Foundation</h3>
                <p>Background on the Foundation&apos;s mission, programs, and leadership.</p>
              </Link>
              <Link href="/royal-york-property-management" className={styles.resourceCard}>
                <h3>Company Profile</h3>
                <p>Comprehensive overview of Royal York Property Management.</p>
              </Link>
              <Link href="/leadership-and-governance" className={styles.resourceCard}>
                <h3>Leadership</h3>
                <p>Information about Nathan Levinson and Foundation governance.</p>
              </Link>
              <Link href="/faqs" className={styles.resourceCard}>
                <h3>FAQs</h3>
                <p>Answers to frequently asked questions about RYPM and the Foundation.</p>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.socialLinks}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Official Channels</span>
              <h2>Follow Royal York Property Management</h2>
            </div>
            <div className={styles.linksGrid}>
              <a href="https://www.linkedin.com/company/royalyorkpropertymanagement" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
                <span className={styles.socialName}>LinkedIn</span>
                <span className={styles.socialHandle}>Royal York Property Management</span>
              </a>
              <a href="https://www.instagram.com/royalyork.pm/" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
                <span className={styles.socialName}>Instagram</span>
                <span className={styles.socialHandle}>@royalyork.pm</span>
              </a>
              <a href="https://x.com/RoyalYorkPM" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
                <span className={styles.socialName}>X (Twitter)</span>
                <span className={styles.socialHandle}>@RoyalYorkPM</span>
              </a>
              <a href="https://www.youtube.com/@royalyorkpropertymanagement" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
                <span className={styles.socialName}>YouTube</span>
                <span className={styles.socialHandle}>Royal York Property Management</span>
              </a>
              <a href="https://www.facebook.com/p/Royal-York-Property-Management-61560067003999/" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
                <span className={styles.socialName}>Facebook</span>
                <span className={styles.socialHandle}>Royal York Property Management</span>
              </a>
              <a href="https://www.tiktok.com/@royalyork.pm" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
                <span className={styles.socialName}>TikTok</span>
                <span className={styles.socialHandle}>@royalyork.pm</span>
              </a>
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>Media Contact</h2>
            <p>
              For media inquiries, interviews, or press materials, please contact the Foundation.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/contact" className="btn btn-primary">
                Contact Us
              </Link>
              <Link href="/faqs" className="btn btn-secondary">
                View FAQs
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
