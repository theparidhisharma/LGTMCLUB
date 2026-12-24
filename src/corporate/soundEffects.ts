/**
 * Zero-dependency procedural Web Audio synthesizer for cute LGTM 3D interactions.
 * Unlocks gracefully on the first user gesture and never throws in headless/restricted contexts.
 */

let audioCtx: AudioContext | null = null;
let muted = false;
let keystrokeStep = 0;

// Dreamy Lydian-pentatonic frequencies (bright, crystalline, cute)
const CHIME_SCALE = [523.25, 587.33, 659.25, 739.99, 783.99, 880.0, 987.77, 1046.5, 1174.66];
const ICE_SCALE = [1046.5, 1174.66, 1318.51, 1479.98, 1567.98, 1760.0, 2093.0];

function getCtx(): AudioContext | null {
  if (muted || typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundMuted(): boolean {
  return muted;
}

export function setSoundMuted(next: boolean): void {
  muted = next;
}

export function unlockAudio(): void {
  getCtx();
}

/** Cute bouncy pitch-bent chirp when booping or clicking the 3D character */
export function playCuteChirp(pitchOffset = 0): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  const base = 540 + pitchOffset * 65;
  osc.frequency.setValueAtTime(base, now);
  osc.frequency.exponentialRampToValueAtTime(base * 1.65, now + 0.08);
  osc.frequency.exponentialRampToValueAtTime(base * 1.28, now + 0.17);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.24);

  // Tiny harmonic sparkle tail
  const overtone = ctx.createOscillator();
  const og = ctx.createGain();
  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(base * 2.02, now + 0.04);
  overtone.frequency.exponentialRampToValueAtTime(base * 2.5, now + 0.19);
  og.gain.setValueAtTime(0.001, now + 0.04);
  og.gain.linearRampToValueAtTime(0.045, now + 0.06);
  og.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
  overtone.connect(og);
  og.connect(ctx.destination);
  overtone.start(now + 0.04);
  overtone.stop(now + 0.25);
}

/** Playful sparkling upward twirl glissando + airy swirl whoosh */
export function playTwirlSound(): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Ascending crystalline arpeggio
  [0, 2, 4, 5, 7].forEach((idx, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = i % 2 === 0 ? 'sine' : 'triangle';
    const start = now + i * 0.048;
    const freq = CHIME_SCALE[idx];
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.04, start + 0.22);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.085, start + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.34);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.36);
  });

  // Soft velvet swirl noise
  const bufferSize = Math.floor(ctx.sampleRate * 0.36);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(2.6, now);
  filter.frequency.setValueAtTime(420, now);
  filter.frequency.exponentialRampToValueAtTime(2400, now + 0.32);

  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.001, now);
  ng.gain.linearRampToValueAtTime(0.06, now + 0.06);
  ng.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

  noise.connect(filter);
  filter.connect(ng);
  ng.connect(ctx.destination);
  noise.start(now);
}

/** Soft musical kalimba / ice keystroke note */
export function playKeystrokeChime(icy = false): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const scale = icy ? ICE_SCALE : CHIME_SCALE;
  const freq = scale[keystrokeStep % scale.length];
  keystrokeStep++;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(icy ? 0.05 : 0.042, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);
}

/** Shimmering frost freeze crackle when turning the prompt bar / mascot to solid ice */
export function playFrostFreeze(): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // High crystalline bell cluster
  [0, 2, 3, 5, 6].forEach((idx, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const t = now + i * 0.036 + Math.random() * 0.02;
    const freq = ICE_SCALE[idx];
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.99, t + 0.45);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.06, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.58);
  });

  // Subtle icy breeze hiss
  const len = Math.floor(ctx.sampleRate * 0.42);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;

  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(3400, now);

  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.038, now);
  ng.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

  src.connect(hp);
  hp.connect(ng);
  ng.connect(ctx.destination);
  src.start(now);
}

/** Magical harp eruption chord when 3D objects float out of the portal box */
export function playPortalBurst(): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const freqs = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
  freqs.forEach((f, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = i < 2 ? 'triangle' : 'sine';
    const start = now + i * 0.04;
    osc.frequency.setValueAtTime(f, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.075, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.6);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.62);
  });
}

/** Soft bubbly pop when rotating quickly or clicking theme pills */
export function playPopSound(): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(360, now);
  osc.frequency.exponentialRampToValueAtTime(680, now + 0.06);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.09, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

/** Subtle sci-fi crystalline scan pulse when focusing or scanning the 3D hologram card */
export function playHoloScan(): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.14);
  osc.frequency.exponentialRampToValueAtTime(480, now + 0.28);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.065, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.34);

  // Shimmering high overtone blip
  const blip = ctx.createOscillator();
  const bg = ctx.createGain();
  blip.type = 'sine';
  blip.frequency.setValueAtTime(1174.66, now + 0.08);
  blip.frequency.exponentialRampToValueAtTime(1567.98, now + 0.22);
  bg.gain.setValueAtTime(0.001, now + 0.08);
  bg.gain.linearRampToValueAtTime(0.04, now + 0.1);
  bg.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
  blip.connect(bg);
  bg.connect(ctx.destination);
  blip.start(now + 0.08);
  blip.stop(now + 0.28);
}

