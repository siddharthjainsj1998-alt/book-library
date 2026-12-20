// Pure procedural Web Audio API soundscape generator.
// 100% free, zero external downloads, zero copyrighted audio files.

let audioCtx = null;
let rainNodes = null;
let fireNodes = null;
let pageSoundsEnabled = true;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function createNoiseBuffer(ctx, durationSec = 4, type = 'pink') {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * durationSec;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  if (type === 'pink') {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
      b6 = white * 0.115926;
    }
  } else {
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (last + 0.02 * white) / 1.02;
      last = data[i];
      data[i] *= 2.4;
    }
  }
  return buffer;
}

export function setRainActive(active) {
  if (!active) {
    if (rainNodes) {
      try {
        rainNodes.gain.gain.setTargetAtTime(0, rainNodes.ctx.currentTime, 0.25);
        const toStop = rainNodes.src;
        setTimeout(() => { try { toStop.stop(); } catch {} }, 400);
      } catch {}
      rainNodes = null;
    }
    return;
  }
  const ctx = getCtx();
  if (!ctx || rainNodes) return;

  const src = ctx.createBufferSource();
  src.buffer = createNoiseBuffer(ctx, 5, 'pink');
  src.loop = true;

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 1150;

  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 260;

  const gain = ctx.createGain();
  gain.gain.value = 0.0001;
  gain.gain.setTargetAtTime(0.24, ctx.currentTime, 0.6);

  src.connect(hp);
  hp.connect(lp);
  lp.connect(gain);
  gain.connect(ctx.destination);
  src.start();
  rainNodes = { ctx, src, gain };
}

export function setFireplaceActive(active) {
  if (!active) {
    if (fireNodes) {
      try {
        clearInterval(fireNodes.crackleTimer);
        fireNodes.gain.gain.setTargetAtTime(0, fireNodes.ctx.currentTime, 0.25);
        const toStop = fireNodes.src;
        setTimeout(() => { try { toStop.stop(); } catch {} }, 400);
      } catch {}
      fireNodes = null;
    }
    return;
  }
  const ctx = getCtx();
  if (!ctx || fireNodes) return;

  const src = ctx.createBufferSource();
  src.buffer = createNoiseBuffer(ctx, 5, 'brown');
  src.loop = true;

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 290;

  const gain = ctx.createGain();
  gain.gain.value = 0.0001;
  gain.gain.setTargetAtTime(0.18, ctx.currentTime, 0.6);

  src.connect(lp);
  lp.connect(gain);
  gain.connect(ctx.destination);
  src.start();

  // Soft randomized ember crackle pops
  const crackleTimer = window.setInterval(() => {
    if (!fireNodes || Math.random() > 0.55) return;
    try {
      const pop = ctx.createBufferSource();
      const b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.025), ctx.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.18));
      }
      pop.buffer = b;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1800 + Math.random() * 1900;
      const pg = ctx.createGain();
      pg.gain.value = 0.04 + Math.random() * 0.05;
      pop.connect(bp);
      bp.connect(pg);
      pg.connect(ctx.destination);
      pop.start();
    } catch {}
  }, 420);

  fireNodes = { ctx, src, gain, crackleTimer };
}

export function setPageSoundsEnabled(enabled) {
  pageSoundsEnabled = Boolean(enabled);
}

/**
 * Tactile soft paper-turn rustle when opening a book or flipping pages.
 */
export function playPageTurnSound() {
  if (!pageSoundsEnabled || !audioCtx) return;
  try {
    const ctx = getCtx();
    if (!ctx || ctx.state !== 'running') return;
    const dur = 0.24;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      const env = Math.sin(t * Math.PI) * Math.pow(1 - t, 0.7);
      data[i] = (Math.random() * 2 - 1) * env * 0.14;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + dur);
    filter.Q.value = 0.9;

    const g = ctx.createGain();
    g.gain.value = 0.35;

    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start();
  } catch {}
}

export function stopAllAmbient() {
  setRainActive(false);
  setFireplaceActive(false);
}
