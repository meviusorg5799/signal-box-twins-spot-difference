// state.js — one game state object, difficulty sets, seeded daily order.
export const PANEL_L = { x: 18, y: 92, w: 606, h: 472 };
export const PANEL_R = { x: 656, y: 92, w: 606, h: 472 };
export const DIFFICULTY = {
  Trainee:   { time: 300, hints: 5, penalty: 3 },
  Signalman: { time: 240, hints: 3, penalty: 5 },
  Inspector: { time: 180, hints: 2, penalty: 8 },
};
export function dailySeed(date = new Date()) {
  const s = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  let h = 2166136261;
  for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return (h >>> 0) % 90000 + 10000;
}
export function seededOrder(seed, n) {
  const a = [...Array(n).keys()]; let s = seed;
  const rnd = () => (s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff) / 0x7fffffff;
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export const G = {
  screen: 'play',            // play | ledger | complete | verdict | howto
  shiftIndex: 0, difficulty: 'Signalman', seed: dailySeed(),
  found: new Set(), foundOrder: [], log: [],
  score: 0, streak: 0, bestStreak: 0, misclicks: 0,
  timeLeft: 240, timeTotal: 240, hintsLeft: 3, hintsUsed: 0,
  paused: false, muted: false, zoom: false, demo: null, demoTime: 0,
  cursor: { x: 303, y: 236, panel: 0 }, mouse: { x: 640, y: 330 },
  hint: null, blot: null, shake: 0, stampAt: 0, lastTickSecond: -1,
  results: {},               // shiftIndex -> {stars, time, score}
  message: 'Find every wrong signal before the express bell!',
};
export function resetShift(shift) {
  const d = DIFFICULTY[G.difficulty];
  G.found = new Set(); G.foundOrder = []; G.log = [];
  G.streak = 0; G.misclicks = 0; G.hintsUsed = 0;
  G.timeTotal = d.time + shift.bonusTime; G.timeLeft = G.timeTotal;
  G.hintsLeft = d.hints; G.hint = null; G.blot = null; G.paused = false;
  G.screen = 'play'; G.lastTickSecond = -1;
  G.message = `${shift.title}: ${shift.diffs.length} faults booked. Ring them on either panel!`;
}
export function starsFor() {
  if (G.misclicks === 0 && G.hintsUsed === 0) return 3;
  if (G.misclicks <= 3 && G.hintsUsed <= 1) return 2;
  return 1;
}
