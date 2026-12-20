import React from 'react';
import { RotateCcw, Instagram, BookOpen, Heart, Share2, Download, Upload, Sparkles, HelpCircle, Smartphone } from 'lucide-react';

export default function StatsFooter({
  readCount,
  toReadCount,
  totalPages,
  onNavigate,
  onOpenAddModal,
  onOpenWrapped,
  onOpenQuiz,
  onOpenInstall,
  onExportJson,
  onImportJson,
  onResetLibrary
}) {
  const yearlyGoal = 30;
  const pct = Math.min(100, Math.round((readCount / yearlyGoal) * 100));
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <footer className="footer-section">
      <svg
        className="footer-wave-top"
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 24 C320 52, 980 -8, 1440 28 L1440 44 L0 44 Z"
          fill="#55324C"
        />
      </svg>

      <div className="container">
        <div className="footer-grid footer-grid--nomap">
          {/* Yearly Goal Ring Card */}
          <div className="footer-goal-card">
            <div className="goal-ring-wrap">
              <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.2)"
                  strokeWidth="7"
                />
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="#D6E7C3"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  transform="rotate(-90 48 48)"
                  style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                />
              </svg>
              <div className="goal-ring-text">
                <span className="goal-ring-num">{pct}%</span>
                <span className="goal-ring-sub">Goal</span>
              </div>
            </div>
            <p className="footer-goal-caption">
              {readCount} of {yearlyGoal} books finished in your annual reading sanctuary.
            </p>
          </div>

          {/* Navigation Columns + Stats Pills */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div className="footer-links-area">
              <div className="footer-col">
                <h4>Shelves</h4>
                <ul>
                  <li>
                    <button type="button" onClick={() => onNavigate('top')}>
                      Home Sanctuary
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onNavigate('featured-read')}>
                      Featured &amp; Highlights
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onNavigate('read-shelf')}>
                      Already Read
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onNavigate('to-read-shelf')}>
                      Future Reading List
                    </button>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <h4>Actions</h4>
                <ul>
                  <li>
                    <button type="button" onClick={() => onOpenAddModal('to-read')}>
                      Add Future Book
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onOpenAddModal('read')}>
                      Log Finished Book
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={onOpenWrapped} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Sparkles size={12} /> bookheart. Wrapped
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={onOpenQuiz} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <HelpCircle size={12} /> Quote Guessing Quiz
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onNavigate('404-preview')}>
                      Preview 404 Page
                    </button>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <h4>Archive &amp; Backup</h4>
                <ul>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenInstall}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--pistachio)', fontWeight: 600 }}
                    >
                      <Smartphone size={12} /> Install Mobile App
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onExportJson}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                    >
                      <Download size={12} /> Export Backup (.json)
                    </button>
                  </li>
                  <li>
                    <label
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: '0.82rem',
                        color: 'rgba(250, 246, 248, 0.82)',
                        cursor: 'pointer'
                      }}
                    >
                      <Upload size={12} /> Import Backup (.json)
                      <input
                        type="file"
                        accept=".json,application/json"
                        onChange={onImportJson}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onResetLibrary}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                    >
                      <RotateCcw size={12} />
                      Restore Default Shelf
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer-stats-row">
              <div className="footer-stat-box">
                <strong>{readCount}</strong>
                <span>Already Read</span>
              </div>
              <div className="footer-stat-box">
                <strong>{toReadCount}</strong>
                <span>To Read Next</span>
              </div>
              <div className="footer-stat-box">
                <strong>{totalPages.toLocaleString()}</strong>
                <span>Pages Turned</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-shortcuts-strip" aria-label="Keyboard shortcuts">
          <span><kbd>/</kbd> Search</span>
          <span><kbd>A</kbd> Add Book</span>
          <span><kbd>S</kbd> Shelf View</span>
          <span><kbd>P</kbd> Passport</span>
          <span><kbd>W</kbd> Wrapped</span>
          <span><kbd>Q</kbd> Quiz</span>
          <span><kbd>T</kbd> Theme</span>
          <span><kbd>←</kbd><kbd>→</kbd> Flip Books</span>
        </div>

        {/* Bottom Colophon with Signature */}
        <div className="footer-bottom-bar">
          <div className="footer-signature-block">
            <span className="footer-sig-label">
              Curated with <Heart size={11} style={{ verticalAlign: '-1px', fill: '#D6E7C3', color: '#D6E7C3' }} /> by
            </span>
            <span className="footer-sig-name">
              Siddharth Jain
              <svg viewBox="0 0 180 14" className="footer-sig-flourish" aria-hidden="true">
                <path
                  d="M3 10 C46 2, 128 2, 177 8"
                  stroke="#D6E7C3"
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ opacity: 0.78, fontSize: '0.76rem' }}>bookheart.</span>
            <BookOpen size={16} />
            <Instagram size={16} />
            <Share2 size={16} />
          </div>
        </div>
      </div>

      <div className="footer-giant-watermark" aria-hidden="true">bookheart.</div>
    </footer>
  );
}
