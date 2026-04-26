import React, { useRef, useState } from 'react';
import styles from './InputPanel.module.css';

export default function InputPanel({ resumeText, jobText, onResumeChange, onJobChange, onFileLoad }) {
  const fileRef = useRef(null);
  const [fileName, setFileName] = useState('');
  const [dragging, setDragging] = useState(false);

  function handleFile(file) {
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      onFileLoad(e.target.result);
    };
    reader.readAsText(file);
  }

  function onInputChange(e) {
    handleFile(e.target.files[0]);
  }

  function onDrop(e) {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  }

  return (
    <div className={styles.grid}>
      {/* ── Resume Panel ── */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.dot} style={{ background: 'var(--clr-accent)' }} />
          <span className={styles.cardTitle}>Your Resume</span>
        </div>

        <div
          className={`${styles.dropZone} ${dragging ? styles.dragging : ''} ${fileName ? styles.hasFile : ''}`}
          onClick={() => fileRef.current.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,.txt,.doc,.docx"
            style={{ display: 'none' }}
            onChange={onInputChange}
          />
          {fileName ? (
            <>
              <div className={styles.fileIcon}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className={styles.fileNameText}>{fileName}</span>
              <span className={styles.changeText}>Click to change</span>
            </>
          ) : (
            <>
              <div className={styles.uploadIcon}>
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className={styles.dropText}>
                <strong>Click to upload</strong> or drag & drop
              </div>
              <div className={styles.dropHint}>PDF, TXT, DOC · or paste below</div>
            </>
          )}
        </div>

        <textarea
          className={styles.textarea}
          value={resumeText}
          onChange={(e) => onResumeChange(e.target.value)}
          placeholder="Or paste your resume text here…"
          rows={10}
        />
      </div>

      {/* ── Job Description Panel ── */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.dot} style={{ background: 'var(--clr-green)' }} />
          <span className={styles.cardTitle}>Job Description</span>
        </div>

        <textarea
          className={styles.textarea}
          value={jobText}
          onChange={(e) => onJobChange(e.target.value)}
          placeholder={"Paste the full job description here…\n\nInclude requirements, responsibilities, and preferred qualifications for the best analysis."}
          rows={18}
          style={{ minHeight: '340px' }}
        />
      </div>
    </div>
  );
}
