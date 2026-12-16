// render-panels.js — the whole frame: header counter, express-bell timer,
// twin riveted steel panels, fault log, controls and overlays.
// Panels dominate: 606x472 each in a 1280x720 frame.
import { rect, circ, line, text, INK, RED, TEAL, MUSTARD, CREAM, GREEN, AMBER } from './painters.js';
import { PANEL_L, PANEL_R } from './state.js';
import { currentShift, remainCount } from './shifts.js';
import { drawFoundMarkers, drawInkBlot, drawInspectionCursor } from './markers.js';
import { drawHintQuadrant } from './hint-lamp.js';
import { drawZoomLens } from './zoom-lens.js';
import { drawRouteLedger, drawVerdict } from './route-ledger.js';
export const BUTTONS = [];
function button(c, id, x, y, w, label, active) {
  rect(c, x, y, w, 44, active ? MUSTARD : TEAL, 4);
  text(c, label, x + w / 2, y + 23, 19, active ? INK : CREAM);
  BUTTONS.push({ id, x, y, w, h: 44 });
}
function steelFrame(c, p, plaque, plaqueCol) {
  c.strokeStyle = '#24484a'; c.lineWidth = 14;
  c.strokeRect(p.x - 4, p.y - 4, p.w + 8, p.h + 8);
  c.strokeStyle = INK; c.lineWidth = 3;
  c.strokeRect(p.x - 11, p.y - 11, p.w + 22, p.h + 22);
  c.strokeRect(p.x + 3, p.y + 3, p.w - 6, p.h - 6);
  for (const [rx, ry] of [[p.x - 1, p.y - 1], [p.x + p.w + 1, p.y - 1],
                          [p.x - 1, p.y + p.h + 1], [p.x + p.w + 1, p.y + p.h + 1]])
    circ(c, rx, ry, 5, MUSTARD, 2);
  rect(c, p.x + 14, p.y + 12, 252, 36, plaqueCol, 4);
  text(c, plaque, p.x + 140, p.y + 31, 22, CREAM);
}
function drawPanel(c, g, p, live, now) {
  const shift = currentShift(g);
  c.save(); c.beginPath(); c.rect(p.x, p.y, p.w, p.h); c.clip();
  c.translate(p.x, p.y);
  shift.draw(c, () => live, g.demo ? g.demoTime : now);
  drawHintQuadrant(c, g.hint, now);
  drawFoundMarkers(c, shift, g.foundOrder, now);
  if (g.blot && g.blot.live === live) drawInkBlot(c, g.blot, now);
  if (!g.demo && g.cursor.panel === (live ? 1 : 0) && g.screen === 'play')
    drawInspectionCursor(c, g.cursor);
  c.restore();
  steelFrame(c, p, live ? 'LIVE LINE — WRONG?' : 'BOOKED WORKING', live ? RED : TEAL);
}
export function render(c, g, now) {
  BUTTONS.length = 0;
  const shift = currentShift(g), remain = remainCount(g);
  rect(c, 0, 0, 1280, 720, '#123c3a', 0);
  for (let x = 0; x < 1280; x += 64) line(c, x, 0, x, 720, 'rgba(246,234,210,.05)', 10);
  // header
  text(c, 'SIGNAL BOX TWINS', 24, 30, 40, CREAM, 'left');
  text(c, `Shift ${shift.no}/6 · ${shift.title}`, 26, 62, 21, MUSTARD, 'left');
  rect(c, 432, 8, 416, 52, RED, 5);
  text(c, `${g.found.size} FOUND · ${remain} REMAIN`, 640, 35, 38, CREAM);
  text(c, `SCORE ${g.score}`, 1256, 24, 30, CREAM, 'right');
  text(c, `STREAK ×${g.streak} · ${g.difficulty} · seed ${g.seed}`, 1256, 52, 19, MUSTARD, 'right');
  // express-bell timer bar
  const frac = Math.max(0, g.timeLeft / g.timeTotal);
  rect(c, 18, 72, 1244, 14, '#0b2928', 3);
  rect(c, 20, 74, 1240 * frac, 10, frac > .45 ? GREEN : frac > .2 ? AMBER : RED, 0);
  const mm = Math.floor(Math.max(0, g.timeLeft) / 60), ss = Math.floor(Math.max(0, g.timeLeft) % 60);
  if (g.screen === 'ledger') drawRouteLedger(c, g, now);
  else {
    const shakeX = g.shake > now ? Math.sin(now * 70) * 6 : 0;
    c.save(); c.translate(shakeX, 0);
    drawPanel(c, g, PANEL_L, false, now);
    drawPanel(c, g, PANEL_R, true, now);
    c.restore();
    if (g.zoom && g.screen === 'play') {
      const px = Math.min(580, Math.max(26, g.mouseScene.x)), py = Math.min(446, Math.max(26, g.mouseScene.y));
      drawZoomLens(c, PANEL_L, shift, px, py, (cc) => { shift.draw(cc, () => false, g.demo ? g.demoTime : now);
        drawFoundMarkers(cc, shift, g.foundOrder, now); });
      drawZoomLens(c, PANEL_R, shift, px, py, (cc) => { shift.draw(cc, () => true, g.demo ? g.demoTime : now);
        drawFoundMarkers(cc, shift, g.foundOrder, now); });
    }
  }
  // express-bell clock badge, stamped over the frame corner
  rect(c, 1164, 64, 98, 28, INK, 3);
  text(c, `🔔 ${mm}:${String(ss).padStart(2, '0')}`, 1213, 79, 21, frac <= .2 ? RED : CREAM);
  // fault log + progress signal-lights
  rect(c, 18, 576, 782, 128, CREAM, 5);
  text(c, 'FAULT LOG', 38, 598, 24, INK, 'left');
  shift.diffs.forEach((d, i) => circ(c, 196 + i * 34, 598, 12, g.found.has(d.id) ? GREEN : RED, 3));
  text(c, g.message, 38, 628, g.message.length > 58 ? 18 : 22, RED, 'left');
  g.log.slice(-2).forEach((s, i) => text(c, '✓ ' + s, 38, 656 + i * 26, 20, TEAL, 'left'));
  // controls
  button(c, 'hint', 814, 576, 140, `💡 HINT ×${g.hintsLeft}`, false);
  button(c, 'zoom', 966, 576, 140, '🔍 ZOOM [Z]', g.zoom);
  button(c, 'ledger', 1118, 576, 144, '🗺 LEDGER [L]', g.screen === 'ledger');
  button(c, 'pause', 814, 630, 140, g.paused ? '▶ RESUME' : '⏸ PAUSE [P]', g.paused);
  button(c, 'restart', 966, 630, 140, '↻ SHIFT [R]', false);
  button(c, 'howto', 1118, 630, 144, '? HOW TO PLAY', g.screen === 'howto');
  text(c, 'Click either panel · Arrows+Enter · H · Z · 1–6 · M mute' + (g.muted ? ' (muted)' : ''),
       1038, 694, 15, MUSTARD);
  if (g.timeLeft <= 10 && g.screen === 'play' && !g.demo) {
    const v = c.createRadialGradient(640, 360, 320, 640, 360, 720);
    v.addColorStop(0, 'rgba(214,58,47,0)'); v.addColorStop(1, 'rgba(214,58,47,.45)');
    c.fillStyle = v; c.fillRect(0, 0, 1280, 720);
  }
  if (g.screen === 'complete') drawCompleteStamp(c, g, now);
  if (g.screen === 'verdict') drawVerdict(c, g);
  if (g.paused && g.screen === 'play') overlay(c, 'PAUSED — THE BELL WAITS', 'Press P to resume inspecting');
  if (g.screen === 'howto') overlay(c, 'HOW TO INSPECT',
    'Two twin pictures: BOOKED (left) vs LIVE (right). Click any detail that differs — on either panel.');
}
function overlay(c, title, body) {
  c.fillStyle = 'rgba(11,41,40,.78)'; c.fillRect(0, 86, 1280, 490);
  rect(c, 290, 210, 700, 230, CREAM, 7);
  text(c, title, 640, 268, 42, INK);
  const words = body.split(' '); let lineS = '', y = 322;
  for (const w of words) { if ((lineS + w).length > 58) { text(c, lineS, 640, y, 23, TEAL); y += 32; lineS = ''; } lineS += w + ' '; }
  text(c, lineS, 640, y, 23, TEAL);
  text(c, 'H lamp hint (−10s) · Z zoom lens · wrong click −5s · streaks pay more', 640, 408, 20, RED);
}
function drawCompleteStamp(c, g, now) {
  const age = Math.min(1, (now - g.stampAt) / 0.3), s = 1.8 - 0.8 * age;
  for (let i = 0; i < 30; i++) {                       // paper-ticket confetti
    const px = (i * 173) % 1240 + 20, py = 110 + ((i * 97 + Math.floor(now * 90)) % 430);
    c.save(); c.translate(px, py); c.rotate(i * 1.3 + now);
    rect(c, -11, -6, 22, 12, [RED, MUSTARD, TEAL, CREAM][i % 4], 2); c.restore();
  }
  c.save(); c.translate(640, 330); c.rotate(-0.09); c.scale(s, s);
  c.strokeStyle = g.failed ? RED : GREEN; c.lineWidth = 10; c.strokeRect(-300, -78, 600, 156);
  text(c, g.failed ? 'EXPRESS BELL!' : 'LINE CLEAR', 0, -22, 66, g.failed ? RED : GREEN);
  text(c, g.failed ? `${remainCount(g)} faults still on the line`
    : `${'★'.repeat(g.lastStars || 1)}${'☆'.repeat(3 - (g.lastStars || 1))}  ·  +${g.lastBonus || 0} time bonus`,
       0, 42, 34, g.failed ? RED : GREEN);
  c.restore();
  rect(c, 440, 470, 400, 52, TEAL, 5);
  text(c, g.failed ? 'RIDE THIS SHIFT AGAIN ▶' : g.shiftIndex < 5 ? 'NEXT SHIFT ▶  (Enter)' : 'END OF ROUTE ▶  (Enter)', 640, 497, 27, CREAM);
  BUTTONS.push({ id: 'next', x: 440, y: 470, w: 400, h: 52 });
}
