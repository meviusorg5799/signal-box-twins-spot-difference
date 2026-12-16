// zoom-lens.js — magnifier lens that follows the cursor; both panels get
// a synced lens at the same scene point, so comparison stays fair.
import { circ, line, INK, MUSTARD } from './painters.js';
export function drawZoomLens(c, panel, scene, px, py, drawScene) {
  const R = 92, Z = 2.1;
  c.save();
  c.beginPath(); c.arc(panel.x + px, panel.y + py, R, 0, 7); c.clip();
  c.fillStyle = '#f6ead2'; c.fillRect(panel.x + px - R, panel.y + py - R, R * 2, R * 2);
  c.translate(panel.x + px, panel.y + py); c.scale(Z, Z); c.translate(-px, -py);
  c.save(); c.beginPath(); c.rect(0, 0, 606, 472); c.clip(); drawScene(c); c.restore();
  c.restore();
  circ(c, panel.x + px, panel.y + py, R, 'rgba(0,0,0,0)', 0);
  c.beginPath(); c.arc(panel.x + px, panel.y + py, R, 0, 7);
  c.strokeStyle = MUSTARD; c.lineWidth = 9; c.stroke();
  c.beginPath(); c.arc(panel.x + px, panel.y + py, R + 6, 0, 7);
  c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
  line(c, panel.x + px + R * .7, panel.y + py + R * .7,
          panel.x + px + R * .7 + 34, panel.y + py + R * .7 + 34, INK, 13);
  void scene;
}
