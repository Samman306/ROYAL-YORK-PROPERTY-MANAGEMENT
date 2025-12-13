import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Nathan Levinson | Founder of Royal York Property Management & The Nathan Levinson Foundation',
  description: 'Nathan Levinson is the Founder and CEO of Royal York Property Management, managing $11B+ in assets across 7 countries. Learn about his journey from founding Royal York at age 19 to establishing the Nathan Levinson Foundation.',
  keywords: 'Nathan Levinson, Royal York Property Management, Toronto entrepreneur, property management CEO, Nathan Levinson Foundation, Bank of Canada Business Leader Survey, real estate entrepreneur, Canadian business leader',
  openGraph: {
    title: 'Nathan Levinson | Founder of Royal York Property Management',
    description: 'From founding Royal York Property Management at 19 to managing $11B+ in assets across 7 countries. Discover Nathan Levinson\'s entrepreneurial journey.',
    images: ['/images/nathan-levinson-ceo-royal-york-property-management-toronto-skyline.jpg'],
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nathan Levinson | Royal York Property Management Founder',
    description: 'Entrepreneur, philanthropist, and founder of Canada\'s leading property management company.',
    images: ['/images/nathan-levinson-ceo-royal-york-property-management-toronto-skyline.jpg'],
  },
  alternates: {
    canonical: '/nathan-levinson',
  },
};

export default function NathanLevinsonPage() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <span className={styles.overline}>Founder & Philanthropist</span>
          <h1 className={styles.heroTitle}>Nathan Levinson</h1>
          <p className={styles.heroSubtitle}>
            Entrepreneur, visionary leader, and founder of Royal York Property Management
            and the Nathan Levinson Foundation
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
                <strong>Nathan Levinson</strong> founded Royal York Property Management in 2010 at just 19 years old,
                driven by a vision to transform the property management industry through innovation,
                transparency, and exceptional service.
              </p>
              <p>
                Growing up, Nathan witnessed firsthand the challenges property owners faced in finding
                reliable management services. This early exposure to real estate, combined with his
                entrepreneurial spirit, led him to create what would become Canada&apos;s leading
                property management company.
              </p>
              <p>
                Today, under Nathan&apos;s leadership, <strong>Royal York Property Management</strong> manages
                over <strong>$11 billion in assets</strong> and more than <strong>25,000 properties
                across 7 countries</strong> — all achieved through bootstrap funding without any outside investment.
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
                <p>At age 19, Nathan launched Royal York Property Management in Toronto, Ontario with a mission to provide transparent, technology-driven property management services.</p>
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
                <h3>Nathan Levinson Foundation</h3>
                <p>Established the Nathan Levinson Foundation to invest in youth entrepreneurship, education, and community development, giving back to the next generation of leaders.</p>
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
              <span className={styles.statNumber}>14+</span>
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
                Nathan Levinson&apos;s leadership extends beyond Royal York Property Management.
                As a member of the <strong>Bank of Canada&apos;s Business Leader Survey panel</strong>,
                he provides valuable insights on economic trends and the residential rental market.
              </p>
              <p>
                His commitment to community service is equally notable — Nathan serves as a
                <strong> Lieutenant in an Emergency Medical Service</strong>, demonstrating his
                dedication to helping others in times of need.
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
          <h2 className={styles.sectionTitle}>The Nathan Levinson Foundation</h2>
          <div className={styles.goldLine}></div>
          <p className={styles.foundationIntro}>
            Drawing on his own experience as a young entrepreneur, Nathan established the
            Nathan Levinson Foundation to create opportunities for ambitious young people
            through three core pillars:
          </p>

          <div className={styles.pillarsGrid}>
            <div className={styles.pillarCard}>
              <span className={styles.pillarIcon}>🚀</span>
              <h3>Youth Entrepreneurship</h3>
              <p>Startup grants up to $25,000 and 12-month mentorship programs for founders aged 16-25.</p>
            </div>
            <div className={styles.pillarCard}>
              <span className={styles.pillarIcon}>📚</span>
              <h3>Education</h3>
              <p>University scholarships, financial literacy programs, and leadership development courses.</p>
            </div>
            <div className={styles.pillarCard}>
              <span className={styles.pillarIcon}>🏘️</span>
              <h3>Community Development</h3>
              <p>Affordable housing initiatives, local business incubators, and neighborhood revitalization.</p>
            </div>
          </div>

          <div className={styles.ctaWrapper}>
            <Link href="/programs" className={styles.ctaButton}>Explore Foundation Programs</Link>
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

      {/* Contact CTA */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <h2>Connect with Nathan Levinson</h2>
          <p>For media inquiries, speaking engagements, or foundation opportunities</p>
          <div className={styles.contactLinks}>
            <a href="https://ca.linkedin.com/in/nathan-levinson" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              LinkedIn
            </a>
            <a href="mailto:info@nathanlevinsonfoundation.com" className={styles.emailLink}>
              info@nathanlevinsonfoundation.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
