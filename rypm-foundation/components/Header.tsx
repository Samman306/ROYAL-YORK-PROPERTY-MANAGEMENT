'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.topBar}>
        <div className={styles.container}>
          <div className={styles.topBarContent}>
            <span className={styles.topBarText}>
              A philanthropic initiative of Royal York Property Management
            </span>
            <a href="tel:1-833-666-3306" className={styles.topBarPhone}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              1 (833) 666-3306
            </a>
          </div>
        </div>
      </div>

      <div className={styles.mainHeader}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            <div className={styles.logoIcon}>
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="40" height="40" rx="8" fill="#044d8c"/>
                <path d="M10 12h8v4h-8v-4zm0 6h8v10h-3v-7h-2v7h-3v-10zm12-6h8v16h-3v-13h-2v13h-3v-16z" fill="white"/>
              </svg>
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoCompany}>Royal York</span>
              <span className={styles.logoFoundation}>Property Management Foundation</span>
            </div>
          </Link>

          <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
            <Link href="/about" className={styles.navLink} onClick={closeMobileMenu}>
              About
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
            <Link href="/royal-york-property-management" className={styles.navLink} onClick={closeMobileMenu}>
              About RYPM
            </Link>
            <Link href="/media-and-press" className={styles.navLink} onClick={closeMobileMenu}>
              News
            </Link>
            <Link href="/faqs" className={styles.navLink} onClick={closeMobileMenu}>
              FAQs
            </Link>
            <Link href="/contact" className={styles.navCta} onClick={closeMobileMenu}>
              Get Involved
            </Link>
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
      </div>
    </header>
  );
}
