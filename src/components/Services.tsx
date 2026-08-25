import styles from './Services.module.css';

const services = [
  {
    id: 'strategy',
    title: 'Product Strategy',
    description: 'We help define your product vision, identify market opportunities, and create roadmaps that align with business goals and user needs.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'design',
    title: 'Product Design',
    description: 'User-centered design that balances aesthetics with usability. From wireframes to high-fidelity prototypes, we create interfaces users love.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 19l7-7 3 3-7 7-3-3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 19l-7-7-3 3 7 7 3-3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'development',
    title: 'Development',
    description: 'Clean, maintainable code built with modern technologies. We ship production-ready products that scale with your business.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'growth',
    title: 'Growth & Analytics',
    description: 'Data-driven strategies to acquire, engage, and retain users. We set up tracking, analyze behavior, and optimize for key metrics.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M23 6l-9.5 9.5-5-5L1 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17 6h6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'consulting',
    title: 'Technical Consulting',
    description: 'Architecture reviews, code audits, and expert guidance. We help teams make better technical decisions and avoid common pitfalls.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'maintenance',
    title: 'Ongoing Support',
    description: 'Continuous improvements, bug fixes, and feature updates. We provide the maintenance needed to keep your product performing at its best.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      <div className={styles.services__header}>
        <span className={styles.services__label}>Services</span>
        <h2 className={styles.services__title}>What we do</h2>
        <p className={styles.services__description}>
          End-to-end product development from initial concept to successful launch and beyond.
        </p>
      </div>

      <div className={styles.services__grid}>
        {services.map((service) => (
          <article key={service.id} className={styles.serviceCard}>
            <div className={styles.serviceCard__icon}>
              {service.icon}
            </div>
            <h3 className={styles.serviceCard__title}>{service.title}</h3>
            <p className={styles.serviceCard__description}>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
