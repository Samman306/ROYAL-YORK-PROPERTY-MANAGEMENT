'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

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
          <span className={styles.logoIcon}>NL</span>
          <span className={styles.logoText}>
            <span className={styles.logoName}>Nathan Levinson</span>
            <span className={styles.logoFoundation}>Foundation</span>
          </span>
        </Link>

        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
          <Link
            href="/about"
            className={`${styles.navLink} ${pathname === '/about' ? styles.active : ''}`}
            onClick={closeMobileMenu}
          >
            About
          </Link>
          <Link
            href="/nathan-levinson"
            className={`${styles.navLink} ${pathname === '/nathan-levinson' ? styles.active : ''}`}
            onClick={closeMobileMenu}
          >
            Nathan Levinson
          </Link>
          <Link
            href="/programs"
            className={`${styles.navLink} ${pathname === '/programs' ? styles.active : ''}`}
            onClick={closeMobileMenu}
          >
            Programs
          </Link>
          <Link
            href="/royal-york-property-management"
            className={`${styles.navLink} ${pathname === '/royal-york-property-management' ? styles.active : ''}`}
            onClick={closeMobileMenu}
          >
            Royal York
          </Link>
          <Link href="/apply" className={styles.navCta} onClick={closeMobileMenu}>
            Apply Now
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
    </header>
  );
}
