// Tiny synthesized sound kit: no audio files, just oscillators shaped
// into chimes, buzzes and a small victory arpeggio.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type, volume) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

export function playFind(combo) {
  const base = 660 * Math.pow(1.0595, Math.min(combo, 8));
  tone(base, 0, 0.22, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.14);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.08);
}

export function playWrong() {
  tone(150, 0, 0.24, 'sawtooth', 0.07);
  tone(112, 0.05, 0.28, 'sawtooth', 0.06);
}

export function playHint() {
  tone(880, 0, 0.16, 'sine', 0.1);
  tone(1174, 0.12, 0.22, 'sine', 0.1);
}

export function playTick() {
  tone(1046, 0, 0.07, 'square', 0.035);
}

export function playWin() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.13));
}

export function playLose() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle', 0.11));
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
