import Link from 'next/link';
import styles from './Programs.module.css';

const programs = [
  {
    id: 'founders-grant',
    title: 'Young Founders Grant',
    subtitle: 'For entrepreneurs aged 16-25',
    description: 'Seed funding ranging from $10,000 to $25,000 for promising young entrepreneurs with innovative business ideas. Recipients also receive 12 months of dedicated mentorship from industry leaders.',
    eligibility: ['Ages 16-25', 'Original business concept', 'Canadian resident or citizen'],
    features: ['$10,000–$25,000 seed funding', '12-month mentorship program', 'Network access & workshops'],
    cta: 'Apply for Grant'
  },
  {
    id: 'scholarship',
    title: 'Future Leaders Scholarship',
    subtitle: 'Merit and need-based support',
    description: 'University scholarships supporting exceptional students pursuing degrees in business, technology, and entrepreneurship. Awards range from $5,000 to $15,000 annually.',
    eligibility: ['High school senior or current university student', 'Minimum 3.5 GPA', 'Demonstrated leadership'],
    features: ['$5,000–$15,000 annually', 'Renewable for up to 4 years', 'Networking opportunities'],
    cta: 'Apply for Scholarship'
  },
  {
    id: 'community-fund',
    title: 'Community Impact Fund',
    subtitle: 'Empowering local organizations',
    description: 'Grants for nonprofit organizations and community groups working to create affordable housing, support local businesses, or improve neighborhood infrastructure.',
    eligibility: ['Registered nonprofit or community organization', 'Clear community benefit', 'Sustainable project plan'],
    features: ['Grants up to $50,000', 'Project-based funding', 'Technical assistance available'],
    cta: 'Apply for Funding'
  },
  {
    id: 'mentorship',
    title: 'Mentorship Network',
    subtitle: 'Connect with business leaders',
    description: 'Our exclusive network connects ambitious young professionals with experienced entrepreneurs, executives, and industry experts for guidance and career development.',
    eligibility: ['Ages 18-30', 'Demonstrated ambition', 'Application and interview required'],
    features: ['1-on-1 mentorship pairing', 'Quarterly networking events', 'Career development resources'],
    cta: 'Join the Network'
  }
];

export default function Programs() {
  return (
    <section className={styles.programs} id="programs">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.overline}>Our Programs</span>
          <h2 className={styles.title}>Pathways to Success</h2>
          <div className={styles.goldLine}></div>
          <p className={styles.subtitle}>
            Explore our programs designed to support entrepreneurs, students,
            and communities at every stage of their journey.
          </p>
        </div>

        <div className={styles.programsGrid}>
          {programs.map((program, index) => (
            <div key={index} className={styles.programCard} id={program.id}>
              <div className={styles.programContent}>
                <div className={styles.programHeader}>
                  <span className={styles.programSubtitle}>{program.subtitle}</span>
                  <h3 className={styles.programTitle}>{program.title}</h3>
                </div>
                <p className={styles.programDescription}>{program.description}</p>

                <div className={styles.programFeatures}>
                  <h4>Program Benefits</h4>
                  <ul>
                    {program.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>
                        <span className={styles.checkmark}>✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.programEligibility}>
                  <h4>Eligibility</h4>
                  <ul>
                    {program.eligibility.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={styles.programFooter}>
                <Link href="/apply" className={styles.programCta}>
                  {program.cta}
                  <span className={styles.arrow}>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
