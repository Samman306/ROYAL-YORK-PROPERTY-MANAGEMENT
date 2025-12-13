import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Royal York Property Management | Canada\'s #1 Property Management Company | Founded by Nathan Levinson',
  description: 'Royal York Property Management is Canada\'s leading property management company, founded by Nathan Levinson in 2010. Managing $11B+ in assets, 25,000+ properties across 7 countries. Full-service property management in Toronto, Ontario, and worldwide.',
  keywords: 'Royal York Property Management, RYPM, Nathan Levinson, property management Toronto, property management Canada, property management company, rental property management, real estate management, property management services, landlord services, tenant placement, rent collection, property maintenance, Royal York PM, property management Ontario, best property management company Canada, property management near me',
  openGraph: {
    title: 'Royal York Property Management | Founded by Nathan Levinson | $11B+ AUM',
    description: 'Canada\'s #1 property management company. Managing $11B+ in assets and 25,000+ properties across 7 countries. Founded by Nathan Levinson in 2010.',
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
          <span className={styles.overline}>Canada&apos;s #1 Property Management Company</span>
          <h1 className={styles.heroTitle}>Royal York Property Management</h1>
          <p className={styles.heroSubtitle}>
            Founded by Nathan Levinson in 2010, Royal York Property Management has grown from a Toronto startup
            to an international leader managing over $11 billion in real estate assets across 7 countries.
          </p>
        </div>
      </section>

      {/* Key Stats Banner */}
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
            <div className={styles.statCard}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>Bootstrapped</span>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story Section */}
      <section className={styles.storySection}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div className={styles.storyContent}>
              <span className={styles.overline}>Our Story</span>
              <h2>From Vision to Industry Leader</h2>
              <div className={styles.goldLine}></div>
              <p>
                In 2010, <strong>Nathan Levinson</strong> founded <strong>Royal York Property Management</strong> in
                Toronto, Ontario at just 19 years old. What began as a small operation driven by a passion for
                real estate and a commitment to exceptional service has grown into Canada&apos;s leading property
                management company.
              </p>
              <p>
                Royal York Property Management was built on the principles of transparency, innovation, and
                putting clients first. Nathan witnessed firsthand the challenges property owners faced with
                unreliable management services, and he set out to create a company that would set a new
                standard in the property management industry.
              </p>
              <p>
                Today, Royal York Property Management manages over <strong>$11 billion in assets</strong> and more than
                <strong> 25,000 properties across 7 countries</strong>, all achieved through bootstrap funding without
                any outside investment — a testament to Nathan Levinson&apos;s vision and the company&apos;s
                commitment to excellence.
              </p>
              <p>
                The company&apos;s rapid growth and success have made it a model for property management companies
                worldwide, demonstrating that exceptional service, technological innovation, and client-first
                values can drive sustainable business success.
              </p>
            </div>
            <div className={styles.storyImage}>
              <img
                src="/images/royal-york-property-management-headquarters-lobby.jpg"
                alt="Royal York Property Management Headquarters in Toronto"
              />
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
              <p className={styles.founderTitle}>Founder, President & CEO of Royal York Property Management</p>
              <p>
                <strong>Nathan Levinson</strong>&apos;s entrepreneurial journey began at age 19 when he founded
                Royal York Property Management. His vision for a more transparent, technology-driven approach
                to property management has transformed the industry and established new standards for
                service excellence.
              </p>
              <p>
                Under Nathan Levinson&apos;s leadership, Royal York Property Management has expanded from a
                Toronto-based startup to an international company operating across North America and Europe.
                His contributions to the real estate industry have been recognized by his appointment to the
                <strong> Bank of Canada&apos;s Business Leader Survey panel</strong>, where he provides insights
                on the residential rental market.
              </p>
              <p>
                Nathan Levinson&apos;s commitment to giving back led to the establishment of the
                <strong> Nathan Levinson Foundation</strong>, which invests in youth entrepreneurship,
                education, and community development.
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
          <h2 className={styles.sectionTitle}>Comprehensive Property Management Services</h2>
          <div className={styles.goldLine}></div>
          <p className={styles.servicesIntro}>
            Royal York Property Management offers a full suite of property management services designed to
            maximize returns for property owners while providing exceptional experiences for tenants. Our
            technology-driven approach ensures efficiency, transparency, and peace of mind.
          </p>

          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <h3>Tenant Placement & Screening</h3>
              <p>
                Professional marketing on 100+ platforms, comprehensive background checks, credit verification,
                employment confirmation, and reference checks. Royal York Property Management places qualified
                tenants quickly to minimize vacancy periods.
              </p>
            </div>
            <div className={styles.serviceCard}>
              <h3>Rent Collection & Financial Management</h3>
              <p>
                Automated rent collection with online payment options, detailed monthly financial statements,
                year-end tax documentation, and transparent accounting. Property owners have 24/7 access to
                their financial dashboards.
              </p>
            </div>
            <div className={styles.serviceCard}>
              <h3>Property Maintenance & Repairs</h3>
              <p>
                24/7 emergency maintenance coordination, preventive maintenance programs, vetted contractor
                networks, and regular property inspections. Royal York Property Management protects your
                investment with proactive care.
              </p>
            </div>
            <div className={styles.serviceCard}>
              <h3>Legal Compliance & Eviction Services</h3>
              <p>
                Expert guidance on landlord-tenant laws, lease preparation and renewals, regulatory compliance,
                and professional eviction services when necessary. Stay protected with Royal York Property
                Management&apos;s legal expertise.
              </p>
            </div>
            <div className={styles.serviceCard}>
              <h3>Property Inspections & Reporting</h3>
              <p>
                Move-in/move-out inspections with photo documentation, quarterly property assessments,
                detailed condition reports, and recommendations for value-enhancing improvements.
              </p>
            </div>
            <div className={styles.serviceCard}>
              <h3>Leasing & Marketing</h3>
              <p>
                Professional photography, virtual tours, targeted digital marketing, competitive market
                analysis, and strategic pricing to attract quality tenants and maximize rental income
                for property owners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Markets Served Section */}
      <section className={styles.marketsSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Areas We Serve</h2>
          <div className={styles.goldLine}></div>
          <p className={styles.marketsIntro}>
            Royal York Property Management operates across North America and Europe with 40+ locations.
            Our local expertise combined with global resources ensures exceptional service wherever your
            properties are located.
          </p>
          <div className={styles.marketsGrid}>
            <div className={styles.marketRegion}>
              <h3>Canada</h3>
              <ul>
                <li><strong>Toronto, Ontario</strong> <span className={styles.hqBadge}>North American HQ</span><br /><span className={styles.address}>311 Bowes Road, Suite B4, Vaughan</span></li>
                <li>Vancouver, British Columbia</li>
                <li>Calgary, Alberta</li>
                <li>Ottawa, Ontario</li>
                <li>Montreal, Quebec</li>
                <li>Edmonton, Alberta</li>
              </ul>
              <p className={styles.locationCount}>40+ locations across North America</p>
            </div>
            <div className={styles.marketRegion}>
              <h3>United States</h3>
              <ul>
                <li><strong>Fort Lauderdale, Florida</strong> <span className={styles.hqBadge}>US Headquarters</span></li>
                <li>Miami, Florida</li>
                <li>Orlando, Florida</li>
                <li>Tampa, Florida</li>
              </ul>
            </div>
            <div className={styles.marketRegion}>
              <h3>International <span className={styles.countryCount}>(7 Countries)</span></h3>
              <ul>
                <li>Canada</li>
                <li>United States</li>
                <li><strong>Albania</strong> <span className={styles.hqBadge}>European HQ — Tirana</span></li>
                <li>Kosovo</li>
                <li>Germany</li>
                <li>Netherlands</li>
                <li>Poland</li>
              </ul>
            </div>
            <div className={styles.marketRegion}>
              <h3>Planned Expansion</h3>
              <ul>
                <li>10 new Canadian offices</li>
                <li>5 new European offices</li>
              </ul>
              <p className={styles.expansionDetails}>Expanding in Germany, Portugal & Netherlands</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className={styles.technologySection}>
        <div className={styles.container}>
          <div className={styles.techGrid}>
            <div className={styles.techContent}>
              <span className={styles.overline}>Innovation</span>
              <h2>Technology-Driven Property Management</h2>
              <div className={styles.goldLine}></div>
              <p>
                Royal York Property Management leverages cutting-edge technology to deliver superior service
                and transparency. Our proprietary platform provides property owners and tenants with
                real-time access to information and streamlined communication.
              </p>
              <ul className={styles.techFeatures}>
                <li><strong>Owner Portal:</strong> 24/7 access to financial statements, maintenance requests, and property reports</li>
                <li><strong>Tenant Portal:</strong> Online rent payments, maintenance requests, and document access</li>
                <li><strong>Smart Marketing:</strong> AI-powered listing optimization across 100+ platforms</li>
                <li><strong>Automated Screening:</strong> Instant background, credit, and employment verification</li>
                <li><strong>Predictive Maintenance:</strong> Data-driven maintenance scheduling to prevent costly repairs</li>
                <li><strong>Real-Time Reporting:</strong> Instant notifications and comprehensive analytics dashboards</li>
              </ul>
            </div>
            <div className={styles.techImage}>
              <img
                src="/images/royal-york-property-management-office-city-names-wall.jpg"
                alt="Royal York Property Management global operations"
              />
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
            Royal York Property Management is powered by a team of over 500 dedicated professionals committed
            to delivering exceptional service. Our diverse team brings expertise in real estate, finance,
            technology, legal compliance, and customer service to every property we manage. With specialists
            in every market we serve, property owners benefit from local knowledge backed by global resources.
          </p>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className={styles.whyChooseSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Why Choose Royal York Property Management</h2>
          <div className={styles.goldLine}></div>
          <div className={styles.reasonsGrid}>
            <div className={styles.reasonCard}>
              <span className={styles.reasonNumber}>01</span>
              <h3>Industry-Leading Experience</h3>
              <p>With over 14 years of experience and 25,000+ properties managed, Royal York Property Management has the expertise to handle any property management challenge.</p>
            </div>
            <div className={styles.reasonCard}>
              <span className={styles.reasonNumber}>02</span>
              <h3>Transparent Pricing</h3>
              <p>No hidden fees or surprise charges. Royal York Property Management provides clear, competitive pricing so you know exactly what to expect.</p>
            </div>
            <div className={styles.reasonCard}>
              <span className={styles.reasonNumber}>03</span>
              <h3>Technology-First Approach</h3>
              <p>Our proprietary platform provides 24/7 access to property information, financial reports, and direct communication with your property manager.</p>
            </div>
            <div className={styles.reasonCard}>
              <span className={styles.reasonNumber}>04</span>
              <h3>Proven Results</h3>
              <p>Lower vacancy rates, faster tenant placement, and higher rental yields. Royal York Property Management delivers measurable results for property owners.</p>
            </div>
            <div className={styles.reasonCard}>
              <span className={styles.reasonNumber}>05</span>
              <h3>Local Expertise, Global Reach</h3>
              <p>Whether you own one property or a portfolio spanning multiple countries, Royal York Property Management provides consistent, high-quality service.</p>
            </div>
            <div className={styles.reasonCard}>
              <span className={styles.reasonNumber}>06</span>
              <h3>Dedicated Support</h3>
              <p>Every property owner is assigned a dedicated property manager who serves as a single point of contact for all questions and concerns.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions About Royal York Property Management</h2>
          <div className={styles.goldLine}></div>
          <div className={styles.faqGrid}>
            <div className={styles.faqItem}>
              <h3>What is Royal York Property Management?</h3>
              <p>Royal York Property Management is Canada&apos;s leading property management company, founded by Nathan Levinson in 2010. We provide comprehensive property management services for residential and commercial property owners, managing over $11 billion in assets across 7 countries.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Who founded Royal York Property Management?</h3>
              <p>Royal York Property Management was founded by Nathan Levinson in 2010 when he was just 19 years old. Under his leadership, the company has grown from a Toronto startup to an international property management leader with operations in 7 countries.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Where does Royal York Property Management operate?</h3>
              <p>Royal York Property Management operates across Canada (including Toronto, Vancouver, Calgary, and Montreal), the United States, and international markets in Europe including the UK, Germany, France, and more.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>What services does Royal York Property Management provide?</h3>
              <p>Royal York Property Management offers comprehensive services including tenant placement, rent collection, property maintenance, financial management, legal compliance, property inspections, and leasing services for residential and commercial properties.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>How many properties does Royal York Property Management manage?</h3>
              <p>Royal York Property Management manages over 25,000 properties with more than $11 billion in assets under management, making it one of the largest property management companies in North America.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>How can I contact Royal York Property Management?</h3>
              <p>You can visit the official Royal York Property Management website at royalyorkpropertymanagement.ca or contact Nathan Levinson through the Nathan Levinson Foundation for speaking engagements and partnership opportunities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className={styles.timelineSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Royal York Property Management: A History of Growth</h2>
          <div className={styles.goldLine}></div>
          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2010</span>
              <div className={styles.timelineContent}>
                <h3>Company Founded</h3>
                <p>Nathan Levinson founds Royal York Property Management in Toronto, Ontario at age 19, beginning with a small portfolio of residential properties.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2013</span>
              <div className={styles.timelineContent}>
                <h3>1,000 Properties Milestone</h3>
                <p>Royal York Property Management reaches 1,000 properties under management, establishing itself as a significant player in the Toronto property management market.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2015</span>
              <div className={styles.timelineContent}>
                <h3>National Expansion</h3>
                <p>The company expands operations across Canada, opening offices in Vancouver, Calgary, and other major Canadian cities.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2018</span>
              <div className={styles.timelineContent}>
                <h3>$1 Billion AUM</h3>
                <p>Royal York Property Management surpasses $1 billion in assets under management, a major milestone in the company&apos;s growth trajectory.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2019</span>
              <div className={styles.timelineContent}>
                <h3>U.S. Market Entry</h3>
                <p>Royal York Property Management expands into the United States, beginning operations in major American markets.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2021</span>
              <div className={styles.timelineContent}>
                <h3>European Expansion</h3>
                <p>The company enters European markets including the UK, Germany, and France, becoming a truly international property management company.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2023</span>
              <div className={styles.timelineContent}>
                <h3>$11 Billion AUM</h3>
                <p>Royal York Property Management manages over $11 billion in assets and 25,000+ properties across 7 countries, cementing its position as an industry leader.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span className={styles.year}>2024</span>
              <div className={styles.timelineContent}>
                <h3>Nathan Levinson Foundation</h3>
                <p>Nathan Levinson establishes the Nathan Levinson Foundation to give back through youth entrepreneurship, education, and community development programs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Foundation Connection */}
      <section className={styles.foundationSection}>
        <div className={styles.container}>
          <div className={styles.foundationContent}>
            <h2>Giving Back: The Nathan Levinson Foundation</h2>
            <p>
              The success of Royal York Property Management has enabled founder Nathan Levinson to give back
              through the establishment of the <strong>Nathan Levinson Foundation</strong>. Inspired by his own
              journey as a young entrepreneur, Nathan created the foundation to invest in youth entrepreneurship,
              education, and community development — helping the next generation of leaders achieve their potential.
            </p>
            <p>
              The foundation offers grants up to $25,000 for young entrepreneurs, university scholarships,
              and community development funding. It represents Nathan Levinson&apos;s commitment to using the
              success of Royal York Property Management to create positive change in communities.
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
          <p>Learn more about property management services or explore partnership opportunities with Canada&apos;s leading property management company.</p>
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
