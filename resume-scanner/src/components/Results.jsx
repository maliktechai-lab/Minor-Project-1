import React, { useState } from 'react';
import ScoreRing from './ScoreRing';
import styles from './Results.module.css';

const TABS = [
  { key: 'overview',   label: 'Overview' },
  { key: 'skills',     label: 'Skills' },
  { key: 'ats',        label: 'ATS Keywords' },
  { key: 'reco',       label: 'Recommendations' },
  { key: 'extras',     label: 'More' },
];

function Tag({ text, variant }) {
  return <span className={`${styles.tag} ${styles[variant]}`}>{text}</span>;
}

function CopyButton({ targetId }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    const el = document.getElementById(targetId);
    if (el) navigator.clipboard.writeText(el.innerText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }
  return (
    <button className={styles.copyBtn} onClick={copy}>
      {copied ? '✓ Copied' : 'Copy'}
    </button>
  );
}

export default function Results({ result, onReset }) {
  const [tab, setTab] = useState('overview');

  const hasExtras = result.coverLetter || (result.interviewQuestions?.length > 0) || result.salary;

  return (
    <div className={styles.wrapper}>
      {/* Top Bar */}
      <div className={styles.topBar}>
        <div className={styles.topLeft}>
          <div className={styles.successDot} />
          <span className={styles.topTitle}>Analysis Complete</span>
        </div>
        <button className={styles.resetBtn} onClick={onReset}>
          ↺ New Scan
        </button>
      </div>

      {/* Score Section */}
      <ScoreRing
        score={result.overallScore}
        verdict={result.verdict}
        subScores={result.subScores}
      />

      {/* Tabs */}
      <div className={styles.tabs}>
        {TABS.filter(t => t.key !== 'extras' || hasExtras).map(({ key, label }) => (
          <button
            key={key}
            className={`${styles.tab} ${tab === key ? styles.active : ''}`}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── Overview ── */}
      {tab === 'overview' && (
        <div className={styles.panel}>
          {result.summary && (
            <div className={styles.card}>
              <div className={styles.sectionTitle}>AI Summary</div>
              <p className={styles.summaryText}>{result.summary}</p>
            </div>
          )}
          {/* Quick stat row */}
          <div className={styles.statRow}>
            <div className={styles.statItem}>
              <div className={styles.statNum} style={{ color: 'var(--clr-green)' }}>
                {result.matchedSkills?.length ?? 0}
              </div>
              <div className={styles.statLabel}>Skills Matched</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNum} style={{ color: 'var(--clr-red)' }}>
                {result.missingSkills?.length ?? 0}
              </div>
              <div className={styles.statLabel}>Skills Missing</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNum} style={{ color: 'var(--clr-accent)' }}>
                {result.atsKeywordsFound?.length ?? 0}
              </div>
              <div className={styles.statLabel}>ATS Keywords Found</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNum} style={{ color: 'var(--clr-amber)' }}>
                {result.recommendations?.length ?? 0}
              </div>
              <div className={styles.statLabel}>Recommendations</div>
            </div>
          </div>
        </div>
      )}

      {/* ── Skills ── */}
      {tab === 'skills' && (
        <div className={styles.panel}>
          <div className={styles.twoCol}>
            <div className={styles.card}>
              <div className={styles.sectionTitle}>
                <span className={styles.dot} style={{ background: 'var(--clr-green)' }} />
                Matched Skills
              </div>
              <div className={styles.tagCloud}>
                {result.matchedSkills?.map(s => <Tag key={s} text={s} variant="match" />)}
              </div>
            </div>
            <div className={styles.card}>
              <div className={styles.sectionTitle}>
                <span className={styles.dot} style={{ background: 'var(--clr-red)' }} />
                Missing Skills
              </div>
              <div className={styles.tagCloud}>
                {result.missingSkills?.map(s => <Tag key={s} text={s} variant="miss" />)}
              </div>
            </div>
          </div>
          {result.partialSkills?.length > 0 && (
            <div className={styles.card} style={{ marginTop: 16 }}>
              <div className={styles.sectionTitle}>
                <span className={styles.dot} style={{ background: 'var(--clr-amber)' }} />
                Partial Matches
              </div>
              <div className={styles.tagCloud}>
                {result.partialSkills.map(s => <Tag key={s} text={s} variant="partial" />)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── ATS ── */}
      {tab === 'ats' && (
        <div className={styles.panel}>
          <div className={styles.twoCol}>
            <div className={styles.card}>
              <div className={styles.sectionTitle}>
                <span className={styles.dot} style={{ background: 'var(--clr-accent)' }} />
                Keywords Found
              </div>
              <div className={styles.tagCloud}>
                {result.atsKeywordsFound?.map(s => <Tag key={s} text={s} variant="keyword" />)}
              </div>
            </div>
            <div className={styles.card}>
              <div className={styles.sectionTitle}>
                <span className={styles.dot} style={{ background: 'var(--clr-red)' }} />
                Missing Keywords
              </div>
              <div className={styles.tagCloud}>
                {result.atsKeywordsMissing?.map(s => <Tag key={s} text={s} variant="missKw" />)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Recommendations ── */}
      {tab === 'reco' && (
        <div className={styles.panel}>
          <div className={styles.card}>
            <div className={styles.sectionTitle}>Actionable Recommendations</div>
            <ol className={styles.recoList}>
              {result.recommendations?.map((rec, i) => (
                <li key={i} className={styles.recoItem}>
                  <div className={styles.recoNum}>{i + 1}</div>
                  <div className={styles.recoText}>{rec}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {/* ── Extras ── */}
      {tab === 'extras' && (
        <div className={styles.panel}>
          {/* Salary */}
          {result.salary && (
            <div className={styles.card} style={{ marginBottom: 16 }}>
              <div className={styles.sectionTitle}>Salary Estimate</div>
              <div className={styles.salaryRow}>
                {['min', 'mid', 'max'].map(k => (
                  <div key={k} className={styles.salaryItem}>
                    <div className={styles.salaryLbl}>{k.toUpperCase()}</div>
                    <div className={styles.salaryVal}>{result.salary[k]}</div>
                  </div>
                ))}
              </div>
              {result.salary.note && <p className={styles.salaryNote}>{result.salary.note}</p>}
            </div>
          )}

          {/* Cover Letter */}
          {result.coverLetter && (
            <div className={styles.card} style={{ marginBottom: 16 }}>
              <div className={styles.sectionTitle}>
                Cover Letter
                <CopyButton targetId="coverLetterText" />
              </div>
              <pre id="coverLetterText" className={styles.coverText}>{result.coverLetter}</pre>
            </div>
          )}

          {/* Interview Questions */}
          {result.interviewQuestions?.length > 0 && (
            <div className={styles.card}>
              <div className={styles.sectionTitle}>Predicted Interview Questions</div>
              <ul className={styles.interviewList}>
                {result.interviewQuestions.map((q, i) => (
                  <li key={i} className={styles.interviewItem}>
                    <div className={styles.interviewQ}>{q.question}</div>
                    <div className={styles.interviewHint}>{q.hint}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
