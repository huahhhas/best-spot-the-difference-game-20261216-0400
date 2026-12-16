// audio.js — tiny synthesized sound effects, no audio files. Starts on the
// first user gesture; M toggles mute.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  if (muted || !ensure()) return;
  const t = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

export function soundFound(streak = 0) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.16, 'triangle', 0.2);
  tone(base * 1.5, 0.07, 0.22, 'triangle', 0.18);
}

export function soundMiss() { tone(180, 0, 0.2, 'sawtooth', 0.07); tone(140, 0.06, 0.24, 'sawtooth', 0.06); }
export function soundHint() { tone(1180, 0, 0.3, 'sine', 0.1); tone(1560, 0.1, 0.34, 'sine', 0.08); }
export function soundClick() { tone(520, 0, 0.07, 'triangle', 0.08); }
export function soundWin() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.17));
}
export function soundLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.34, 'triangle', 0.14));
}
export function soundTick() { tone(980, 0, 0.05, 'square', 0.035); }
