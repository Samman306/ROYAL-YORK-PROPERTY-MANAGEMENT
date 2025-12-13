'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>RY</span>
          <span className={styles.logoText}>
            <span className={styles.logoName}>Royal York</span>
            <span className={styles.logoFoundation}>Foundation</span>
          </span>
        </Link>

        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
          <div className={styles.navGroup}>
            <Link href="/about" className={styles.navLink} onClick={closeMobileMenu}>
              About
            </Link>
            <Link href="/mission-and-impact" className={styles.navLink} onClick={closeMobileMenu}>
              Mission & Impact
            </Link>
            <Link href="/scholarships-and-education" className={styles.navLink} onClick={closeMobileMenu}>
              Scholarships
            </Link>
            <Link href="/careers-training-and-mentorship" className={styles.navLink} onClick={closeMobileMenu}>
              Careers
            </Link>
            <Link href="/community-initiatives" className={styles.navLink} onClick={closeMobileMenu}>
              Community
            </Link>
          </div>
          <div className={styles.navGroup}>
            <Link href="/royal-york-property-management" className={styles.navLink} onClick={closeMobileMenu}>
              About RYPM
            </Link>
            <Link href="/faqs" className={styles.navLink} onClick={closeMobileMenu}>
              FAQs
            </Link>
            <Link href="/contact" className={styles.navCta} onClick={closeMobileMenu}>
              Get Involved
            </Link>
          </div>
        </nav>

        <button
          className={`${styles.mobileToggle} ${isMobileMenuOpen ? styles.active : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
