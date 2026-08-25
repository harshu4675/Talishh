'use client';

import { useState, useEffect } from 'react';
import styles from './Header.module.css';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (href?.startsWith('#')) {
      e.preventDefault();
      const targetId = href.slice(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles['header--solid'] : styles['header--transparent']}`}>
      <div className={styles.header__inner}>
        <a href="#" className={styles.header__logo} aria-label="Talishh Home">
          <span className={styles.header__logoIcon}>T</span>
          <span>Talishh</span>
        </a>

        <nav className={styles.header__nav} aria-label="Main navigation">
          <ul className={styles.header__navList}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a 
                  href={link.href} 
                  className={styles.header__navLink}
                  onClick={handleNavClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a 
                href="#contact" 
                className={`${styles.header__navLink} ${styles['header__navLink--cta']}`}
                onClick={handleNavClick}
              >
                Get Started
              </a>
            </li>
          </ul>

          <button
            className={styles.header__menuButton}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className={`${styles.header__menuIcon} ${isMobileMenuOpen ? styles['header__menuIcon--open'] : ''}`} />
          </button>
        </nav>
      </div>

      <nav 
        className={`${styles.header__mobileNav} ${isMobileMenuOpen ? styles['header__mobileNav--open'] : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isMobileMenuOpen}
      >
        <ul className={styles.header__mobileNavList}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a 
                href={link.href} 
                className={styles.header__mobileNavLink}
                onClick={handleNavClick}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a 
          href="#contact" 
          className={styles.header__mobileNavCta}
          onClick={handleNavClick}
        >
          Get Started
        </a>
      </nav>
    </header>
  );
}
