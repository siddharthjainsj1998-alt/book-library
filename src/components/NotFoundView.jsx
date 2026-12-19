import React from 'react';
import { motion } from 'framer-motion';

export default function NotFoundView({ onBackHome }) {
  return (
    <section className="notfound-section">
      <svg
        className="hero-wave-bg"
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect width="1440" height="720" fill="#F7F3EE" />
        <ellipse cx="720" cy="340" rx="280" ry="200" fill="#DCEBC9" opacity="0.65" />
        <path
          d="M0 490 C320 430, 560 580, 960 440 C1180 360, 1340 240, 1440 160 L1440 720 L0 720 Z"
          fill="#E5F0D8"
        />
      </svg>

      <motion.div
        style={{ position: 'relative', zIndex: 2 }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.65rem',
            fontWeight: 700,
            color: 'var(--ink)',
            marginBottom: 8
          }}
        >
          book<span style={{ color: '#55324C' }}>heart</span><span style={{ color: '#709152' }}>.</span>
        </p>

        <div className="notfound-digits" aria-label="404">
          404
        </div>

        <img
          src="/assets/hero-book.png"
          alt="Open book with fanned pages"
          className="notfound-book-img"
        />

        <p className="notfound-caption">
          Oh no, that page doesn’t seem to exist.
        </p>

        <button
          type="button"
          className="pill-btn pill-btn--sage"
          onClick={onBackHome}
        >
          Back to main menu
        </button>
      </motion.div>
    </section>
  );
}
