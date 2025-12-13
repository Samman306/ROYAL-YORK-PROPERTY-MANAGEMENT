'use client';

import { useState, useEffect } from 'react';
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

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a href="#" className={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className={styles.logoIcon}>NL</span>
          <span className={styles.logoText}>
            <span className={styles.logoName}>Nathan Levinson</span>
            <span className={styles.logoFoundation}>Foundation</span>
          </span>
        </a>

        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
          <button
            className={styles.navLink}
            onClick={() => scrollToSection('about')}
          >
            About
          </button>
          <button
            className={styles.navLink}
            onClick={() => scrollToSection('pillars')}
          >
            Our Mission
          </button>
          <button
            className={styles.navLink}
            onClick={() => scrollToSection('programs')}
          >
            Programs
          </button>
          <button
            className={styles.navLink}
            onClick={() => scrollToSection('impact')}
          >
            Impact
          </button>
          <a href="#apply" className={styles.navCta}>
            Apply Now
          </a>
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
