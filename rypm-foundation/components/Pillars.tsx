import styles from './Pillars.module.css';

const pillars = [
  {
    icon: '🚀',
    title: 'Youth Entrepreneurship',
    description: 'Empowering the next generation of business leaders with the resources and guidance they need to succeed.',
    features: [
      'Startup grants up to $25,000',
      '12-month mentorship programs',
      'Professional network access',
      'Business development workshops'
    ]
  },
  {
    icon: '📚',
    title: 'Education',
    description: 'Investing in knowledge and skill development to create pathways to success for ambitious young people.',
    features: [
      'University scholarships',
      'Vocational training support',
      'Financial literacy programs',
      'Leadership development courses'
    ]
  },
  {
    icon: '🏘️',
    title: 'Community Development',
    description: 'Building stronger communities through strategic investments in housing, infrastructure, and local business.',
    features: [
      'Affordable housing initiatives',
      'Local business incubators',
      'Community facility funding',
      'Neighborhood revitalization'
    ]
  }
];

export default function Pillars() {
  return (
    <section className={styles.pillars} id="pillars">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.overline}>Our Mission</span>
          <h2 className={styles.title}>Three Pillars of Impact</h2>
          <div className={styles.goldLine}></div>
          <p className={styles.subtitle}>
            Through focused investment in entrepreneurship, education, and community,
            we create lasting change for individuals and neighborhoods alike.
          </p>
        </div>

        <div className={styles.grid}>
          {pillars.map((pillar, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardIcon}>{pillar.icon}</div>
              <h3 className={styles.cardTitle}>{pillar.title}</h3>
              <p className={styles.cardDescription}>{pillar.description}</p>
              <ul className={styles.cardFeatures}>
                {pillar.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>
                    <span className={styles.checkmark}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#apply" className={styles.cardLink}>
                Learn More
                <span className={styles.arrow}>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
