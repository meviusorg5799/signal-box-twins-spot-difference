// hint-lamp.js — the signal-lamp hint: it pulses the quadrant holding an
// unfound fault and names that quadrant, but never marks the fault itself.
import { rect, text, MUSTARD, INK, CREAM } from './painters.js';
import { quadrantOf } from './differences.js';
export function pickHint(shift, found) {
  const left = shift.diffs.filter(d => !found.has(d.id));
  return left.length ? left[0] : null;
}
export function drawHintQuadrant(c, hint, now) {
  if (!hint || now - hint.at > 3.2) return;
  const d = hint.diff, qx = d.x < 303 ? 0 : 303, qy = d.y < 236 ? 0 : 236;
  const pulse = 0.16 + 0.13 * Math.sin(now * 7);
  c.save(); c.fillStyle = `rgba(233,168,33,${pulse})`; c.fillRect(qx, qy, 303, 236);
  c.strokeStyle = MUSTARD; c.lineWidth = 6; c.setLineDash([18, 12]);
  c.strokeRect(qx + 5, qy + 5, 293, 226); c.setLineDash([]);
  rect(c, qx + 62, qy + (qy ? 188 : 14), 180, 34, INK, 3);
  text(c, 'LAMP: ' + quadrantOf(d).toUpperCase(), qx + 151, qy + (qy ? 206 : 32), 21, MUSTARD);
  c.restore();
}
