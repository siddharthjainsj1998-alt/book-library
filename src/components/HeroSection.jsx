import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Sparkles,
  Plus,
  CloudRain,
  Award,
  Feather,
  Star,
  Library,
  ArrowDown
} from 'lucide-react';
import BookCover from './BookCover';

function MomentIcon({ motif, color }) {
  switch (motif) {
    case 'rain':
      return <CloudRain size={36} color={color} strokeWidth={1.4} opacity={0.85} />;
    case 'laurel':
      return <Award size={36} color={color} strokeWidth={1.4} opacity={0.85} />;
    case 'quill':
      return <Feather size={36} color={color} strokeWidth={1.4} opacity={0.85} />;
    case 'star':
      return <Star size={36} color={color} strokeWidth={1.4} opacity={0.85} />;
    default:
      return <Library size={36} color={color} strokeWidth={1.4} opacity={0.85} />;
  }
}

export function ReadingMomentsBand({ moments, onSelectMoment }) {
  const [startIdx, setStartIdx] = useState(0);
  const visibleCount = 4;
  const maxStart = Math.max(0, moments.length - visibleCount);
  const visibleMoments = moments.slice(startIdx, startIdx + visibleCount);

  return (
    <section className="moments-section-wrap" aria-label="Reading journal moments">
      <div className="container">
        <div className="spotlight-heading-row" style={{ marginBottom: 24 }}>
          <span className="spotlight-eyebrow">Reading Journal</span>
          <h2
            className="section-heading"
            style={{ marginBottom: 0, fontSize: 'clamp(1.7rem, 3vw, 2.2rem)' }}
          >
            Moments &amp; Highlights
          </h2>
        </div>

        <div className="moments-carousel-wrap">
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => setStartIdx((i) => Math.max(0, i - 1))}
            disabled={startIdx === 0}
            aria-label="Previous reading moments"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="moments-track">
            {visibleMoments.map((moment, idx) => (
              <motion.article
                key={moment.id}
                className="moment-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className="moment-card-art"
                  style={{
                    background: `linear-gradient(135deg, ${moment.bg} 0%, #3A2033 100%)`
                  }}
                >
                  <span className="moment-card-tag">{moment.tag}</span>
                  <MomentIcon motif={moment.motif} color={moment.accent} />
                </div>
                <div className="moment-card-body">
                  <p className="moment-card-title">{moment.title}</p>
                  <p className="moment-card-sub">{moment.subtitle}</p>
                  <button
                    type="button"
                    className="moment-more-btn"
                    onClick={() => onSelectMoment(moment)}
                  >
                    More...
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          <button
            type="button"
            className="carousel-arrow"
            onClick={() => setStartIdx((i) => Math.min(maxStart, i + 1))}
            disabled={startIdx >= maxStart}
            aria-label="Next reading moments"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

/**
 * A chunky, plump, rounded 3D miniature book mimicking the playful tactile
 * studio diorama style from the reference image — displaying the user's real novel cover!
 */
function ChunkyDioramaBook({ book, className = '', style = {}, onClick, label }) {
  if (!book) return null;
  const palette = book.palette || { bg: '#55324C', accent: '#D6E7C3', text: '#FAF6F8' };
  return (
    <motion.button
      type="button"
      className={`chunky-book ${className}`}
      style={{
        ...style,
        '--chunky-spine': palette.bg
      }}
      onClick={() => onClick && onClick(book)}
      aria-label={label || `Open ${book.title} by ${book.author}`}
      whileHover={{ y: -12, scale: 1.05, transition: { duration: 0.25 } }}
    >
      <div className="chunky-book-pages" aria-hidden="true" />
      <div className="chunky-book-face">
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.title}
            className="chunky-book-img"
          />
        ) : (
          <div className="chunky-book-fallback" style={{ background: palette.bg, color: palette.text }}>
            <span>{book.title}</span>
          </div>
        )}
        <div className="chunky-book-gloss" aria-hidden="true" />
      </div>
    </motion.button>
  );
}

export default function HeroSection({
  readBooks = [],
  readCount,
  toReadCount,
  totalPages,
  onOpenBook,
  onOpenAddModal,
  onEnterShelf
}) {
  const portalRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: portalRef,
    offset: ['start start', 'end end']
  });

  // Pick a rich cluster of real novels from the user's shelf for the tiered diorama
  const byId = (id, fallbackIdx) =>
    readBooks.find((b) => b.id === id) || readBooks[fallbackIdx % Math.max(1, readBooks.length)];

  const centerHeroBook = byId('morisaki-bookshop', 0);
  const leftFar = byId('twisted-love', 1);
  const leftBack = byId('wings-of-fire', 2);
  const leftMid = byId('verity', 3);
  const leftFront = byId('november-9', 4);
  const leftLow = byId('silent-patient', 5);

  const rightBack = byId('it-starts-with-us', 6);
  const rightMid = byId('the-stationery-shop', 7);
  const rightFar = byId('it-ends-with-us', 8);
  const rightFront = byId('atomic-habits', 9);
  const rightLow = byId('ugly-love', 10);
  const rightCorner = byId('why-i-am-an-atheist', 11);

  // ============== 3-STAGE CINEMATIC SCROLL CHOREOGRAPHY (Desktop + Mobile!) ==============
  // Stage 1 (0.00 -> 0.28): Header & outer books glide apart as we approach the center book
  const headerY = useTransform(scrollYProgress, [0, 0.16], [0, -64]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.13], [1, 0]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  const outerLeftX = useTransform(scrollYProgress, [0, 0.34], ['0vw', '-48vw']);
  const outerLeftMidX = useTransform(scrollYProgress, [0, 0.32], ['0vw', '-32vw']);
  const outerRightX = useTransform(scrollYProgress, [0, 0.34], ['0vw', '48vw']);
  const outerRightMidX = useTransform(scrollYProgress, [0, 0.32], ['0vw', '32vw']);
  const outerScale = useTransform(scrollYProgress, [0, 0.32], [1, 1.45]);
  const outerOpacity = useTransform(scrollYProgress, [0.06, 0.29], [1, 0]);
  const dioramaStageY = useTransform(scrollYProgress, [0, 0.28], [0, 32]);

  // Stage 2 (0.20 -> 0.68): Center book rises forward & PHYSICALLY OPENS from the center spine!
  const heroStageOpacity = useTransform(scrollYProgress, [0.16, 0.26, 0.72, 0.84], [0, 1, 1, 0]);
  const heroStageScale = useTransform(scrollYProgress, [0.16, 0.32, 0.62, 0.84], [0.52, 1.0, 1.12, 3.6]);
  const heroStageY = useTransform(scrollYProgress, [0.16, 0.32, 0.72], [38, 0, -24]);

  // Front hardcover cover hinges open (-176deg) + 3 inner parchment pages fan open!
  const coverRotateY = useTransform(scrollYProgress, [0.28, 0.50], [0, -176]);
  const fanPage1Y = useTransform(scrollYProgress, [0.32, 0.53], [0, -168]);
  const fanPage2Y = useTransform(scrollYProgress, [0.36, 0.56], [0, -158]);
  const fanPage3Y = useTransform(scrollYProgress, [0.40, 0.59], [0, -148]);
  const spreadTextOpacity = useTransform(scrollYProgress, [0.44, 0.56, 0.72], [0, 1, 0.2]);

  // Original center book fades seamlessly as the animated 3D opening book takes over
  const staticCenterOpacity = useTransform(scrollYProgress, [0.10, 0.19], [1, 0]);
  const staticCenterScale = useTransform(scrollYProgress, [0, 0.24], [1, 1.48]);

  // Stage 3 (0.64 -> 1.00): Dive inside the open book -> reveals Your Personal Bookshelf!
  const shelfOpacity = useTransform(scrollYProgress, [0.62, 0.84, 1], [0, 1, 1]);
  const shelfScale = useTransform(scrollYProgress, [0.62, 0.90], [0.84, 1]);
  const shelfY = useTransform(scrollYProgress, [0.62, 0.90], [34, 0]);

  const frontPointer = useTransform(scrollYProgress, (v) => (v < 0.20 ? 'auto' : 'none'));
  const shelfPointer = useTransform(scrollYProgress, (v) => (v > 0.72 ? 'auto' : 'none'));

  // Subtle step-stage label indicator during scrolling
  const previewBooks = readBooks.slice(0, 6);

  return (
    <section className="hero-portal-scroll hero-portal-scroll--tall" ref={portalRef} id="top">
      <div className="hero-portal-sticky hero-diorama-sticky">
        {/* Sunlit alabaster stepped studio backdrop (generated studio photography + soft CSS blend) */}
        <div className="diorama-studio-bg" aria-hidden="true">
          <img
            src="/assets/studio-shelf-bg.jpg"
            alt=""
            className="diorama-studio-img"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          {/* Subtle CSS window-pane dappled light fallback & depth wash */}
          <div className="diorama-window-wash" />
        </div>

        {/* ======= STAGE 3: Live Bookshelf Revealed AFTER Opening the Book ======= */}
        <motion.div
          className="hero-inner-shelf-reveal"
          style={{ opacity: shelfOpacity, scale: shelfScale, y: shelfY, pointerEvents: shelfPointer }}
          aria-label="Preview of your bookshelf inside the open book"
        >
          <div className="container" style={{ textAlign: 'center' }}>
            <span className="spotlight-eyebrow" style={{ display: 'block', marginBottom: 6 }}>
              Chapter I · Welcome Inside
            </span>
            <h2 className="hero-revealed-title">Your Personal Bookshelf</h2>
            <p className="hero-revealed-sub">
              {readCount} completed volumes · click any cover or scroll further to browse every shelf
            </p>

            <div className="hero-revealed-row">
              {previewBooks.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  className="hero-revealed-book"
                  onClick={() => onOpenBook(book)}
                  aria-label={`Open ${book.title}`}
                >
                  <div className="book-cover-stage">
                    <BookCover book={book} />
                  </div>
                </button>
              ))}
            </div>
            <div className="hero-wooden-ledge" aria-hidden="true" />

            <button
              type="button"
              className="pill-btn pill-btn--sage"
              style={{ marginTop: 22 }}
              onClick={onEnterShelf}
            >
              Explore Full Shelf
              <ChevronDown size={16} />
            </button>
          </div>
        </motion.div>

        {/* ======= STAGE 2: Interactive Scroll-Driven 3D Opening Book ======= */}
        <motion.div
          className="scroll-open-book-stage"
          style={{ opacity: heroStageOpacity, scale: heroStageScale, y: heroStageY }}
          aria-hidden="true"
        >
          <div className="scroll-book-3d">
            {/* Base open right page */}
            <div className="scroll-book-base-right">
              <motion.div className="scroll-book-inner-copy" style={{ opacity: spreadTextOpacity }}>
                <span className="scroll-copy-eyebrow">Opening the Archive</span>
                <h3 className="scroll-copy-title">{centerHeroBook?.title || 'bookheart.'}</h3>
                <p className="scroll-copy-author">by {centerHeroBook?.author || 'Curated Stories'}</p>
                <div className="scroll-copy-rule" />
                <p className="scroll-copy-quote">
                  “Every book opens a quiet doorway straight to the next story.”
                </p>
              </motion.div>
            </div>

            {/* Base open left endpaper */}
            <div className="scroll-book-base-left">
              <motion.div className="scroll-book-left-copy" style={{ opacity: spreadTextOpacity }}>
                <div className="scroll-mini-cover">
                  {centerHeroBook?.coverImage && (
                    <img src={centerHeroBook.coverImage} alt="" />
                  )}
                </div>
                <span className="scroll-left-tag">{readCount} Books Read</span>
              </motion.div>
            </div>

            {/* Spine shadow gutter */}
            <div className="scroll-book-gutter" />

            {/* 3 fanning parchment pages that curl open one after another */}
            <motion.div
              className="scroll-book-leaf scroll-book-leaf--paper"
              style={{ rotateY: fanPage3Y, zIndex: 12 }}
            >
              <div className="portal-curtain-lines" />
            </motion.div>
            <motion.div
              className="scroll-book-leaf scroll-book-leaf--paper"
              style={{ rotateY: fanPage2Y, zIndex: 13 }}
            >
              <div className="portal-curtain-lines" />
            </motion.div>
            <motion.div
              className="scroll-book-leaf scroll-book-leaf--paper"
              style={{ rotateY: fanPage1Y, zIndex: 14 }}
            >
              <div className="portal-curtain-lines" />
            </motion.div>

            {/* Front hardcover cover that hinges open on scroll */}
            <motion.div
              className="scroll-book-leaf scroll-book-leaf--cover"
              style={{ rotateY: coverRotateY, zIndex: 16 }}
            >
              {centerHeroBook?.coverImage ? (
                <img src={centerHeroBook.coverImage} alt="" className="scroll-cover-art" />
              ) : (
                <div className="scroll-cover-fallback">{centerHeroBook?.title}</div>
              )}
              <div className="chunky-book-gloss" />
            </motion.div>
          </div>
        </motion.div>

        {/* ======= STAGE 1: Initial Hero Wordmark + Chunky 3D Tiered Book Diorama ======= */}
        <motion.div
          className="container hero-diorama-front"
          style={{ pointerEvents: frontPointer }}
        >
          <motion.div
            className="hero-diorama-heading"
            style={{ y: headerY, opacity: headerOpacity }}
          >
            <h1 className="hero-title hero-title--diorama">
              book<span style={{ color: '#55324C' }}>heart</span><span style={{ color: '#709152' }}>.</span>
            </h1>
            <p className="hero-diorama-tagline">
              {readCount} stories read · {totalPages.toLocaleString()} pages turned · {toReadCount} queued next
            </p>
            <div className="hero-diorama-top-pills">
              <button
                type="button"
                className="pill-btn pill-btn--sage"
                style={{ padding: '7px 16px', fontSize: '0.8rem' }}
                onClick={() => onOpenAddModal('to-read')}
              >
                <Plus size={14} />
                Add Book by Name
              </button>
              <button
                type="button"
                className="pill-btn pill-btn--cream"
                style={{ padding: '7px 16px', fontSize: '0.8rem' }}
                onClick={onEnterShelf}
              >
                <Sparkles size={13} />
                Jump to Shelf
              </button>
            </div>
          </motion.div>

          {/* Tiered Stepped Chunky 3D Books Cluster sitting directly on the sunlit studio steps */}
          <motion.div className="diorama-cluster" style={{ y: dioramaStageY }}>

            {/* Far Left Group */}
            <motion.div
              className="diorama-slot diorama-slot--left-far"
              style={{ x: outerLeftX, scale: outerScale, opacity: outerOpacity }}
            >
              <ChunkyDioramaBook book={leftFar} onClick={onOpenBook} className="chunky-book--sm" />
            </motion.div>
            <motion.div
              className="diorama-slot diorama-slot--left-back"
              style={{ x: outerLeftX, scale: outerScale, opacity: outerOpacity }}
            >
              <ChunkyDioramaBook book={leftBack} onClick={onOpenBook} className="chunky-book--md" />
            </motion.div>
            <motion.div
              className="diorama-slot diorama-slot--left-mid"
              style={{ x: outerLeftMidX, scale: outerScale, opacity: outerOpacity }}
            >
              <ChunkyDioramaBook book={leftMid} onClick={onOpenBook} className="chunky-book--lg" />
            </motion.div>
            <motion.div
              className="diorama-slot diorama-slot--left-front"
              style={{ x: outerLeftMidX, scale: outerScale, opacity: outerOpacity }}
            >
              <ChunkyDioramaBook book={leftFront} onClick={onOpenBook} className="chunky-book--md" />
            </motion.div>
            <motion.div
              className="diorama-slot diorama-slot--left-low"
              style={{ x: outerLeftX, scale: outerScale, opacity: outerOpacity }}
            >
              <ChunkyDioramaBook book={leftLow} onClick={onOpenBook} className="chunky-book--xs" />
            </motion.div>

            {/* HERO CENTER BOOK (The one you scroll into & open!) */}
            <motion.div
              className="diorama-slot diorama-slot--center"
              style={{ opacity: staticCenterOpacity, scale: staticCenterScale }}
            >
              <ChunkyDioramaBook
                book={centerHeroBook}
                onClick={onOpenBook}
                className="chunky-book--hero"
                label={`Open ${centerHeroBook?.title || 'featured book'}`}
              />
            </motion.div>

            {/* Far Right Group */}
            <motion.div
              className="diorama-slot diorama-slot--right-mid"
              style={{ x: outerRightMidX, scale: outerScale, opacity: outerOpacity }}
            >
              <ChunkyDioramaBook book={rightFront} onClick={onOpenBook} className="chunky-book--md" />
            </motion.div>
            <motion.div
              className="diorama-slot diorama-slot--right-back"
              style={{ x: outerRightMidX, scale: outerScale, opacity: outerOpacity }}
            >
              <ChunkyDioramaBook book={rightBack} onClick={onOpenBook} className="chunky-book--sm" />
            </motion.div>
            <motion.div
              className="diorama-slot diorama-slot--right-front"
              style={{ x: outerRightX, scale: outerScale, opacity: outerOpacity }}
            >
              <ChunkyDioramaBook book={rightMid} onClick={onOpenBook} className="chunky-book--lg" />
            </motion.div>
            <motion.div
              className="diorama-slot diorama-slot--right-low"
              style={{ x: outerRightMidX, scale: outerScale, opacity: outerOpacity }}
            >
              <ChunkyDioramaBook book={rightLow} onClick={onOpenBook} className="chunky-book--xs" />
            </motion.div>
            <motion.div
              className="diorama-slot diorama-slot--right-far"
              style={{ x: outerRightX, scale: outerScale, opacity: outerOpacity }}
            >
              <ChunkyDioramaBook book={rightFar} onClick={onOpenBook} className="chunky-book--sm" />
            </motion.div>
            <motion.div
              className="diorama-slot diorama-slot--right-corner"
              style={{ x: outerRightX, scale: outerScale, opacity: outerOpacity }}
            >
              <ChunkyDioramaBook book={rightCorner} onClick={onOpenBook} className="chunky-book--md" />
            </motion.div>
          </motion.div>

          {/* Scroll cue pill */}
          <motion.div
            className="hero-scroll-cue hero-scroll-cue--diorama"
            style={{ opacity: hintOpacity }}
          >
            <button
              type="button"
              className="hero-floating-hint"
              onClick={onEnterShelf}
            >
              <BookOpen size={14} />
              Scroll into the books to open one &amp; enter your shelf
              <motion.span
                style={{ display: 'inline-flex' }}
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown size={13} />
              </motion.span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
