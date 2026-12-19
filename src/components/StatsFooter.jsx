import React from 'react';
import { RotateCcw, Instagram, BookOpen, Heart, Share2 } from 'lucide-react';

export default function StatsFooter({
  readCount,
  toReadCount,
  totalPages,
  onNavigate,
  onOpenAddModal,
  onResetLibrary
}) {
  const yearlyGoal = 24;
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
        <div className="footer-grid">
          {/* Yearly Goal Ring Card (Inspired by reference QR card) */}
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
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
                      Featured Read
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
                    <button type="button" onClick={() => onNavigate('404-preview')}>
                      Preview 404 Page
                    </button>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <h4>Archive</h4>
                <ul>
                  <li>
                    <span style={{ fontSize: '0.82rem', color: 'rgba(250, 246, 248, 0.82)' }}>
                      Saved locally in browser
                    </span>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onResetLibrary}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                    >
                      <RotateCcw size={12} />
                      Restore Demo Shelf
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

          {/* Aesthetic Minimal Reading Map Graphic (Inspired by reference bottom-right map tile) */}
          <div className="footer-map-card" aria-label="Decorative literary neighborhood map">
            <svg viewBox="0 0 260 156" width="100%" height="156" style={{ display: 'block' }}>
              <rect width="260" height="156" fill="#EFEAE3" />
              <path d="M0 30 L260 72 M0 94 L260 40 M50 0 L108 156 M168 0 L132 156 M220 0 L248 156" stroke="#FFFFFF" strokeWidth="7" />
              <path d="M18 124 L260 112" stroke="#FFFFFF" strokeWidth="5" />
              <rect x="64" y="54" width="46" height="32" rx="4" fill="#D6E7C3" opacity="0.85" />
              <rect x="166" y="76" width="48" height="28" rx="4" fill="#D6E7C3" opacity="0.7" />
              <circle cx="122" cy="68" r="9" fill="#55324C" />
              <circle cx="122" cy="68" r="3.5" fill="#D6E7C3" />
              <circle cx="72" cy="40" r="6" fill="#998191" />
              <circle cx="204" cy="96" r="6" fill="#998191" />
              <text x="14" y="144" fontFamily="DM Sans, sans-serif" fontSize="9.5" fill="#433B42" fontWeight="600">
                bookheart. reading corners
              </text>
            </svg>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>
            Made with <Heart size={12} style={{ verticalAlign: '-2px', fill: '#D6E7C3', color: '#D6E7C3' }} /> for quiet afternoons &amp; dog-eared pages · bookheart.
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <BookOpen size={16} />
            <Instagram size={16} />
            <Share2 size={16} />
          </div>
        </div>
      </div>
    </footer>
  );
}
