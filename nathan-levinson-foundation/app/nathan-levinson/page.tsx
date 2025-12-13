import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Nathan Levinson | Founder & CEO of Royal York Property Management | Entrepreneur & Philanthropist',
  description: 'Nathan Levinson is the Founder, President & CEO of Royal York Property Management, Canada\'s leading property management company managing $11B+ in assets across 7 countries. Learn about Nathan Levinson\'s journey from founding Royal York at 19 to establishing the Nathan Levinson Foundation.',
  keywords: 'Nathan Levinson, Nathan Levinson Royal York, Nathan Levinson Property Management, Royal York Property Management founder, Nathan Levinson CEO, Nathan Levinson Toronto, Nathan Levinson entrepreneur, Nathan Levinson Foundation, Bank of Canada Business Leader, Canadian entrepreneur, real estate entrepreneur Canada, young entrepreneur Canada, Nathan Levinson biography',
  openGraph: {
    title: 'Nathan Levinson | Founder of Royal York Property Management',
    description: 'From founding Royal York Property Management at 19 to managing $11B+ in assets across 7 countries. Discover Nathan Levinson\'s entrepreneurial journey and philanthropic mission.',
    images: ['/images/nathan-levinson-ceo-royal-york-property-management-toronto-skyline.jpg'],
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nathan Levinson | Royal York Property Management Founder & CEO',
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
          <span className={styles.overline}>Entrepreneur • Philanthropist • Visionary Leader</span>
          <h1 className={styles.heroTitle}>Nathan Levinson</h1>
          <p className={styles.heroSubtitle}>
            Founder, President & CEO of Royal York Property Management and the Nathan Levinson Foundation.
            Building tomorrow&apos;s leaders through entrepreneurship, innovation, and giving back.
          </p>
        </div>
      </section>

      {/* Quick Stats */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>19</span>
              <span className={styles.statLabel}>Age When Founded Royal York</span>
            </div>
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
          </div>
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
              <span className={styles.overline}>About Nathan Levinson</span>
              <h2>The Entrepreneurial Journey</h2>
              <div className={styles.goldLine}></div>
              <p>
                <strong>Nathan Levinson</strong> is a Canadian entrepreneur, business leader, and philanthropist
                who founded <strong>Royal York Property Management</strong> in 2010 at the age of 19. What began
                as a vision to transform the property management industry has grown into one of North America&apos;s
                largest and most respected property management companies.
              </p>
              <p>
                Growing up in Toronto, Ontario, Nathan Levinson witnessed firsthand the challenges that property
                owners faced in finding reliable, transparent, and professional management services. This early
                exposure to the real estate industry, combined with his entrepreneurial drive, inspired him to
                create a company that would set new standards for excellence in property management.
              </p>
              <p>
                Today, under Nathan Levinson&apos;s leadership, Royal York Property Management manages over
                <strong> $11 billion in real estate assets</strong> and more than <strong>25,000 properties
                across 7 countries</strong> — all achieved through bootstrap funding without any outside
                investment. This remarkable growth stands as a testament to Nathan Levinson&apos;s vision,
                determination, and commitment to excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Recognition Section */}
      <section className={styles.leadershipSection}>
        <div className={styles.container}>
          <div className={styles.leadershipGrid}>
            <div className={styles.leadershipContent}>
              <span className={styles.overline}>Leadership & Recognition</span>
              <h2>A Voice in Canadian Business</h2>
              <div className={styles.goldLine}></div>
              <p>
                Nathan Levinson&apos;s contributions to the real estate and business community have been
                recognized at the highest levels. He serves as a member of the <strong>Bank of Canada&apos;s
                Business Leader Survey panel</strong>, where he provides valuable insights on economic
                trends, the residential rental market, and business conditions across Canada.
              </p>
              <p>
                This prestigious appointment reflects Nathan Levinson&apos;s deep understanding of the Canadian
                economy and his role as a thought leader in the real estate industry. His perspectives help
                inform monetary policy decisions and provide a window into the health of Canada&apos;s rental
                housing market.
              </p>
              <p>
                Beyond his business achievements, Nathan Levinson demonstrates a strong commitment to community
                service. He serves as a <strong>Lieutenant in an Emergency Medical Service</strong>, reflecting
                his dedication to helping others and giving back to the community that supported his
                entrepreneurial journey.
              </p>
            </div>
            <div className={styles.leadershipImage}>
              <img
                src="/images/nathan-levinson-ceo-royal-york-property-management-toronto-skyline.jpg"
                alt="Nathan Levinson with Toronto skyline"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Business Philosophy Section */}
      <section className={styles.philosophySection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nathan Levinson&apos;s Business Philosophy</h2>
          <div className={styles.goldLine}></div>
          <div className={styles.philosophyGrid}>
            <div className={styles.philosophyCard}>
              <span className={styles.philosophyNumber}>01</span>
              <h3>Innovation First</h3>
              <p>Nathan Levinson believes that technology and innovation are key to transforming traditional industries. Royal York Property Management&apos;s success is built on leveraging cutting-edge technology to deliver superior service and transparency to property owners and tenants.</p>
            </div>
            <div className={styles.philosophyCard}>
              <span className={styles.philosophyNumber}>02</span>
              <h3>Client-Centric Approach</h3>
              <p>From the beginning, Nathan Levinson built Royal York on the principle that clients come first. This client-centric approach has driven the company&apos;s growth and earned the trust of property owners across multiple continents.</p>
            </div>
            <div className={styles.philosophyCard}>
              <span className={styles.philosophyNumber}>03</span>
              <h3>Sustainable Growth</h3>
              <p>Nathan Levinson&apos;s decision to bootstrap Royal York Property Management without outside investment demonstrates his commitment to sustainable, organic growth. This approach has allowed the company to maintain its values while scaling internationally.</p>
            </div>
            <div className={styles.philosophyCard}>
              <span className={styles.philosophyNumber}>04</span>
              <h3>Giving Back</h3>
              <p>Nathan Levinson believes that success comes with responsibility. The establishment of the Nathan Levinson Foundation reflects his commitment to investing in the next generation of entrepreneurs and leaders.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Career Timeline Section */}
      <section className={styles.timelineSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nathan Levinson: Career Milestones</h2>
          <div className={styles.goldLine}></div>

          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2010</span>
              <div className={styles.timelineContent}>
                <h3>Founded Royal York Property Management</h3>
                <p>At just 19 years old, Nathan Levinson launched Royal York Property Management in Toronto, Ontario. With a clear vision to revolutionize the property management industry, he began managing a small portfolio of residential properties with a focus on transparency and exceptional service.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2013</span>
              <div className={styles.timelineContent}>
                <h3>1,000 Properties Milestone</h3>
                <p>Royal York Property Management reached 1,000 properties under management, establishing Nathan Levinson as a rising star in Toronto&apos;s competitive property management market.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2015</span>
              <div className={styles.timelineContent}>
                <h3>National Expansion Across Canada</h3>
                <p>Under Nathan Levinson&apos;s leadership, Royal York expanded operations across Canada, opening offices in Vancouver, Calgary, Montreal, and other major cities to serve property owners nationwide.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2018</span>
              <div className={styles.timelineContent}>
                <h3>$1 Billion Assets Under Management</h3>
                <p>Nathan Levinson celebrated a major milestone as Royal York Property Management surpassed $1 billion in assets under management, solidifying the company&apos;s position as a national leader.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2019</span>
              <div className={styles.timelineContent}>
                <h3>United States Market Entry</h3>
                <p>Nathan Levinson led Royal York&apos;s expansion into the United States, bringing the company&apos;s innovative approach to property management to American markets.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2021</span>
              <div className={styles.timelineContent}>
                <h3>Bank of Canada Recognition</h3>
                <p>Nathan Levinson was invited to join the Bank of Canada&apos;s Business Leader Survey panel, recognizing his expertise and influence in the Canadian business community.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2022</span>
              <div className={styles.timelineContent}>
                <h3>European Expansion</h3>
                <p>Royal York Property Management expanded into European markets including the UK, Germany, France, and the Netherlands, transforming the company into a truly global property management leader.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2023</span>
              <div className={styles.timelineContent}>
                <h3>$11 Billion AUM Achievement</h3>
                <p>Nathan Levinson&apos;s Royal York Property Management reached over $11 billion in assets under management and 25,000+ properties across 7 countries.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2024</span>
              <div className={styles.timelineContent}>
                <h3>Nathan Levinson Foundation Established</h3>
                <p>Nathan Levinson established the Nathan Levinson Foundation to invest in youth entrepreneurship, education, and community development, fulfilling his commitment to give back to future generations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Royal York Section */}
      <section className={styles.companySection}>
        <div className={styles.container}>
          <div className={styles.companyGrid}>
            <div className={styles.companyContent}>
              <span className={styles.overline}>Nathan Levinson&apos;s Company</span>
              <h2>Royal York Property Management</h2>
              <div className={styles.goldLine}></div>
              <p>
                <strong>Royal York Property Management</strong> is Nathan Levinson&apos;s flagship company and
                Canada&apos;s leading property management firm. Founded in Toronto in 2010, the company has grown
                to manage over $11 billion in real estate assets across North America and Europe.
              </p>
              <p>
                Under Nathan Levinson&apos;s leadership, Royal York Property Management has become known for its
                technology-driven approach, transparent pricing, and exceptional client service. The company
                offers comprehensive property management services including tenant placement, rent collection,
                property maintenance, and financial management.
              </p>
              <p>
                Royal York Property Management serves individual property owners, real estate investors, and
                institutional clients with the same commitment to excellence that Nathan Levinson established
                from day one.
              </p>
              <Link href="/royal-york-property-management" className={styles.learnMore}>
                Learn More About Royal York Property Management →
              </Link>
            </div>
            <div className={styles.companyImage}>
              <img
                src="/images/royal-york-property-management-headquarters-lobby.jpg"
                alt="Royal York Property Management Headquarters"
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
            Drawing on his own experience as a young entrepreneur who started with nothing but a vision,
            Nathan Levinson established the <strong>Nathan Levinson Foundation</strong> to create opportunities
            for ambitious young people. The foundation invests in three core pillars:
          </p>

          <div className={styles.pillarsGrid}>
            <div className={styles.pillarCard}>
              <span className={styles.pillarIcon}>🚀</span>
              <h3>Youth Entrepreneurship</h3>
              <p>
                The Young Founders Grant provides startup funding of $10,000 to $25,000 for entrepreneurs
                aged 16-25, along with 12 months of dedicated mentorship from industry leaders. Nathan
                Levinson believes in empowering the next generation of founders with the resources and
                guidance they need to succeed.
              </p>
            </div>
            <div className={styles.pillarCard}>
              <span className={styles.pillarIcon}>📚</span>
              <h3>Education</h3>
              <p>
                The Future Leaders Scholarship provides $5,000 to $15,000 annually for exceptional students
                pursuing degrees in business, technology, and entrepreneurship. Nathan Levinson recognizes
                that education is the foundation for creating tomorrow&apos;s leaders.
              </p>
            </div>
            <div className={styles.pillarCard}>
              <span className={styles.pillarIcon}>🏘️</span>
              <h3>Community Development</h3>
              <p>
                The Community Impact Fund provides grants up to $50,000 for nonprofit organizations working
                on affordable housing, local business development, and neighborhood revitalization. Nathan
                Levinson is committed to strengthening communities across Canada and beyond.
              </p>
            </div>
          </div>

          <div className={styles.ctaWrapper}>
            <Link href="/programs" className={styles.ctaButton}>Explore Foundation Programs</Link>
            <Link href="/apply" className={styles.ctaButtonSecondary}>Apply for Funding</Link>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className={styles.quoteSection}>
        <div className={styles.container}>
          <blockquote className={styles.featuredQuote}>
            <span className={styles.quoteIcon}>&ldquo;</span>
            <p>
              Someone believed in me when I was 19 years old with nothing but a vision and determination.
              The Nathan Levinson Foundation is how I pay that forward — by investing in the next generation
              of entrepreneurs, students, and community leaders who have the drive to build something meaningful.
            </p>
            <cite>— Nathan Levinson</cite>
          </blockquote>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions About Nathan Levinson</h2>
          <div className={styles.goldLine}></div>
          <div className={styles.faqGrid}>
            <div className={styles.faqItem}>
              <h3>Who is Nathan Levinson?</h3>
              <p>Nathan Levinson is a Canadian entrepreneur, business leader, and philanthropist. He is the Founder, President, and CEO of Royal York Property Management, Canada&apos;s leading property management company, and the founder of the Nathan Levinson Foundation.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>When did Nathan Levinson found Royal York Property Management?</h3>
              <p>Nathan Levinson founded Royal York Property Management in 2010 in Toronto, Ontario, when he was just 19 years old. The company has since grown to manage over $11 billion in assets across 7 countries.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>What is Nathan Levinson&apos;s role at the Bank of Canada?</h3>
              <p>Nathan Levinson serves as a member of the Bank of Canada&apos;s Business Leader Survey panel, where he provides insights on economic trends and the residential rental real estate market to help inform monetary policy decisions.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>What is the Nathan Levinson Foundation?</h3>
              <p>The Nathan Levinson Foundation is a philanthropic organization established by Nathan Levinson to invest in youth entrepreneurship, education, and community development. It offers grants, scholarships, and mentorship programs for young people and communities.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>How many properties does Nathan Levinson manage?</h3>
              <p>Through Royal York Property Management, Nathan Levinson oversees the management of over 25,000 properties with more than $11 billion in assets under management across Canada, the United States, and Europe.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>How can I contact Nathan Levinson?</h3>
              <p>For media inquiries, speaking engagements, or foundation-related opportunities, you can reach Nathan Levinson through the Nathan Levinson Foundation at info@nathanlevinsonfoundation.com or connect on LinkedIn.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className={styles.gallerySection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nathan Levinson Gallery</h2>
          <div className={styles.goldLine}></div>
          <div className={styles.gallery}>
            <div className={styles.galleryItem}>
              <img src="/images/nathan-levinson-royal-york-property-management-office-smiling.jpg" alt="Nathan Levinson in his Royal York Property Management office" />
            </div>
            <div className={styles.galleryItem}>
              <img src="/images/nathan-levinson-royal-york-property-management-downtown-towers.jpg" alt="Nathan Levinson in Toronto financial district" />
            </div>
            <div className={styles.galleryItem}>
              <img src="/images/nathan-levinson-royal-york-property-management-blue-suit-smiling.jpg" alt="Nathan Levinson portrait" />
            </div>
            <div className={styles.galleryItem}>
              <img src="/images/nathan-levinson-royal-york-property-management-city-walk.jpg" alt="Nathan Levinson walking in downtown Toronto" />
            </div>
            <div className={styles.galleryItem}>
              <img src="/images/nathan-levinson-royal-york-property-management-business-portrait.jpg" alt="Nathan Levinson professional portrait" />
            </div>
            <div className={styles.galleryItem}>
              <img src="/images/nathan-levinson-royal-york-property-management-smiling.jpg" alt="Nathan Levinson smiling" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <h2>Connect with Nathan Levinson</h2>
          <p>For media inquiries, speaking engagements, partnership opportunities, or foundation-related matters</p>
          <div className={styles.contactLinks}>
            <a href="https://ca.linkedin.com/in/nathan-levinson" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <span>LinkedIn</span>
            </a>
            <a href="https://x.com/RoyalYorkPM" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <span>X (Twitter)</span>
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
