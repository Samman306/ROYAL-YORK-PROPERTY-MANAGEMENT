import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.backgroundOverlay}></div>
      <div className={styles.noiseOverlay}></div>

      <div className={styles.content}>
        <div className={styles.goldLine}></div>
        <h1 className={styles.headline}>
          Building Tomorrow&apos;s<br />
          <span className={styles.headlineAccent}>Leaders Today</span>
        </h1>
        <p className={styles.subheadline}>
          The Royal York Property Management Foundation invests in youth entrepreneurship, education,
          and community development — creating pathways for ambitious young people
          to achieve their potential.
        </p>
        <div className={styles.ctas}>
          <a href="#apply" className={styles.btnPrimary}>
            Apply for Funding
          </a>
          <a href="#about" className={styles.btnSecondary}>
            Learn Our Story
          </a>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>Scroll to explore</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}
