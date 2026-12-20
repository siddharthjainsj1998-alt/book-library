import React, { useEffect, useRef } from 'react';

/**
 * Serene, lightweight HTML5 canvas pond ripple overlay harmonizing with
 * bookheart.'s Deep Plum (#55324C), Dusty Mauve (#9C7C92), and Soft Pistachio (#B5D099) palette.
 * Uses pointer-events: none so all clicks, scrolls, and book interactions pass straight through.
 */
export default function PondRippleLayer({ enabled = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const ripples = [];
    const MAX_RIPPLES = 38;
    let lastTrailTime = 0;
    let lastTrailX = -999;
    let lastTrailY = -999;
    let lastAmbientTime = performance.now();

    // Harmonious soft palette tints
    const TINTS = [
      { ring: '85, 50, 76', glow: '214, 231, 195' },   // Plum ring + Pistachio shimmer
      { ring: '104, 138, 72', glow: '229, 240, 216' }, // Soft botanical water ring
      { ring: '132, 98, 122', glow: '247, 243, 238' }  // Dusty mauve + alabaster glint
    ];

    const spawnRippleCluster = (x, y, strength = 'tap') => {
      const tint = TINTS[Math.floor(Math.random() * TINTS.length)];
      const now = performance.now();

      if (strength === 'tap') {
        // Expressive 3-ring stone drop
        [0, 140, 300].forEach((delay, idx) => {
          ripples.push({
            x,
            y,
            born: now + delay,
            life: 1650 + idx * 320,
            startR: 4 + idx * 3,
            endR: 130 + idx * 38,
            baseAlpha: idx === 0 ? 0.36 : idx === 1 ? 0.24 : 0.15,
            lineWidth: idx === 0 ? 2.1 : idx === 1 ? 1.5 : 1.0,
            ringRGB: tint.ring,
            glowRGB: tint.glow,
            shimmer: idx === 0
          });
        });
      } else if (strength === 'trail') {
        // Delicate cursor wake ring
        ripples.push({
          x,
          y,
          born: now,
          life: 1050,
          startR: 3,
          endR: 62,
          baseAlpha: 0.19,
          lineWidth: 1.25,
          ringRGB: tint.ring,
          glowRGB: tint.glow,
          shimmer: false
        });
      } else {
        // Ambient whisper raindrop
        [0, 220].forEach((delay, idx) => {
          ripples.push({
            x,
            y,
            born: now + delay,
            life: 2100 + idx * 450,
            startR: 4,
            endR: 108 + idx * 34,
            baseAlpha: idx === 0 ? 0.2 : 0.11,
            lineWidth: idx === 0 ? 1.35 : 0.9,
            ringRGB: tint.ring,
            glowRGB: tint.glow,
            shimmer: idx === 0
          });
        });
      }

      if (ripples.length > MAX_RIPPLES) {
        ripples.splice(0, ripples.length - MAX_RIPPLES);
      }
    };

    const handlePointerDown = (e) => {
      spawnRippleCluster(e.clientX, e.clientY, 'tap');
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return; // Touch screens get clean tap ripples instead
      const now = performance.now();
      const dx = e.clientX - lastTrailX;
      const dy = e.clientY - lastTrailY;
      const dist = Math.hypot(dx, dy);
      if (now - lastTrailTime > 85 && dist > 26) {
        spawnRippleCluster(e.clientX, e.clientY, 'trail');
        lastTrailTime = now;
        lastTrailX = e.clientX;
        lastTrailY = e.clientY;
      }
    };

    // Trigger one gentle greeting droplet right after mount
    const greetTimer = window.setTimeout(() => {
      spawnRippleCluster(width * 0.5, height * 0.56, 'ambient');
    }, 650);

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle ambient raindrop every ~3.4 seconds
      if (now - lastAmbientTime > 3400 && !document.hidden) {
        lastAmbientTime = now;
        const rx = width * (0.12 + Math.random() * 0.76);
        const ry = height * (0.18 + Math.random() * 0.68);
        spawnRippleCluster(rx, ry, 'ambient');
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        if (now < r.born) continue;

        const t = (now - r.born) / r.life;
        if (t >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        // Smooth decelerating water wave curve
        const easeOut = 1 - Math.pow(1 - t, 3);
        const radius = r.startR + (r.endR - r.startR) * easeOut;
        const alpha = r.baseAlpha * Math.pow(1 - t, 1.55);

        // Soft caustic glow halo inside leading wave
        if (r.shimmer && t < 0.55) {
          const glowAlpha = alpha * 0.45 * (1 - t / 0.55);
          const grad = ctx.createRadialGradient(
            r.x,
            r.y,
            Math.max(0, radius * 0.62),
            r.x,
            r.y,
            radius
          );
          grad.addColorStop(0, `rgba(${r.glowRGB}, 0)`);
          grad.addColorStop(0.75, `rgba(${r.glowRGB}, ${glowAlpha})`);
          grad.addColorStop(1, `rgba(${r.glowRGB}, 0)`);
          ctx.beginPath();
          ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        // Crisp concentric primary water ring
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r.ringRGB}, ${alpha})`;
        ctx.lineWidth = r.lineWidth * (1 - t * 0.35);
        ctx.stroke();

        // Delicate bright inner highlight crest
        if (radius > 10) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, radius - 2.6, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
          ctx.lineWidth = Math.max(0.6, r.lineWidth * 0.45);
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.clearTimeout(greetTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pond-ripple-canvas"
      aria-hidden="true"
    />
  );
}
