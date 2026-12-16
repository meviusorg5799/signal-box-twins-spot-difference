// route-ledger.js — the inspector's route map: six shifts as stations on
// a line, with LINE CLEAR stamps, stars, best times and difficulty sets.
import { rect, circ, line, text, INK, RED, TEAL, MUSTARD, CREAM, GREEN } from './painters.js';
import { SHIFTS } from './shifts.js';
import { DIFFICULTY } from './state.js';
export function drawRouteLedger(c, g, now) {
  rect(c, 18, 92, 1244, 472, CREAM, 6);
  text(c, 'THE ROUTE LEDGER', 640, 132, 46, INK);
  text(c, `Daily seed ${g.seed} · booked order ${g.order.map(i => i + 1).join(' → ')} · pick a shift (keys 1–6)`,
       640, 168, 23, TEAL);
  line(c, 110, 300, 1170, 300, INK, 8);
  SHIFTS.forEach((s, i) => {
    const x = 130 + i * 204, res = g.results[i];
    const active = i === g.shiftIndex;
    circ(c, x, 300, active ? 44 : 36, active ? MUSTARD : CREAM, 6);
    text(c, String(s.no), x, 301, 40, INK);
    // mini scene thumbnail in a steel frame
    c.save(); c.beginPath(); c.rect(x - 88, 196, 176, 72); c.clip();
    c.translate(x - 88, 196); c.scale(176 / 606, 72 / 472);
    s.draw(c, () => true, 1.2); c.restore();
    rect(c, x - 88, 196, 176, 72, 'rgba(0,0,0,0)', 5);
    const words = s.title.split(' ');
    text(c, words.slice(0, Math.ceil(words.length / 2)).join(' '), x, 356, 22, INK);
    text(c, words.slice(Math.ceil(words.length / 2)).join(' '), x, 382, 22, INK);
    text(c, `${s.diffs.length} faults`, x, 410, 20, TEAL);
    if (res) {
      c.save(); c.translate(x, 452); c.rotate(-0.12);
      rect(c, -76, -20, 152, 40, 'rgba(0,0,0,0)', 0);
      c.strokeStyle = GREEN; c.lineWidth = 4; c.strokeRect(-76, -20, 152, 40);
      text(c, 'LINE CLEAR', 0, 1, 23, GREEN); c.restore();
      text(c, '★'.repeat(res.stars) + '☆'.repeat(3 - res.stars) + `  ${res.time}s`, x, 496, 22, MUSTARD);
    } else text(c, active ? '▶ NOW INSPECTING' : 'awaiting stamp', x, 452, 19, active ? RED : '#8a7a5c');
    void now;
  });
  // difficulty sets
  Object.keys(DIFFICULTY).forEach((name, i) => {
    const x = 330 + i * 310, d = DIFFICULTY[name], sel = g.difficulty === name;
    rect(c, x - 140, 508, 280, 44, sel ? TEAL : CREAM, 5);
    text(c, `${name.toUpperCase()} · ${Math.floor(d.time / 60)}:${String(d.time % 60).padStart(2, '0')} · ${d.hints} lamps`,
         x, 531, 18, sel ? CREAM : INK);
  });
}
export function drawVerdict(c, g) {
  rect(c, 240, 130, 800, 400, CREAM, 7);
  const stars = Object.values(g.results).reduce((a, r) => a + r.stars, 0);
  text(c, 'END OF THE ROUTE', 640, 196, 52, INK);
  text(c, `Score ${g.score} · best streak ${g.bestStreak} · ${stars} of 18 stars`, 640, 258, 30, TEAL);
  const verdict = stars >= 15 ? 'CHIEF INSPECTOR — no wrong signal escapes you.'
    : stars >= 10 ? 'SIGNALMAN FIRST CLASS — the line runs true.'
    : stars >= 5 ? 'STEADY HAND — a few signals still fool you.'
    : 'TRAINEE — the express bell is patient. Ride again.';
  text(c, verdict, 640, 322, 27, RED);
  text(c, 'Press L for the ledger · R to ride the route again', 640, 420, 24, INK);
}
