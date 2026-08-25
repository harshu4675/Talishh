import styles from './Footer.module.css';

const footerLinks = {
  services: [
    { label: 'Product Strategy', href: '#services' },
    { label: 'Product Design', href: '#services' },
    { label: 'Development', href: '#services' },
    { label: 'Growth & Analytics', href: '#services' },
  ],
  company: [
    { label: 'Projects', href: '#projects' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        <div className={styles.footer__top}>
          <div className={styles.footer__brand}>
            <a href="#" className={styles.footer__logo}>
              <span className={styles.footer__logoIcon}>T</span>
              <span>Talishh</span>
            </a>
            <p className={styles.footer__tagline}>
              We build exceptional digital products that delight users and drive business results.
            </p>
          </div>

          <div className={styles.footer__column}>
            <h4 className={styles.footer__columnTitle}>Services</h4>
            <nav className={styles.footer__columnLinks}>
              {footerLinks.services.map((link) => (
                <a key={link.label} href={link.href} className={styles.footer__link}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className={styles.footer__column}>
            <h4 className={styles.footer__columnTitle}>Company</h4>
            <nav className={styles.footer__columnLinks}>
              {footerLinks.company.map((link) => (
                <a key={link.label} href={link.href} className={styles.footer__link}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className={styles.footer__column}>
            <h4 className={styles.footer__columnTitle}>Legal</h4>
            <nav className={styles.footer__columnLinks}>
              {footerLinks.legal.map((link) => (
                <a key={link.label} href={link.href} className={styles.footer__link}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className={styles.footer__bottom}>
          <p className={styles.footer__copyright}>
            &copy; {currentYear} Talishh. All rights reserved.
          </p>

          <div className={styles.footer__social}>
            <a 
              href="https://twitter.com" 
              className={styles.footer__socialLink} 
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className={styles.footer__socialIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a 
              href="https://linkedin.com" 
              className={styles.footer__socialLink} 
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className={styles.footer__socialIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </a>
            <a 
              href="https://github.com" 
              className={styles.footer__socialLink} 
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className={styles.footer__socialIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
