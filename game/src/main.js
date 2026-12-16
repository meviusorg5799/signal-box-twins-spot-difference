// main.js — Signal Box Twins: boot, game loop, marking, hints, scoring,
// shift flow and deterministic demo staging for screenshots (?demo=cover).
import { G, resetShift, starsFor, seededOrder, DIFFICULTY } from './state.js';
import { SHIFTS, currentShift } from './shifts.js';
import { diffAt, quadrantOf } from './differences.js';
import { render } from './render-panels.js';
import { setupInput } from './input.js';
import { pickHint } from './hint-lamp.js';
import { sfx } from './audio.js';
const canvas = document.getElementById('game');
const c = canvas.getContext('2d');
const status = document.getElementById('status');
G.mouseScene = { x: 303, y: 236 };
G.order = seededOrder(G.seed, 6);
const nowS = () => performance.now() / 1000;
function announce(s) { G.message = s; status.textContent = s; }
function startShift(i) {
  G.shiftIndex = Math.min(5, Math.max(0, i));
  resetShift(currentShift(G));
  announce(G.message);
}
function mark(px, py, live) {
  if (G.screen !== 'play' || G.paused) return false;
  const shift = currentShift(G), d = diffAt(shift.key, px, py);
  if (d && G.found.has(d.id)) { announce('Already ringed — that fault is in the log.'); return false; }
  if (d) {
    d.foundAt = nowS(); G.found.add(d.id); G.foundOrder.push(d.id);
    const gain = 100 + G.streak * 25; G.score += gain;
    G.streak++; G.bestStreak = Math.max(G.bestStreak, G.streak);
    G.log.push(d.label);
    announce(`✓ ${d.label}  (+${gain})`);
    sfx.find(G.muted, G.streak);
    if (G.found.size === shift.diffs.length) completeShift();
    return true;
  }
  const pen = DIFFICULTY[G.difficulty].penalty;
  G.misclicks++; G.streak = 0; G.timeLeft = Math.max(0, G.timeLeft - pen);
  G.blot = { x: px, y: py, live, at: nowS() }; G.shake = nowS() + 0.35;
  announce(`✕ No fault there — ink blot! −${pen}s, streak lost.`);
  sfx.wrong(G.muted);
  return false;
}
function completeShift() {
  G.lastBonus = Math.round(G.timeLeft) * 2 + (G.hintsUsed === 0 ? 150 : 0);
  G.score += G.lastBonus; G.lastStars = starsFor(); G.failed = false;
  G.results[G.shiftIndex] = { stars: G.lastStars,
    time: Math.round(G.timeTotal - G.timeLeft), score: G.score };
  G.screen = 'complete'; G.stampAt = nowS();
  announce(`LINE CLEAR! ${currentShift(G).title} inspected, +${G.lastBonus} bonus.`);
  sfx.stamp(G.muted); sfx.bell(G.muted);
}
function useHint() {
  if (G.screen !== 'play' || G.paused) return;
  if (G.hintsLeft <= 0) { announce('No signal-lamp hints left this shift.'); return; }
  const d = pickHint(currentShift(G), G.found);
  if (!d) return;
  G.hintsLeft--; G.hintsUsed++; G.timeLeft = Math.max(0, G.timeLeft - 10);
  G.score = Math.max(0, G.score - 50);
  G.hint = { diff: d, at: nowS() };
  announce(`💡 Lamp sweeps the ${quadrantOf(d)} quadrant… (−10s, −50)`);
  sfx.hint(G.muted);
}
function button(id) {
  if (id === 'hint') useHint();
  else if (id === 'zoom') { G.zoom = !G.zoom; announce(G.zoom ? '🔍 Zoom lens on — both panels synced.' : 'Zoom lens off.'); }
  else if (id === 'ledger') G.screen = G.screen === 'ledger' ? 'play' : 'ledger';
  else if (id === 'pause') { if (G.screen === 'play') G.paused = !G.paused; }
  else if (id === 'restart') startShift(G.shiftIndex);
  else if (id === 'howto') G.screen = G.screen === 'howto' ? 'play' : 'howto';
  else if (id === 'next') {
    if (G.failed) { G.failed = false; startShift(G.shiftIndex); }
    else if (G.shiftIndex < 5) startShift(G.shiftIndex + 1);
    else { G.screen = 'verdict'; announce('End of the route — verdict in the ledger.'); }
  }
}
// Deterministic staged states for screenshots: ?demo=cover|zoom|ledger|complete
function stageDemo(name) {
  G.demo = name; G.demoTime = 1.2; G.muted = true;
  const preset = (shiftIdx, nFound, score, streak, timeLeft) => {
    G.shiftIndex = shiftIdx; resetShift(currentShift(G));
    const shift = currentShift(G);
    shift.diffs.slice(0, nFound).forEach(d => { d.foundAt = 0; G.found.add(d.id);
      G.foundOrder.push(d.id); G.log.push(d.label); });
    G.score = score; G.streak = streak; G.bestStreak = streak; G.timeLeft = timeLeft;
  };
  if (name === 'cover') { preset(2, 4, 650, 3, 142);
    announce('✓ Canopy stripes lost their red band — 5 faults still hiding!'); }
  else if (name === 'zoom') { preset(3, 2, 300, 2, 168);
    G.zoom = true; G.mouseScene = { x: 482, y: 304 }; G.hintsLeft = 2; G.hintsUsed = 1;
    G.hint = { diff: currentShift(G).diffs[2], at: nowS() };
    announce('💡 Lamp sweeps the top-right quadrant… zoom lens synced on both panels.'); }
  else if (name === 'ledger') { preset(4, 0, 2150, 0, 285);
    G.results = { 0:{stars:3,time:74,score:900}, 1:{stars:2,time:121,score:1400},
                  2:{stars:3,time:98,score:1900}, 3:{stars:2,time:143,score:2150} };
    G.screen = 'ledger'; announce('Route ledger: four shifts stamped LINE CLEAR.'); }
  else if (name === 'complete') { preset(5, 12, 3400, 9, 96);
    G.lastStars = 3; G.lastBonus = 342; G.screen = 'complete'; G.stampAt = nowS() - 1;
    G.results[5] = { stars: 3, time: 204, score: 3400 };
    announce('LINE CLEAR! Grand Terminus Finale inspected.'); }
}
const params = new URLSearchParams(location.search);
if (params.get('seed')) G.seed = Number(params.get('seed')) || G.seed;
G.order = seededOrder(G.seed, 6);
startShift(0);
if (params.get('demo')) stageDemo(params.get('demo'));
setupInput(canvas, G, { mark, button, shift: startShift,
  difficulty: (name) => { G.difficulty = name; startShift(G.shiftIndex);
    announce(`${name} set: bell ${DIFFICULTY[name].time}s, ${DIFFICULTY[name].hints} lamps.`); } });
let last = nowS();
function frame() {
  const now = nowS(), dt = Math.min(0.05, now - last); last = now;
  if (G.screen === 'play' && !G.paused && !G.demo) {
    G.timeLeft -= dt;
    const sec = Math.ceil(G.timeLeft);
    if (sec <= 10 && sec > 0 && sec !== G.lastTickSecond) { G.lastTickSecond = sec; sfx.tick(G.muted); }
    if (G.timeLeft <= 0) {
      G.timeLeft = 0; G.failed = true; G.lastStars = 0; G.lastBonus = 0;
      G.screen = 'complete'; G.stampAt = now;
      announce('🔔 The express bell! Unfound faults stay on the line — ride the shift again.');
      sfx.bell(G.muted);
    }
  }
  const rnow = G.demo ? 10 + (now % 2) : now;
  if (G.demo === 'zoom' && G.hint) G.hint.at = rnow;     // keep lamp lit for the shot
  if (G.demo === 'complete') G.stampAt = rnow - 1;       // stamp settled, tickets falling
  render(c, G, rnow);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__signalBox = { G, SHIFTS, mark, button, startShift, useHint };
