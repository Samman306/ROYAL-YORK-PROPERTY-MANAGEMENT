import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Community Initiatives | Royal York Property Management Foundation',
  description: 'The Royal York Property Management Foundation invests in local and international community programs supporting housing stability, neighborhood development, and economic opportunity.',
  keywords: 'Royal York Property Management community, community initiatives, housing stability, neighborhood development, Royal York Property Management Foundation, community investment',
  alternates: {
    canonical: '/community-initiatives',
  },
  openGraph: {
    title: 'Community Initiatives | Royal York Property Management Foundation',
    description: 'Investing in community programs supporting housing stability and economic opportunity.',
    url: 'https://rypmfoundation.ca/community-initiatives',
  },
};

export default function CommunityInitiativesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.overline}>Community Initiatives</span>
            <h1>Investing in Communities</h1>
            <p className={styles.heroSubtitle}>
              The Foundation supports local and international programs that promote housing stability, neighborhood development, and economic opportunity.
            </p>
          </div>
        </section>

        <section className={styles.overview}>
          <div className={styles.container}>
            <div className={styles.overviewContent}>
              <h2>Community Investment Philosophy</h2>
              <p>
                The Royal York Property Management Foundation believes that strong communities are built through sustained investment in housing stability, education, and economic opportunity. The Foundation partners with organizations aligned with its mission to extend its impact beyond what it could achieve alone.
              </p>
              <p>
                Community initiatives are informed by <Link href="/royal-york-property-management">Royal York Property Management</Link>&apos;s presence in communities across 40+ locations—giving the Foundation direct insight into local needs and opportunities.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.focus}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.overline}>Focus Areas</span>
              <h2>Where We Invest</h2>
            </div>
            <div className={styles.focusGrid}>
              <div className={styles.focusCard}>
                <h3>Housing Stability</h3>
                <p>Supporting programs that help individuals and families achieve stable, affordable housing—the foundation for economic security and community participation.</p>
              </div>
              <div className={styles.focusCard}>
                <h3>Neighborhood Development</h3>
                <p>Investing in initiatives that strengthen neighborhoods through infrastructure improvement, community spaces, and local economic development.</p>
              </div>
              <div className={styles.focusCard}>
                <h3>Economic Opportunity</h3>
                <p>Supporting programs that create pathways to employment, entrepreneurship, and financial security in underserved communities.</p>
              </div>
              <div className={styles.focusCard}>
                <h3>Youth Development</h3>
                <p>Investing in programs that prepare young people for successful futures through education, mentorship, and skill development.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.approach}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2>Our Approach</h2>
            </div>
            <div className={styles.approachGrid}>
              <div className={styles.approachCard}>
                <h3>Long-Term Partnerships</h3>
                <p>The Foundation prioritizes sustained relationships with community organizations over one-time contributions, enabling deeper impact over time.</p>
              </div>
              <div className={styles.approachCard}>
                <h3>Local & International</h3>
                <p>Community investment extends from local neighborhoods in Ontario to international initiatives aligned with the Foundation&apos;s mission.</p>
              </div>
              <div className={styles.approachCard}>
                <h3>Mission Alignment</h3>
                <p>Partnerships focus on organizations whose work supports housing, education, career development, and economic mobility.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.connection}>
          <div className={styles.container}>
            <div className={styles.connectionContent}>
              <span className={styles.overline}>Supported by</span>
              <h2>Royal York Property Management&apos;s Community Presence</h2>
              <p>
                <Link href="/royal-york-property-management">Royal York Property Management</Link> operates across 40+ locations, serving property owners and tenants in diverse communities. This presence informs the Foundation&apos;s understanding of community needs and opportunities for impact.
              </p>
              <div className={styles.connectionStats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>40+</span>
                  <span className={styles.statLabel}>Locations Served</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>25,000+</span>
                  <span className={styles.statLabel}>Properties Managed</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>20+</span>
                  <span className={styles.statLabel}>Languages Supported</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>Partner with the Foundation</h2>
            <p>
              If your organization&apos;s mission aligns with ours, we welcome the opportunity to explore partnership opportunities.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/contact" className="btn btn-primary">
                Contact Us
              </Link>
              <Link href="/about" className="btn btn-secondary-white">
                Learn About Our Mission
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
