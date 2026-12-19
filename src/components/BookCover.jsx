import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function CoverMotif({ style, accent, secondary }) {
  switch (style) {
    case 'crest':
      return (
        <svg viewBox="0 0 80 80" width="60" height="60" fill="none" aria-hidden="true">
          <path
            d="M40 10 L62 19 V40 C62 56 50 66 40 71 C30 66 18 56 18 40 V19 L40 10Z"
            stroke={accent}
            strokeWidth="1.6"
            fill={secondary || 'rgba(255,255,255,0.06)'}
          />
          <path d="M40 20 L44 33 L57 35 L46 43 L49 56 L40 49 L31 56 L34 43 L23 35 L36 33 Z" fill={accent} opacity="0.88" />
        </svg>
      );
    case 'eye':
      return (
        <svg viewBox="0 0 90 60" width="68" height="46" fill="none" aria-hidden="true">
          <path
            d="M8 30 C22 10, 68 10, 82 30 C68 50, 22 50, 8 30 Z"
            stroke={accent}
            strokeWidth="2.5"
            fill="rgba(0,0,0,0.22)"
          />
          <circle cx="45" cy="30" r="11" fill={accent} />
          <circle cx="45" cy="30" r="4.5" fill="#F4EDE2" opacity="0.85" />
          <line x1="12" y1="6" x2="78" y2="54" stroke="#F4EDE2" strokeWidth="1" opacity="0.3" />
        </svg>
      );
    case 'deco':
      return (
        <svg viewBox="0 0 80 80" width="62" height="62" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="40" height="40" transform="rotate(45 40 40)" stroke={accent} strokeWidth="1.4" />
          <rect x="27" y="27" width="26" height="26" transform="rotate(45 40 40)" stroke={accent} strokeWidth="1.1" opacity="0.7" />
          <circle cx="40" cy="40" r="9" fill={secondary || accent} opacity="0.85" />
          <line x1="40" y1="4" x2="40" y2="76" stroke={accent} strokeWidth="1" opacity="0.55" />
        </svg>
      );
    case 'portrait':
      return (
        <svg viewBox="0 0 80 96" width="56" height="68" fill="none" aria-hidden="true">
          <rect x="12" y="10" width="56" height="76" rx="3" stroke={accent} strokeWidth="2.2" fill={secondary || 'rgba(0,0,0,0.25)'} />
          <ellipse cx="40" cy="46" rx="19" ry="25" stroke={accent} strokeWidth="1.3" opacity="0.8" />
          <circle cx="40" cy="38" r="8" fill={accent} opacity="0.5" />
          <path d="M27 64 C29 52, 51 52, 53 64" fill={accent} opacity="0.4" />
        </svg>
      );
    case 'floral':
      return (
        <svg viewBox="0 0 80 80" width="58" height="58" fill="none" aria-hidden="true">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="40"
              cy="22"
              rx="6"
              ry="14"
              fill={accent}
              opacity="0.9"
              transform={`rotate(${deg} 40 40)`}
            />
          ))}
          <circle cx="40" cy="40" r="8" fill={secondary || '#C9B349'} />
        </svg>
      );
    case 'flame':
      return (
        <svg viewBox="0 0 80 80" width="56" height="56" fill="none" aria-hidden="true">
          <path
            d="M40 12 C48 25, 62 34, 58 51 C55 62, 47 68, 40 68 C33 68, 25 62, 22 51 C18 35, 32 28, 40 12 Z"
            fill={accent}
          />
          <path
            d="M40 30 C45 38, 50 44, 48 53 C46 60, 43 63, 40 63 C37 63, 34 60, 32 53 C30 44, 35 39, 40 30 Z"
            fill={secondary || '#F4EDE2'}
            opacity="0.88"
          />
        </svg>
      );
    case 'medallion':
      return (
        <svg viewBox="0 0 80 80" width="58" height="58" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="26" stroke={accent} strokeWidth="2" />
          <polygon points="40,16 58,40 40,64 22,40" stroke={accent} strokeWidth="1.4" fill="rgba(255,255,255,0.06)" />
          <circle cx="40" cy="40" r="5" fill={accent} />
        </svg>
      );
    case 'marsh':
      return (
        <svg viewBox="0 0 90 70" width="66" height="52" fill="none" aria-hidden="true">
          <path d="M8 52 Q28 42, 46 50 T84 48" stroke={accent} strokeWidth="1.8" opacity="0.85" />
          <path d="M10 60 Q32 52, 54 58 T82 56" stroke={accent} strokeWidth="1.2" opacity="0.55" />
          <path d="M26 26 Q38 14, 52 24 Q64 16, 70 28" stroke={accent} strokeWidth="1.5" />
          <circle cx="45" cy="30" r="9" fill={accent} opacity="0.28" />
        </svg>
      );
    case 'bloom':
      return (
        <svg viewBox="0 0 80 80" width="58" height="58" fill="none" aria-hidden="true">
          <path d="M40 66 V36" stroke={accent} strokeWidth="1.8" />
          <circle cx="40" cy="30" r="11" fill={accent} opacity="0.85" />
          <circle cx="29" cy="35" r="8" fill={accent} opacity="0.6" />
          <circle cx="51" cy="35" r="8" fill={accent} opacity="0.6" />
          <circle cx="40" cy="20" r="7" fill={accent} opacity="0.7" />
        </svg>
      );
    case 'portal':
      return (
        <svg viewBox="0 0 80 80" width="58" height="58" fill="none" aria-hidden="true">
          <path d="M20 68 V34 A20 20 0 0 1 60 34 V68" stroke={accent} strokeWidth="2" />
          <path d="M28 68 V36 A12 12 0 0 1 52 36 V68" stroke={accent} strokeWidth="1.2" opacity="0.75" />
          <circle cx="40" cy="36" r="5" fill={accent} />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 80 80" width="58" height="58" fill="none" aria-hidden="true">
          <path d="M16 66 V38 A24 24 0 0 1 64 38 V66" stroke={accent} strokeWidth="1.8" />
          <path d="M26 66 V40 A14 14 0 0 1 54 40 V66" stroke={accent} strokeWidth="1.4" opacity="0.8" />
          <path d="M34 66 V42 A6 6 0 0 1 46 42 V66" fill={accent} opacity="0.26" />
          <line x1="12" y1="66" x2="68" y2="66" stroke={accent} strokeWidth="1.6" />
        </svg>
      );
    case 'dunes':
      return (
        <svg viewBox="0 0 90 70" width="68" height="52" fill="none" aria-hidden="true">
          <circle cx="62" cy="20" r="9" fill={accent} opacity="0.85" />
          <path d="M6 52 Q28 28, 52 46 T84 44 V62 H6 Z" fill={accent} opacity="0.35" />
          <path d="M6 62 Q38 40, 84 56 V66 H6 Z" fill={secondary || accent} opacity="0.75" />
        </svg>
      );
    case 'minimal':
    default:
      return (
        <svg viewBox="0 0 80 56" width="56" height="40" fill="none" aria-hidden="true">
          <circle cx="28" cy="28" r="14" stroke={accent} strokeWidth="1.6" />
          <circle cx="44" cy="28" r="14" stroke={accent} strokeWidth="1.4" opacity="0.7" />
          <circle cx="58" cy="28" r="4" fill={accent} />
        </svg>
      );
  }
}

export default function BookCover({ book, mini = false, className = '' }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [book?.coverImage]);

  const palette = book.palette || {
    bg: '#55324C',
    accent: '#D6E7C3',
    text: '#FAF6F8',
    secondary: '#3A2033'
  };

  const showImage = Boolean(book.coverImage && !imgError);

  return (
    <motion.div
      className={`book-cover-3d ${mini ? 'book-cover-3d--mini' : ''} ${className}`}
      style={{
        background: `linear-gradient(155deg, ${palette.bg} 0%, ${palette.secondary || palette.bg} 125%)`,
        color: palette.text
      }}
    >
      {showImage ? (
        <img
          src={book.coverImage}
          alt={`${book.title} by ${book.author} cover`}
          className="book-cover-img"
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        <>
          <div className="book-cover-border" style={{ color: palette.accent }} />
          <div className="book-cover-content">
            <div className="book-cover-author" style={{ color: palette.accent }}>
              {book.author || 'Unknown Author'}
            </div>

            <div className="book-cover-motif">
              <CoverMotif
                style={book.coverStyle || 'minimal'}
                accent={palette.accent}
                secondary={palette.secondary}
              />
            </div>

            <div>
              <div
                className="book-cover-title"
                style={{
                  fontSize: mini
                    ? '0.68rem'
                    : (book.title || '').length > 26
                      ? '0.88rem'
                      : (book.title || '').length > 16
                        ? '1rem'
                        : '1.18rem',
                  color: palette.text
                }}
              >
                {book.title || 'Untitled Book'}
              </div>
              {!mini && (
                <div
                  style={{
                    width: '26px',
                    height: '1px',
                    background: palette.accent,
                    margin: '8px auto 0',
                    opacity: 0.65
                  }}
                />
              )}
            </div>
          </div>
        </>
      )}
      <div className="book-cover-spine-crease" />
      <div className="book-cover-sheen" />
    </motion.div>
  );
}
