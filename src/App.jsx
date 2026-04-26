import React, { useState } from 'react';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import FeatureChips from './components/FeatureChips';
import Results from './components/Results';
import { analyzeResume } from './utils/analyzeResume';
import styles from './App.module.css';

const DEFAULT_FEATURES = {
  skills:    true,
  ats:       true,
  reco:      true,
  summary:   true,
  cover:     false,
  interview: false,
  salary:    false,
};

export default function App() {
  const [resumeText, setResumeText]   = useState('');
  const [fileContent, setFileContent] = useState('');
  const [jobText, setJobText]         = useState('');
  const [features, setFeatures]       = useState(DEFAULT_FEATURES);
  const [status, setStatus]           = useState('idle'); // idle | loading | done | error
  const [result, setResult]           = useState(null);
  const [error, setError]             = useState('');

  function toggleFeature(key) {
    setFeatures(prev => ({ ...prev, [key]: !prev[key] }));
  }

  function handleReset() {
    setResumeText('');
    setFileContent('');
    setJobText('');
    setResult(null);
    setStatus('idle');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleScan() {
    const resume = fileContent || resumeText.trim();
    if (!resume)        { setError('Please upload or paste your resume.');        return; }
    if (!jobText.trim()) { setError('Please paste a job description to analyze.'); return; }

    setError('');
    setStatus('loading');

    try {
      const data = await analyzeResume(resume, jobText, features);
      setResult(data);
      setStatus('done');
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
      setStatus('error');
    }
  }

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.main}>
        {/* Hero */}
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>
            AI-Powered<br />
            <span className={styles.heroAccent}>Resume Scanner</span>
          </h1>
          <p className={styles.heroSub}>
            Paste your resume and a job description. Claude AI analyzes the fit,
            finds gaps, and tells you exactly how to improve your chances.
          </p>
        </div>

        {/* Input */}
        <InputPanel
          resumeText={resumeText}
          jobText={jobText}
          onResumeChange={setResumeText}
          onJobChange={setJobText}
          onFileLoad={setFileContent}
        />

        {/* Features */}
        <FeatureChips features={features} onChange={toggleFeature} />

        {/* Error */}
        {error && (
          <div className={styles.errorBanner}>
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {error}
          </div>
        )}

        {/* Scan Button */}
        <button
          className={styles.scanBtn}
          onClick={handleScan}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? (
            <>
              <span className={styles.spinner} />
              Analyzing with Claude AI…
            </>
          ) : (
            <>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path strokeLinecap="round" d="m21 21-4.35-4.35" />
              </svg>
              Analyze Resume
            </>
          )}
        </button>

        {/* Results */}
        {status === 'done' && result && (
          <div id="results-section" className={styles.resultsSection}>
            <Results result={result} onReset={handleReset} />
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        Built with Claude AI · ResumeAI Scanner
      </footer>
    </div>
  );
}
