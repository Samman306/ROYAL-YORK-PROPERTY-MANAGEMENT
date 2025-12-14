import Link from 'next/link';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.cta} id="apply">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.ctaLogo}>
            <div className={styles.ctaLogoIcon}>
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="10" fill="white"/>
                <path d="M12 14h10v5h-10v-5zm0 7h10v13h-4v-9h-2v9h-4v-13zm14-7h10v20h-4v-16h-2v16h-4v-20z" fill="#044d8c"/>
              </svg>
            </div>
            <span className={styles.ctaLogoText}>
              <span className={styles.ctaLogoName}>Royal York</span>
              <span className={styles.ctaLogoFoundation}>Property Management Foundation</span>
            </span>
          </div>
          <h2 className={styles.title}>Ready to Build Something Extraordinary?</h2>
          <p className={styles.subtitle}>
            Whether you&apos;re an aspiring entrepreneur, a dedicated student, or a community
            leader with a vision — we want to hear from you.
          </p>
          <div className={styles.buttons}>
            <Link href="/apply" className={styles.btnPrimary}>
              Start Your Application
            </Link>
            <Link href="/contact" className={styles.btnSecondary}>
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className={styles.decorativeLeft}></div>
      <div className={styles.decorativeRight}></div>
    </section>
  );
}
