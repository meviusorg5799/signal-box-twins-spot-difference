// audio.js — WebAudio bells and chimes, generated, no files, mutable.
let ctx = null;
function ac(muted) {
  if (muted) return null;
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(muted, freq, dur = 0.18, type = 'sine', gain = 0.12, delay = 0) {
  const a = ac(muted); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + delay;
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
}
export const sfx = {
  find: (muted, streak) => { const base = 523 * Math.pow(1.059, Math.min(streak, 10));
    tone(muted, base, .22, 'triangle', .16); tone(muted, base * 1.5, .3, 'sine', .12, .07); },
  wrong: (muted) => tone(muted, 110, .25, 'square', .08),
  hint: (muted) => { tone(muted, 880, .15, 'sine', .1); tone(muted, 1174, .2, 'sine', .1, .12); },
  tick: (muted) => tone(muted, 1560, .06, 'square', .05),
  bell: (muted) => { for (let i = 0; i < 3; i++) tone(muted, 1046, .5, 'triangle', .16, i * .28); },
  stamp: (muted) => { tone(muted, 196, .3, 'triangle', .2); tone(muted, 784, .45, 'triangle', .14, .1);
    tone(muted, 1046, .55, 'sine', .12, .2); },
};
