import Link from 'next/link';
import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.imageWrapper}>
            <div className={styles.imageContainer}>
              <div className={styles.goldBorder}></div>
              <img
                src="/images/nathan-levinson-founder-royal-york-property-management-executive.jpg"
                alt="Nathan Levinson, Founder of Royal York Property Management and the Nathan Levinson Foundation, in his Toronto office"
                className={styles.founderImage}
              />
            </div>
          </div>

          <div className={styles.content}>
            <span className={styles.overline}>About the Founder</span>
            <h2 className={styles.title}>A Vision Born from Experience</h2>
            <div className={styles.goldLine}></div>

            <div className={styles.story}>
              <p>
                At 19 years old, Nathan Levinson founded Royal York Property Management
                with a bold vision: to transform the property management industry through
                innovation, transparency, and exceptional service.
              </p>
              <p>
                Today, Royal York manages over <strong>$11 billion in assets</strong> and
                more than <strong>25,000 properties across 7 countries</strong> — all achieved
                through bootstrap funding and unwavering determination. Nathan&apos;s journey
                from young entrepreneur to industry leader has shaped his deep commitment
                to empowering the next generation.
              </p>
              <p>
                As a member of the <strong>Bank of Canada&apos;s Business Leader Survey panel</strong>,
                Nathan brings the same strategic insight and passion for excellence to the
                Foundation&apos;s mission of creating opportunities for ambitious young people.
              </p>
            </div>

            <blockquote className={styles.quote}>
              <span className={styles.quoteIcon}>&ldquo;</span>
              <p>
                Someone believed in me when I was 19. This foundation is how I pay that forward.
              </p>
              <cite>— Nathan Levinson</cite>
            </blockquote>

            <div className={styles.credentials}>
              <div className={styles.credential}>
                <span className={styles.credentialNumber}>2010</span>
                <span className={styles.credentialLabel}>Founded Royal York</span>
              </div>
              <div className={styles.credential}>
                <span className={styles.credentialNumber}>$11B+</span>
                <span className={styles.credentialLabel}>Assets Under Management</span>
              </div>
              <div className={styles.credential}>
                <span className={styles.credentialNumber}>7</span>
                <span className={styles.credentialLabel}>Countries</span>
              </div>
            </div>

            <div className={styles.links}>
              <Link href="/nathan-levinson" className={styles.learnMore}>
                Read Full Story
                <span className={styles.arrow}>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
