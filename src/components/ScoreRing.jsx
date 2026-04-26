import React, { useEffect, useState } from 'react';
import styles from './ScoreRing.module.css';

const VERDICT_CONFIG = {
  Excellent: { color: '#3dd68c', bg: 'rgba(61,214,140,0.12)', label: 'Excellent Match' },
  Strong:    { color: '#7c6fff', bg: 'rgba(124,111,255,0.12)', label: 'Strong Match' },
  Fair:      { color: '#f0a84e', bg: 'rgba(240,168,78,0.12)', label: 'Fair Match' },
  Weak:      { color: '#f06a6a', bg: 'rgba(240,106,106,0.12)', label: 'Weak Match' },
};

const SCORE_COLORS = [
  { threshold: 80, color: '#3dd68c' },
  { threshold: 60, color: '#7c6fff' },
  { threshold: 40, color: '#f0a84e' },
  { threshold: 0,  color: '#f06a6a' },
];

function getScoreColor(score) {
  return (SCORE_COLORS.find(({ threshold }) => score >= threshold) || SCORE_COLORS[3]).color;
}

const CIRCUMFERENCE = 2 * Math.PI * 52; // r=52

export default function ScoreRing({ score = 0, verdict = 'Fair', subScores = [] }) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    let frame;
    let current = 0;
    const target = score;
    const step = target / 60;

    function tick() {
      current = Math.min(current + step, target);
      setAnimated(Math.round(current));
      if (current < target) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  const color = getScoreColor(score);
  const offset = CIRCUMFERENCE - (animated / 100) * CIRCUMFERENCE;
  const vc = VERDICT_CONFIG[verdict] || VERDICT_CONFIG.Fair;

  const subBarColors = {
    'Skills Match':     '#7c6fff',
    'Experience Match': '#3dd68c',
    'Education Match':  '#f06a6a',
    'Keyword Match':    '#f0a84e',
  };

  return (
    <div className={styles.wrapper}>
      {/* Circle Score */}
      <div className={styles.circleCard}>
        <div className={styles.ring}>
          <svg width="130" height="130" viewBox="0 0 130 130">
            <circle cx="65" cy="65" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
            <circle
              cx="65" cy="65" r="52" fill="none"
              stroke={color} strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
              transform="rotate(-90 65 65)"
              style={{ transition: 'stroke-dashoffset 0.03s linear, stroke 0.5s' }}
            />
          </svg>
          <div className={styles.ringCenter}>
            <div className={styles.scoreNum} style={{ color }}>{animated}</div>
            <div className={styles.scoreOf}>/ 100</div>
          </div>
        </div>

        <div className={styles.scoreLabel}>Match Score</div>

        <div className={styles.verdictBadge} style={{ background: vc.bg, color: vc.color }}>
          {vc.label}
        </div>
      </div>

      {/* Sub-Scores */}
      <div className={styles.subCard}>
        <div className={styles.subTitle}>Score Breakdown</div>
        {subScores.map(({ label, value }) => (
          <div className={styles.subItem} key={label}>
            <div className={styles.subTop}>
              <span className={styles.subLabel}>{label}</span>
              <span className={styles.subVal}>{value}%</span>
            </div>
            <div className={styles.barTrack}>
              <div
                className={styles.barFill}
                style={{ width: `${value}%`, background: subBarColors[label] || '#7c6fff' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
