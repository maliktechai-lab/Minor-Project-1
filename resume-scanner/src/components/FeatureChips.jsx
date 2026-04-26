import React from 'react';
import styles from './FeatureChips.module.css';

const CHIPS = [
  { key: 'skills',    label: 'Skills Analysis',      icon: '◈' },
  { key: 'ats',       label: 'ATS Keywords',          icon: '⌖' },
  { key: 'reco',      label: 'Recommendations',       icon: '◎' },
  { key: 'summary',   label: 'AI Summary',            icon: '◉' },
  { key: 'cover',     label: 'Cover Letter',          icon: '◇' },
  { key: 'interview', label: 'Interview Questions',   icon: '◈' },
  { key: 'salary',    label: 'Salary Estimate',       icon: '◎' },
];

export default function FeatureChips({ features, onChange }) {
  return (
    <div className={styles.row}>
      <span className={styles.label}>Include in analysis:</span>
      <div className={styles.chips}>
        {CHIPS.map(({ key, label, icon }) => (
          <button
            key={key}
            className={`${styles.chip} ${features[key] ? styles.on : ''}`}
            onClick={() => onChange(key)}
            title={`Toggle ${label}`}
          >
            <span className={styles.icon}>{icon}</span>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
