'use client';

import { useState, useRef, useEffect, FormEvent } from 'react';
import styles from './Chatbot.module.css';

interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
}

const quickReplies = [
  'What services do you offer?',
  'How long does a project take?',
  'What\'s your pricing?',
  'How can I contact you?',
];

// Simulated bot responses with network resilience
const botResponses: Record<string, string> = {
  'greeting': 'Hello! 👋 I\'m here to help. What would you like to know about working with Talishh?',
  'services': 'We offer a range of services including:\n\n• Product Strategy\n• Product Design\n• Development\n• Growth & Analytics\n• Technical Consulting\n• Ongoing Support\n\nWould you like more details about any of these?',
  'timeline': 'Project timelines vary based on scope:\n\n• MVP: 8-12 weeks\n• Full product: 4-6 months\n• Ongoing work: Monthly retainer\n\nWe\'ll give you a realistic estimate after our initial discovery call.',
  'pricing': 'We offer flexible pricing models:\n\n• Fixed-price for well-defined scopes\n• Time-and-materials for evolving projects\n• Monthly retainers for ongoing work\n\nWhat\'s your budget range? We can recommend the best approach.',
  'contact': 'You can reach us at:\n\n• Email: hello@talishh.com\n• Contact form on this page\n\nWe typically respond within 1-2 business days.',
  'default': 'Thanks for your question! A team member will follow up via email shortly. In the meantime, feel free to ask about our services, timelines, or pricing.',
};

const getBotResponse = (message: string): string => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('service') || lowerMessage.includes('offer')) {
    return botResponses.services;
  }
  if (lowerMessage.includes('time') || lowerMessage.includes('long') || lowerMessage.includes('duration')) {
    return botResponses.timeline;
  }
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('budget')) {
    return botResponses.pricing;
  }
  if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('reach')) {
    return botResponses.contact;
  }
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return botResponses.greeting;
  }
  
  return botResponses.default;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', type: 'bot', content: botResponses.greeting },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasError, setHasError] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    const trimmedInput = inputValue.trim();
    if (!trimmedInput) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: trimmedInput,
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setHasError(false);

    // Simulate bot typing
    setIsTyping(true);

    // Simulate network delay with timeout
    const responseDelay = 800 + Math.random() * 700;
    
    try {
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(resolve, responseDelay);
        
        // Simulate occasional failure (10% chance)
        if (Math.random() < 0.1) {
          clearTimeout(timeout);
          reject(new Error('Network error'));
        }
      });

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: getBotResponse(trimmedInput),
      };
      
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      // Network resilience: show error but don't block the user
      setHasError(true);
      
      // Still show a helpful message
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: 'I\'m having trouble responding right now. Please try again or email us directly at hello@talishh.com',
      };
      
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    inputRef.current?.focus();
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={styles.chatbot}>
      <div className={`${styles.chatbot__window} ${isOpen ? styles['chatbot__window--open'] : ''}`}>
        <div className={styles.chatbot__header}>
          <div className={styles.chatbot__headerInfo}>
            <div className={styles.chatbot__avatar}>T</div>
            <div className={styles.chatbot__headerText}>
              <span className={styles.chatbot__headerTitle}>Talishh Assistant</span>
              <span className={styles.chatbot__headerStatus}>Typically replies instantly</span>
            </div>
          </div>
          <button 
            className={styles.chatbot__close} 
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
          >
            <svg className={styles.chatbot__closeIcon} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className={styles.chatbot__messages}>
          {messages.map((message) => (
            <div 
              key={message.id} 
              className={`${styles.chatbot__message} ${styles[`chatbot__message--${message.type}`]}`}
            >
              <div className={styles.chatbot__messageAvatar}>
                {message.type === 'bot' ? 'T' : 'Y'}
              </div>
              <div className={styles.chatbot__messageBubble}>
                {message.content.split('\n').map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < message.content.split('\n').length - 1 && <br />}
                  </span>
                ))}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className={`${styles.chatbot__message} ${styles['chatbot__message--bot']}`}>
              <div className={styles.chatbot__messageAvatar}>T</div>
              <div className={styles.chatbot__typing}>
                <span className={styles.chatbot__typingDot} />
                <span className={styles.chatbot__typingDot} />
                <span className={styles.chatbot__typingDot} />
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {hasError && (
          <div className={styles.chatbot__error}>
            Connection issue. Your message was still saved.
          </div>
        )}

        {!isTyping && messages.length === 1 && (
          <div className={styles.chatbot__suggestions}>
            {quickReplies.map((suggestion) => (
              <button
                key={suggestion}
                className={styles.chatbot__suggestion}
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        <form className={styles.chatbot__input} onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            className={styles.chatbot__inputField}
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isTyping}
          />
          <button 
            type="submit" 
            className={styles.chatbot__send}
            disabled={!inputValue.trim() || isTyping}
            aria-label="Send message"
          >
            <svg className={styles.chatbot__sendIcon} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2L7 9M14 2l-5 12-2-5-5-2 12-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </form>
      </div>

      <button 
        className={`${styles.chatbot__toggle} ${isOpen ? styles['chatbot__toggle--open'] : ''}`}
        onClick={toggleChat}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        aria-expanded={isOpen}
      >
        <svg className={styles.chatbot__toggleIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}
