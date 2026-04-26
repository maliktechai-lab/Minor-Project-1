import React from 'react';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="2" width="12" height="16" rx="2" stroke="white" strokeWidth="1.5" fill="rgba(255,255,255,0.08)" />
              <path d="M6 7h6M6 10h6M6 13h4" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="18" cy="17" r="4.5" fill="rgba(124,111,255,0.3)" stroke="#7c6fff" strokeWidth="1.5" />
              <path d="M16.5 17l1.2 1.2 2.4-2.4" stroke="#7c6fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <div className={styles.title}>ResumeAI Scanner</div>
            <div className={styles.tagline}>Powered by Claude AI</div>
          </div>
        </div>
        <nav className={styles.nav}>
          <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" className={styles.navLink}>
            Get API Key
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.navLink}>
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
