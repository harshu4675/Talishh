import styles from './Projects.module.css';

const projects = [
  {
    id: 'fintech-platform',
    title: 'Fintech Dashboard Platform',
    description: 'A comprehensive financial dashboard helping users manage investments, track portfolios, and analyze market trends with real-time data.',
    tags: ['Product Design', 'Development', 'Analytics'],
    placeholder: 'Fintech',
  },
  {
    id: 'healthcare-app',
    title: 'Healthcare Scheduling System',
    description: 'An intuitive appointment booking platform that reduced no-show rates by 40% through intelligent reminders and seamless calendar integration.',
    tags: ['UX Research', 'Design', 'Development'],
    placeholder: 'Healthcare',
  },
  {
    id: 'ecommerce-redesign',
    title: 'E-commerce Experience Redesign',
    description: 'Complete overhaul of an online retail platform, resulting in a 60% increase in conversion rates through improved UX and performance optimization.',
    tags: ['Strategy', 'Design', 'Development'],
    placeholder: 'E-commerce',
  },
  {
    id: 'saas-product',
    title: 'SaaS Project Management Tool',
    description: 'Built from the ground up for a growing startup, this project management solution serves over 10,000 daily active users with sub-second load times.',
    tags: ['Product Design', 'Development', 'Growth'],
    placeholder: 'SaaS',
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.projects__header}>
        <span className={styles.projects__label}>Projects</span>
        <h2 className={styles.projects__title}>Selected work</h2>
        <p className={styles.projects__description}>
          A selection of projects where we&apos;ve helped teams build products that users love.
        </p>
      </div>

      <div className={styles.projects__grid}>
        {projects.map((project) => (
          <article key={project.id} className={styles.projectCard}>
            <div className={styles.projectCard__imageWrapper}>
              <div className={styles.projectCard__placeholder}>
                <svg className={styles.projectCard__placeholderIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="2"/>
                  <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className={styles.projectCard__placeholderText}>{project.placeholder}</span>
              </div>
            </div>
            <div className={styles.projectCard__content}>
              <div className={styles.projectCard__tags}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.projectCard__tag}>{tag}</span>
                ))}
              </div>
              <h3 className={styles.projectCard__title}>{project.title}</h3>
              <p className={styles.projectCard__description}>{project.description}</p>
              <a href="#contact" className={styles.projectCard__link}>
                View case study
                <svg className={styles.projectCard__linkIcon} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
