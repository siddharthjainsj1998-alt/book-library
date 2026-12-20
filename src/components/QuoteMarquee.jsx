import React from 'react';
import { motion } from 'framer-motion';

const DEFAULT_LINES = [
  '“When you’re sad, you should always go somewhere where books are waiting for you.” — Satoshi Yagisawa',
  '“We lose ourselves in books, we find ourselves there too.”',
  '“The beauty of the House is immeasurable; its kindness infinite.” — Susanna Clarke',
  '“It does not do to dwell on dreams and forget to live.”',
  '“Stuff your eyes with wonder, live as if you’d drop dead in ten seconds.” — Ray Bradbury',
  '“A room without books is like a body without a soul.” — Cicero'
];

export default function QuoteMarquee({ books = [] }) {
  const dynamicQuotes = books
    .filter((b) => b.quotes && b.quotes[0])
    .slice(0, 6)
    .map((b) => `“${b.quotes[0]}” — ${b.author}`);

  const lines = dynamicQuotes.length >= 4 ? dynamicQuotes : DEFAULT_LINES;
  const track = [...lines, ...lines];

  return (
    <div className="quote-marquee-band" aria-label="Curated literary quotes ticker">
      <div className="quote-marquee-track">
        {track.map((line, idx) => (
          <span key={idx} className="quote-marquee-item">
            <motion.span
              className="quote-marquee-star"
              animate={{ rotate: [0, 90, 180] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            >
              ✦
            </motion.span>
            <span>{line}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
