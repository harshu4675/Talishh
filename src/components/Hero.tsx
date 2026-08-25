'use client';

import styles from './Hero.module.css';

export default function Hero() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById('contact');
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById('services');
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className={styles.hero}>
      <div className={styles.hero__background}>
        <div className={styles.hero__gradient} />
        <div className={styles.hero__grid} />
      </div>

      <div className={styles.hero__content}>
        <div className={styles.hero__badge}>
          <span className={styles.hero__badgeDot} />
          <span>Available for new projects</span>
        </div>

        <h1 className={styles.hero__title}>
          We craft digital<br />
          <span className={styles.hero__titleAccent}>experiences</span> that matter
        </h1>

        <p className={styles.hero__description}>
          A product studio focused on building exceptional digital products. 
          From concept to launch, we work with founders and teams to bring ideas to life.
        </p>

        <div className={styles.hero__actions}>
          <a href="#contact" className={styles.hero__cta} onClick={scrollToContact}>
            Start a project
            <svg className={styles.hero__secondaryIcon} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#services" className={styles.hero__secondary} onClick={scrollToServices}>
            <svg className={styles.hero__secondaryIcon} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Learn more
          </a>
        </div>
      </div>

      <a href="#services" className={styles.hero__scroll} aria-label="Scroll to services">
        <div className={styles.hero__scrollMouse} />
        <span>Scroll</span>
      </a>
    </section>
  );
}
