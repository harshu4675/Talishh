'use client';

import { useState } from 'react';
import styles from './FAQ.module.css';

const faqs = [
  {
    id: 'process',
    question: 'How does your project process work?',
    answer: 'We start with discovery—understanding your goals, users, and constraints. Then we move through strategy, design, development, and launch. Each phase has clear deliverables and feedback loops. Communication is continuous, and we provide regular updates throughout.',
  },
  {
    id: 'timeline',
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary based on scope and complexity. A focused MVP might take 8-12 weeks, while a full product can take 4-6 months. We&apos;ll give you a realistic estimate after our initial discovery phase, and we always work to meet agreed-upon milestones.',
  },
  {
    id: 'pricing',
    question: 'What are your pricing models?',
    answer: 'We offer fixed-price projects for well-defined scopes, time-and-materials for projects that evolve, and monthly Retainers for ongoing work. We&apos;ll recommend the best approach based on your needs, risk tolerance, and budget.',
  },
  {
    id: 'collaboration',
    question: 'How do we collaborate during the project?',
    answer: 'We use tools like Linear, Figma, and Slack for seamless collaboration. You&apos;ll have access to a dedicated project channel, regular standups, and review sessions. We believe in transparency and keeping stakeholders informed every step of the way.',
  },
  {
    id: 'post-launch',
    question: 'What happens after the product launches?',
    answer: 'We offer ongoing support packages that include bug fixes, performance monitoring, feature updates, and technical maintenance. We can also train your team to take over, or continue as your long-term technical partner.',
  },
  {
    id: 'start',
    question: 'How do we get started?',
    answer: 'Simply reach out through our contact form or email. We&apos;ll schedule a discovery call to understand your project, answer questions, and discuss if we&apos;re a good fit. No commitment required—just a conversation.',
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className={styles.faq}>
      <div className={styles.faq__header}>
        <span className={styles.faq__label}>FAQ</span>
        <h2 className={styles.faq__title}>Common questions</h2>
        <p className={styles.faq__description}>
          Everything you need to know about working with us.
        </p>
      </div>

      <div className={styles.faq__list}>
        {faqs.map((faq) => (
          <div 
            key={faq.id} 
            className={`${styles.faqItem} ${openId === faq.id ? styles['faqItem--open'] : ''}`}
          >
            <button 
              className={styles.faqItem__question}
              onClick={() => toggleFaq(faq.id)}
              aria-expanded={openId === faq.id}
            >
              <span>{faq.question}</span>
              <svg className={styles.faqItem__icon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className={styles.faqItem__answer}>
              <div className={styles.faqItem__answerInner}>
                <p className={styles.faqItem__answerText}>{faq.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
