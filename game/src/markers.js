// markers.js — found rings: signal-red ring, white core, numbered enamel
// tag, stamped onto BOTH twin panels so either picture tells the story.
import { circ, text, RED, INK, CREAM } from './painters.js';
export function drawFoundMarkers(c, shift, foundOrder, now) {
  foundOrder.forEach((id, i) => {
    const d = shift.diffs.find(x => x.id === id); if (!d) return;
    const age = Math.min(1, (now - (d.foundAt || 0)) / 0.35);
    const r = 34 * (1.6 - 0.6 * age);               // stamp-in overshoot
    c.beginPath(); c.arc(d.x, d.y, r, 0, 7);
    c.strokeStyle = 'rgba(255,248,234,.95)'; c.lineWidth = 11; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, r, 0, 7);
    c.strokeStyle = RED; c.lineWidth = 7; c.stroke();
    circ(c, d.x + r * 0.72, d.y - r * 0.72, 15, RED, 4);
    text(c, String(i + 1), d.x + r * 0.72, d.y - r * 0.71, 19, CREAM);
  });
}
export function drawInkBlot(c, blot, now) {
  if (!blot || now - blot.at > 0.9) return;
  const a = 1 - (now - blot.at) / 0.9;
  c.save(); c.globalAlpha = a;
  circ(c, blot.x, blot.y, 20, INK, 0);
  for (let i = 0; i < 7; i++) { const ang = i * 0.9;
    circ(c, blot.x + Math.cos(ang) * 26, blot.y + Math.sin(ang) * 26, 6, INK, 0); }
  text(c, '✕', blot.x, blot.y + 1, 30, CREAM);
  c.restore();
}
export function drawInspectionCursor(c, cursor) {
  c.save(); c.strokeStyle = '#fff8ea'; c.lineWidth = 7;
  c.beginPath(); c.arc(cursor.x, cursor.y, 26, 0, 7); c.stroke();
  c.strokeStyle = RED; c.lineWidth = 4;
  c.beginPath(); c.arc(cursor.x, cursor.y, 26, 0, 7); c.stroke();
  c.beginPath(); c.moveTo(cursor.x - 36, cursor.y); c.lineTo(cursor.x - 14, cursor.y);
  c.moveTo(cursor.x + 14, cursor.y); c.lineTo(cursor.x + 36, cursor.y);
  c.moveTo(cursor.x, cursor.y - 36); c.lineTo(cursor.x, cursor.y - 14);
  c.moveTo(cursor.x, cursor.y + 14); c.lineTo(cursor.x, cursor.y + 36); c.stroke();
  c.restore();
}
