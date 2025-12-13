import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Royal York Property Management Foundation | Careers, Scholarships & Community Impact',
  description: 'The Royal York Property Management Foundation supports career development, scholarships, education, and community initiatives. Established by Nathan Levinson, Founder of Royal York Property Management—Ontario\'s largest residential property management company managing 25,000+ properties.',
  keywords: 'Royal York Property Management Foundation, Nathan Levinson, Royal York Property Management, scholarships, career development, community initiatives, property management careers, Ontario',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Royal York Property Management Foundation | Careers, Scholarships & Community Impact',
    description: 'Supporting career development, scholarships, and community initiatives in housing and real estate.',
    url: 'https://rypmfoundation.ca',
    images: ['/images/royal-york-property-management-team-collaboration.jpg'],
  },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        {/* Hero Section with Background Image */}
        <section className={styles.hero}>
          <div className={styles.heroBackground}>
            <Image
              src="/images/royal-york-property-management-team-collaboration.jpg"
              alt="Royal York Property Management team collaboration"
              fill
              priority
              style={{ objectFit: 'cover' }}
            />
            <div className={styles.heroOverlay}></div>
          </div>
          <div className={styles.heroContent}>
            <span className={styles.overline}>Royal York Property Management Foundation</span>
            <h1>Creating Pathways for Careers, Education, and Community Impact</h1>
            <p className={styles.heroSubtitle}>
              A philanthropic initiative dedicated to scholarships, workforce development, and community programs that create economic mobility in housing and real estate.
            </p>
            <div className={styles.heroCta}>
              <Link href="/about" className="btn btn-primary">
                About the Foundation
              </Link>
              <Link href="/scholarships-and-education" className="btn btn-white">
                Explore Scholarships
              </Link>
            </div>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.statNumber}>25,000+</span>
              <span className={styles.statLabel}>Properties Managed by RYPM</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.statNumber}>$11B+</span>
              <span className={styles.statLabel}>Assets Under Management</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.statNumber}>40+</span>
              <span className={styles.statLabel}>Locations Across North America</span>
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className={styles.trustBar}>
          <div className={styles.container}>
            <div className={styles.trustContent}>
              <span>Rated Top Property Management Company in Ontario</span>
              <span className={styles.trustDivider}>•</span>
              <span>Trusted by 25,000+ Property Owners</span>
              <span className={styles.trustDivider}>•</span>
              <span>15+ Years of Excellence</span>
            </div>
          </div>
        </section>

        {/* About Section with Nathan Image */}
        <section className={styles.about}>
          <div className={styles.container}>
            <div className={styles.aboutGrid}>
              <div className={styles.aboutImage}>
                <Image
                  src="/images/nathan-levinson-founder-royal-york-property-management-executive.jpg"
                  alt="Nathan Levinson, Founder and CEO of Royal York Property Management"
                  width={500}
                  height={600}
                  style={{ objectFit: 'cover', width: '100%', height: 'auto' }}
                />
              </div>
              <div className={styles.aboutContent}>
                <span className={styles.overline}>About the Foundation</span>
                <h2>Established by Nathan Levinson</h2>
                <p>
                  The Royal York Property Management Foundation was established by <strong>Nathan Levinson</strong>, Founder and CEO of <Link href="/royal-york-property-management">Royal York Property Management</Link>—Ontario&apos;s largest residential property management company.
                </p>
                <p>
                  Since founding Royal York Property Management in 2010 at age 19, Nathan has grown the company to manage over 25,000 properties with assets exceeding $11 billion across 7 countries.
                </p>
                <blockquote className={styles.quote}>
                  &ldquo;Someone believed in me when I was 19. This foundation is how I pay that forward.&rdquo;
                  <cite>— Nathan Levinson</cite>
                </blockquote>
                <Link href="/nathan-levinson" className="btn btn-secondary">
                  Meet Nathan Levinson
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Team Image Banner */}
        <section className={styles.teamBanner}>
          <div className={styles.teamBannerImage}>
            <Image
              src="/images/royal-york-property-management-boardroom-meeting-team.jpg"
              alt="Royal York Property Management leadership team in boardroom meeting"
              fill
              style={{ objectFit: 'cover' }}
            />
            <div className={styles.teamBannerOverlay}></div>
          </div>
          <div className={styles.teamBannerContent}>
            <h2>Building Tomorrow&apos;s Leaders Today</h2>
            <p>Our Foundation invests in people who will shape the future of housing and real estate.</p>
          </div>
        </section>

        {/* Mission Pillars */}
        <section className={styles.pillars}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Our Mission</span>
              <h2>Four Pillars of Community Impact</h2>
              <p>
                Creating pathways for economic mobility and community development through focused initiatives.
              </p>
            </div>
            <div className={styles.pillarsGrid}>
              <Link href="/scholarships-and-education" className={styles.pillarCard}>
                <div className={styles.pillarIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                  </svg>
                </div>
                <h3>Scholarships & Education</h3>
                <p>
                  Financial support for students pursuing careers in real estate, property management, business, and trades.
                </p>
                <span className={styles.pillarLink}>Learn More →</span>
              </Link>
              <Link href="/careers-training-and-mentorship" className={styles.pillarCard}>
                <div className={styles.pillarIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
                  </svg>
                </div>
                <h3>Careers & Training</h3>
                <p>
                  Building pathways from entry-level positions to leadership roles through professional development.
                </p>
                <span className={styles.pillarLink}>Learn More →</span>
              </Link>
              <Link href="/community-initiatives" className={styles.pillarCard}>
                <div className={styles.pillarIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                </div>
                <h3>Community Initiatives</h3>
                <p>
                  Supporting housing stability, neighborhood development, and community well-being programs.
                </p>
                <span className={styles.pillarLink}>Learn More →</span>
              </Link>
              <Link href="/careers-training-and-mentorship#mentorship" className={styles.pillarCard}>
                <div className={styles.pillarIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                  </svg>
                </div>
                <h3>Mentorship & Leadership</h3>
                <p>
                  Connecting emerging professionals with experienced leaders in real estate and business.
                </p>
                <span className={styles.pillarLink}>Learn More →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Team Gallery */}
        <section className={styles.gallery}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Our Team</span>
              <h2>The People Behind Royal York</h2>
              <p>A diverse team of professionals committed to excellence in property management.</p>
            </div>
            <div className={styles.galleryGrid}>
              <div className={styles.galleryItem}>
                <Image
                  src="/images/royal-york-property-management-diverse-team.jpg"
                  alt="Royal York Property Management diverse team"
                  width={400}
                  height={300}
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </div>
              <div className={styles.galleryItem}>
                <Image
                  src="/images/royal-york-property-management-headquarters-lobby.jpg"
                  alt="Royal York Property Management headquarters lobby"
                  width={400}
                  height={300}
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </div>
              <div className={styles.galleryItem}>
                <Image
                  src="/images/royal-york-property-management-team-celebration.jpg"
                  alt="Royal York Property Management team celebration"
                  width={400}
                  height={300}
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </div>
              <div className={styles.galleryItem}>
                <Image
                  src="/images/royal-york-property-management-office-city-names-wall.jpg"
                  alt="Royal York Property Management office with city names wall"
                  width={400}
                  height={300}
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className={styles.impact}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Foundation Impact</span>
              <h2>Royal York Property Management&apos;s Legacy</h2>
              <p>15+ years of operational excellence and community engagement.</p>
            </div>
            <div className={styles.impactGrid}>
              <div className={styles.impactCard}>
                <span className={styles.impactNumber}>2010</span>
                <span className={styles.impactLabel}>Year Founded</span>
              </div>
              <div className={styles.impactCard}>
                <span className={styles.impactNumber}>20+</span>
                <span className={styles.impactLabel}>Languages Supported</span>
              </div>
              <div className={styles.impactCard}>
                <span className={styles.impactNumber}>7</span>
                <span className={styles.impactLabel}>Countries</span>
              </div>
              <div className={styles.impactCard}>
                <span className={styles.impactNumber}>1000s</span>
                <span className={styles.impactLabel}>Professionals</span>
              </div>
            </div>
          </div>
        </section>

        {/* Royal York Connection */}
        <section className={styles.connection}>
          <div className={styles.container}>
            <div className={styles.connectionGrid}>
              <div className={styles.connectionContent}>
                <span className={styles.overline}>Supported by Royal York Property Management</span>
                <h2>Ontario&apos;s Largest Residential Property Management Company</h2>
                <p>
                  <Link href="/royal-york-property-management">Royal York Property Management</Link> manages investment properties with exceptional care across 40+ locations in North America, prioritizing the needs of property owners and tenants.
                </p>
                <p>
                  Founded in 2010 by <Link href="/nathan-levinson">Nathan Levinson</Link>, the company has grown into Ontario&apos;s largest residential property management firm, overseeing assets valued at more than $11 billion.
                </p>
                <div className={styles.connectionLinks}>
                  <Link href="/royal-york-property-management" className="btn btn-primary">
                    Learn About RYPM
                  </Link>
                  <Link href="/faqs" className="btn btn-secondary">
                    FAQs
                  </Link>
                </div>
              </div>
              <div className={styles.connectionImage}>
                <Image
                  src="/images/nathan-levinson-ceo-royal-york-property-management-toronto-skyline.jpg"
                  alt="Nathan Levinson with Toronto skyline"
                  width={600}
                  height={450}
                  style={{ objectFit: 'cover', width: '100%', height: 'auto', borderRadius: '12px' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.cta}>
          <div className={styles.ctaBackground}>
            <Image
              src="/images/nathan-levinson-royal-york-property-management-downtown-towers.jpg"
              alt="Toronto downtown towers"
              fill
              style={{ objectFit: 'cover' }}
            />
            <div className={styles.ctaOverlay}></div>
          </div>
          <div className={styles.container}>
            <div className={styles.ctaContent}>
              <h2>Get Involved with the Foundation</h2>
              <p>
                Whether you&apos;re interested in scholarships, career opportunities, or community partnerships, we welcome your involvement.
              </p>
              <div className={styles.ctaButtons}>
                <Link href="/contact" className="btn btn-primary">
                  Contact the Foundation
                </Link>
                <Link href="/scholarships-and-education" className="btn btn-white">
                  Apply for Scholarships
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
