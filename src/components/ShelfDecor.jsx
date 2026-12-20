import React from 'react';
import { motion } from 'framer-motion';

/**
 * Cute trailing pothos plant in a matte terracotta/cream ceramic pot.
 * Gently sways on the shelf plank edge.
 */
export function TrailingPlant() {
  return (
    <motion.div
      className="shelf-decor shelf-decor--plant"
      aria-hidden="true"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      <svg viewBox="0 0 88 106" width="76" height="92" fill="none">
        {/* Soft contact shadow on plank */}
        <ellipse cx="44" cy="82" rx="22" ry="4" fill="rgba(54,28,48,0.16)" />

        {/* Gently swaying upper foliage */}
        <motion.g
          style={{ transformOrigin: '44px 48px' }}
          animate={{ rotate: [-1.8, 1.8, -1.8] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Stems */}
          <path d="M44 50 C40 38, 30 28, 22 22" stroke="#5B7940" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M44 50 C44 34, 46 20, 44 10" stroke="#5B7940" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M44 50 C52 38, 60 28, 68 24" stroke="#5B7940" strokeWidth="2.2" strokeLinecap="round" />

          {/* Leaves */}
          <path d="M22 22 C11 20, 12 31, 24 31 C28 31, 27 23, 22 22 Z" fill="#7D9F5D" />
          <path d="M31 35 C20 33, 22 44, 34 42 C38 41, 36 36, 31 35 Z" fill="#9BBD7B" />
          <path d="M44 10 C37 16, 41 26, 48 22 C53 19, 50 11, 44 10 Z" fill="#6F9050" />
          <path d="M45 27 C34 26, 34 36, 46 37 C54 37, 56 28, 45 27 Z" fill="#A9CA8B" />
          <path d="M68 24 C77 20, 77 32, 65 32 C61 32, 63 26, 68 24 Z" fill="#7D9F5D" />
          <path d="M58 37 C68 35, 69 45, 57 44 C52 43, 53 38, 58 37 Z" fill="#9BBD7B" />
        </motion.g>

        {/* Matte ribbed ceramic pot */}
        <path d="M25 50 H63 L58 80 Q44 85 30 80 Z" fill="#C48B73" />
        <path d="M22 46 H66 Q67 52 63 54 H25 Q21 52 22 46 Z" fill="#D29C84" />
        <path d="M35 54 L36 79 M44 54 V81 M53 54 L52 79" stroke="#AE735B" strokeWidth="1.2" opacity="0.5" />
        {/* Delicate cream stripe */}
        <path d="M27.5 64 Q44 68 60.5 64" stroke="#F7F1E8" strokeWidth="2.5" opacity="0.7" />

        {/* Gently draping vine over the shelf edge! */}
        <motion.g
          style={{ transformOrigin: '58px 52px' }}
          animate={{ rotate: [-2.5, 2.2, -2.5] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M58 52 C68 60, 72 74, 67 90 C65 95, 61 98, 58 100" stroke="#5B7940" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M68 66 C78 66, 77 75, 69 75 Z" fill="#8CAD6C" />
          <path d="M67 82 C76 84, 74 92, 66 90 Z" fill="#6F9050" />
          <path d="M58 100 C51 96, 52 88, 60 92 Z" fill="#A9CA8B" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

/**
 * Tiny plump potted succulent + warm glowing brass/plum jar candle.
 */
export function SucculentAndCandle() {
  return (
    <motion.div
      className="shelf-decor shelf-decor--duo"
      aria-hidden="true"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      <svg viewBox="0 0 96 86" width="84" height="76" fill="none">
        {/* Shadows */}
        <ellipse cx="30" cy="80" rx="18" ry="3.5" fill="rgba(54,28,48,0.16)" />
        <ellipse cx="70" cy="80" rx="16" ry="3.5" fill="rgba(54,28,48,0.16)" />

        {/* Soft ambient candle glow halo */}
        <motion.circle
          cx="70"
          cy="34"
          r="22"
          fill="#FFE3A8"
          animate={{ opacity: [0.22, 0.36, 0.2], scale: [0.94, 1.08, 0.94] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '70px 34px' }}
        />

        {/* Succulent pot (dusty plum-mauve) */}
        <path d="M16 56 H44 L41 79 Q30 82 19 79 Z" fill="#8C6B82" />
        <rect x="14" y="52" width="32" height="6" rx="3" fill="#A38399" />
        {/* Succulent rosette petals */}
        <ellipse cx="22" cy="48" rx="6" ry="4" transform="rotate(-24 22 48)" fill="#7D9F5D" />
        <ellipse cx="38" cy="48" rx="6" ry="4" transform="rotate(24 38 48)" fill="#7D9F5D" />
        <ellipse cx="30" cy="44" rx="7" ry="4.5" fill="#9BBD7B" />
        <ellipse cx="25" cy="42" rx="5" ry="4" transform="rotate(-35 25 42)" fill="#B4D198" />
        <ellipse cx="35" cy="42" rx="5" ry="4" transform="rotate(35 35 42)" fill="#B4D198" />
        <circle cx="30" cy="40" r="3.5" fill="#D6E7C3" />

        {/* Candle jar (cream alabaster) */}
        <rect x="57" y="49" width="26" height="30" rx="5" fill="#FAF5EC" stroke="#D5C6CF" strokeWidth="1.2" />
        <rect x="57" y="61" width="26" height="10" fill="#55324C" opacity="0.88" />
        <line x1="63" y1="66" x2="77" y2="66" stroke="#D6E7C3" strokeWidth="1.4" strokeLinecap="round" />
        {/* Wick */}
        <line x1="70" y1="49" x2="70" y2="43" stroke="#3B2034" strokeWidth="1.5" strokeLinecap="round" />
        {/* Flickering flame */}
        <motion.path
          d="M70 30 C74 35, 75 40, 70 43 C65 40, 66 35, 70 30 Z"
          fill="#F5A64B"
          style={{ transformOrigin: '70px 42px' }}
          animate={{ scaleY: [1, 1.12, 0.96, 1.08, 1], rotate: [-2, 2, -1, 1.5, -2] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path d="M70 35 C72 37.5, 72.5 40, 70 41.8 C67.5 40, 68 37.5, 70 35 Z" fill="#FFF4D2" />
      </svg>
    </motion.div>
  );
}

/**
 * Adorable sleeping calico/cream bookshop cat curled peacefully on the shelf plank,
 * complete with gentle breathing belly, floating zzz's, and a purr click interaction!
 */
export function SleepingCat({ onPet }) {
  return (
    <motion.button
      type="button"
      className="shelf-decor shelf-decor--cat"
      onClick={onPet}
      title="Shhh… tap gently to pet Mochi"
      aria-label="Sleeping bookshop cat Mochi — tap to pet"
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      <svg viewBox="0 0 112 76" width="102" height="70" fill="none">
        {/* Soft shadow */}
        <ellipse cx="56" cy="68" rx="40" ry="4.5" fill="rgba(54,28,48,0.18)" />

        {/* Curling tail wrapping softly forward */}
        <motion.path
          d="M84 58 C98 58, 102 65, 92 67 C82 69, 64 67, 56 66"
          stroke="#D79E6B"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          style={{ transformOrigin: '84px 60px' }}
          animate={{ rotate: [-1.5, 2.5, -1.5] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Breathing curled body */}
        <motion.g
          style={{ transformOrigin: '58px 66px' }}
          animate={{ scaleY: [1, 1.045, 1], scaleX: [1, 0.99, 1] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M28 65 C26 42, 46 31, 68 33 C84 35, 92 48, 88 64 Q58 69 28 65 Z"
            fill="#F4E6D4"
          />
          {/* Cozy ginger & plum-brown tabby patches */}
          <path d="M48 33 C60 31, 74 34, 78 44 C70 46, 56 46, 48 33 Z" fill="#D79E6B" />
          <path d="M74 44 C82 43, 88 50, 86 60 C78 58, 72 52, 74 44 Z" fill="#6F4C5D" opacity="0.65" />
          {/* Little tabby stripes */}
          <path d="M56 38 L58 43 M63 36 L65 42 M70 38 L71 43" stroke="#B67B49" strokeWidth="1.8" strokeLinecap="round" />
        </motion.g>

        {/* Resting head tucked on paws */}
        <g>
          {/* Ears */}
          <path d="M26 43 L22 31 L34 37 Z" fill="#D79E6B" />
          <path d="M26.5 40 L24.5 33.5 L31.5 37.5 Z" fill="#EBBFB4" />
          <path d="M42 38 L46 29 L50 40 Z" fill="#F4E6D4" />
          <path d="M44 37 L46 32 L48 38 Z" fill="#EBBFB4" />
          {/* Head shape */}
          <ellipse cx="37" cy="51" rx="16.5" ry="13.5" fill="#F7ECE0" />
          {/* Cheek patch */}
          <path d="M22 46 C26 40, 34 40, 34 48 C30 52, 23 51, 22 46 Z" fill="#D79E6B" opacity="0.85" />
          {/* Closed sleepy crescent eyes */}
          <path d="M29 52 Q32.5 55.5 36 52" stroke="#3B2034" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M40 52 Q43.5 55.5 47 52" stroke="#3B2034" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          {/* Tiny pink nose */}
          <path d="M36.5 56 Q38 57.6 39.5 56" fill="#D88E8E" />
          {/* Rosy cheeks */}
          <ellipse cx="27" cy="55.5" rx="2.6" ry="1.4" fill="#E7B3B3" opacity="0.55" />
          <ellipse cx="48.5" cy="55.5" rx="2.6" ry="1.4" fill="#E7B3B3" opacity="0.55" />
          {/* Tiny tucked white paw */}
          <ellipse cx="33" cy="64.5" rx="6.5" ry="3.2" fill="#FFF9F3" stroke="#E0CFC0" strokeWidth="1" />
        </g>

        {/* Floating peaceful Zzz letters */}
        <motion.text
          x="49"
          y="29"
          fontFamily="Fraunces, Georgia, serif"
          fontStyle="italic"
          fontSize="11"
          fontWeight="600"
          fill="#55324C"
          animate={{ y: [30, 17, 8], x: [49, 53, 57], opacity: [0, 0.85, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeOut' }}
        >
          z
        </motion.text>
        <motion.text
          x="58"
          y="24"
          fontFamily="Fraunces, Georgia, serif"
          fontStyle="italic"
          fontSize="14"
          fontWeight="600"
          fill="#7D5473"
          animate={{ y: [25, 11, 2], x: [58, 63, 68], opacity: [0, 0.78, 0] }}
          transition={{ duration: 3.4, delay: 1.15, repeat: Infinity, ease: 'easeOut' }}
        >
          Z
        </motion.text>
      </svg>
    </motion.button>
  );
}

/**
 * Cozy steaming ceramic tea mug resting beside the books.
 */
export function SteamingMug() {
  return (
    <motion.div
      className="shelf-decor shelf-decor--mug"
      aria-hidden="true"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      <svg viewBox="0 0 68 78" width="58" height="68" fill="none">
        <ellipse cx="32" cy="72" rx="18" ry="3.5" fill="rgba(54,28,48,0.16)" />
        {/* Delicate curling steam wisps */}
        <motion.path
          d="M24 34 C20 26, 28 20, 24 12"
          stroke="#9C8496"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          animate={{ y: [0, -5, -9], opacity: [0, 0.55, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
        />
        <motion.path
          d="M36 33 C40 25, 32 19, 36 10"
          stroke="#7D9F5D"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          animate={{ y: [0, -5, -9], opacity: [0, 0.5, 0] }}
          transition={{ duration: 2.8, delay: 1.1, repeat: Infinity, ease: 'easeOut' }}
        />
        {/* Handle */}
        <path d="M46 44 C56 44, 56 62, 46 62" stroke="#D9C5CE" strokeWidth="4.2" fill="none" strokeLinecap="round" />
        {/* Mug body */}
        <path d="M16 39 H48 L46 67 Q32 72 18 67 Z" fill="#FAF5EC" stroke="#D5C6CF" strokeWidth="1.2" />
        <ellipse cx="32" cy="39" rx="16" ry="3.2" fill="#8C624A" />
        {/* Soft pistachio leaf decal */}
        <path d="M24 53 Q32 57 40 53" stroke="#9BBD7B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <circle cx="32" cy="60" r="2" fill="#55324C" opacity="0.65" />
      </svg>
    </motion.div>
  );
}
