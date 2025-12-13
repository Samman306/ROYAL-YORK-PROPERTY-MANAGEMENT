import Link from 'next/link';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.cta} id="apply">
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Ready to Build Something Extraordinary?</h2>
          <p className={styles.subtitle}>
            Whether you&apos;re an aspiring entrepreneur, a dedicated student, or a community
            leader with a vision — we want to hear from you.
          </p>
          <div className={styles.buttons}>
            <Link href="/apply" className={styles.btnPrimary}>
              Start Your Application
            </Link>
            <a href="mailto:info@nathanlevinsonfoundation.com?subject=General Inquiry" className={styles.btnSecondary}>
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className={styles.decorativeLeft}></div>
      <div className={styles.decorativeRight}></div>
    </section>
  );
}
