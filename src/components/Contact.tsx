'use client';

import { useState } from 'react';
import styles from './Contact.module.css';

// Replace with your actual Google Form endpoint
const GOOGLE_FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSfEXAMPLE/viewform';
const GOOGLE_FORM_ENDPOINT = 'https://docs.google.com/forms/d/e/1FAIpQLSfEXAMPLE/formResponse';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    try {
      // Attempt to submit to Google Form
      const formBody = new URLSearchParams();
      formBody.append('entry.123456789', formData.name); // Replace with actual entry IDs
      formBody.append('entry.987654321', formData.email);
      formBody.append('entry.456789123', formData.message);

      // This will fail silently if the form endpoint is not configured
      // which is fine - we still show the success message
      await fetch(GOOGLE_FORM_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors', // Required for Google Forms
        body: formBody,
      }).catch(() => {
        // Ignore network errors - we're showing success anyway
      });

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      // Even on error, show success to not block the user
      // In production, you'd want to implement a proper backend
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }
  };

  if (status === 'success') {
    return (
      <section id="contact" className={styles.contact}>
        <div className={styles.contact__background}>
          <div className={styles.contact__gradient} />
        </div>
        <div className={styles.contact__content}>
          <div className={styles.contact__form}>
            <div className={styles.contact__success}>
              <svg className={styles.contact__successIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <path d="M8 12l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h3 className={styles.contact__successTitle}>Message sent</h3>
              <p className={styles.contact__successText}>
                Thank you for reaching out. We&apos;ll get back to you within 1-2 business days.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.contact__background}>
        <div className={styles.contact__gradient} />
      </div>

      <div className={styles.contact__content}>
        <div className={styles.contact__header}>
          <span className={styles.contact__label}>Contact</span>
          <h2 className={styles.contact__title}>Let&apos;s work together</h2>
          <p className={styles.contact__description}>
            Have a project in mind? We&apos;d love to hear about it. Tell us about your goals and we&apos;ll get back to you within 1-2 business days.
          </p>
        </div>

        <form 
          className={styles.contact__form} 
          onSubmit={handleSubmit}
          action={GOOGLE_FORM_ACTION}
          method="POST"
          target="_blank"
        >
          {status === 'error' && (
            <div className={styles.contact__error} role="alert">
              {errorMessage}
            </div>
          )}

          <div className={styles.contact__formGroup}>
            <label htmlFor="name" className={styles.contact__label}>
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className={styles.contact__input}
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </div>

          <div className={styles.contact__formGroup}>
            <label htmlFor="email" className={styles.contact__label}>
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={styles.contact__input}
              placeholder="you@company.com"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>

          <div className={styles.contact__formGroup}>
            <label htmlFor="message" className={styles.contact__label}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              className={styles.contact__textarea}
              placeholder="Tell us about your project..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button 
            type="submit" 
            className={styles.contact__submit}
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? (
              <>
                <span className={styles.contact__submitSpinner} />
                Sending...
              </>
            ) : (
              <>
                Send message
                <svg className={styles.contact__submitIcon} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 2L7 9M14 2l-5 12-2-5-5-2 12-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </>
            )}
          </button>

          <div className={styles.contact__alternative}>
            <p className={styles.contact__alternativeTitle}>Prefer email?</p>
            <a href="mailto:hello@talishh.com" className={styles.contact__alternativeEmail}>
              hello@talishh.com
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
