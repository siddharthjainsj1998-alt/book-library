import React, { useEffect, useRef } from 'react';

/**
 * Lightweight optional seasonal ambient particles overlay:
 * 'off' | 'blossoms' | 'leaves' | 'rain' | 'snow'
 * Pure 2D canvas, pointer-events: none, respects prefers-reduced-motion.
 */
export default function SeasonalOverlay({ mode = 'off' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (mode === 'off') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = null;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = mode === 'rain' ? 48 : mode === 'snow' ? 38 : 22;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: mode === 'rain' ? 14 + Math.random() * 14 : mode === 'snow' ? 2.2 + Math.random() * 3.6 : 6 + Math.random() * 6,
      vx: mode === 'rain' ? -1.4 : (Math.random() - 0.5) * 0.7,
      vy: mode === 'rain' ? 7 + Math.random() * 4 : mode === 'snow' ? 0.8 + Math.random() * 1.1 : 0.7 + Math.random() * 0.9,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      wobble: Math.random() * Math.PI * 2,
      color:
        mode === 'blossoms'
          ? Math.random() > 0.45 ? 'rgba(235, 190, 204, 0.78)' : 'rgba(248, 224, 232, 0.75)'
          : mode === 'leaves'
            ? Math.random() > 0.5 ? 'rgba(196, 126, 78, 0.72)' : 'rgba(168, 92, 62, 0.68)'
            : mode === 'snow'
              ? 'rgba(255, 255, 255, 0.78)'
              : 'rgba(145, 132, 160, 0.34)'
    }));

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.wobble += 0.02;
        p.x += p.vx + (mode === 'rain' ? 0 : Math.sin(p.wobble) * 0.45);
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y > h + 24) {
          p.y = -20;
          p.x = Math.random() * w;
        }
        if (p.x < -30) p.x = w + 20;
        if (p.x > w + 30) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        if (mode === 'rain') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(-3, p.size);
          ctx.stroke();
        } else if (mode === 'snow') {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.rotate(p.angle);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [mode]);

  if (mode === 'off') return null;

  return <canvas ref={canvasRef} className="seasonal-canvas" aria-hidden="true" />;
}
