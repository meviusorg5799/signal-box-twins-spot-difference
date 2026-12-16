// input.js — mouse + keyboard: click either panel to mark, arrows/WASD
// move the inspection cursor, Enter/Space marks, H hint, Z zoom, 1–6
// shift select, L ledger, P pause, R restart, M mute.
import { PANEL_L, PANEL_R } from './state.js';
import { BUTTONS } from './render-panels.js';
export function toGameCoords(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * 1280 / r.width,
           y: (ev.clientY - r.top) * 720 / r.height };
}
export function panelAt(x, y) {
  for (const [p, live] of [[PANEL_L, false], [PANEL_R, true]])
    if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h)
      return { live, px: x - p.x, py: y - p.y };
  return null;
}
export function setupInput(canvas, g, act) {
  canvas.addEventListener('pointermove', (ev) => {
    const { x, y } = toGameCoords(canvas, ev); g.mouse = { x, y };
    const hit = panelAt(x, y);
    if (hit) { g.mouseScene = { x: hit.px, y: hit.py };
               g.cursor = { x: hit.px, y: hit.py, panel: hit.live ? 1 : 0 }; }
  });
  canvas.addEventListener('pointerdown', (ev) => {
    const { x, y } = toGameCoords(canvas, ev);
    const btn = BUTTONS.find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
    if (btn) { act.button(btn.id); return; }
    if (g.screen === 'ledger') {                       // difficulty sets, then stations
      if (y >= 508 && y <= 552) {
        const names = ['Trainee', 'Signalman', 'Inspector'];
        const i = Math.round((x - 330) / 310);
        if (i >= 0 && i < 3 && Math.abs(x - (330 + i * 310)) < 140) { act.difficulty(names[i]); return; }
      }
      const i = Math.round((x - 130) / 204);
      if (i >= 0 && i < 6 && Math.abs(x - (130 + i * 204)) < 92 && y > 180 && y < 520) act.shift(i);
      return;
    }
    const hit = panelAt(x, y);
    if (hit && g.screen === 'play' && !g.paused) act.mark(hit.px, hit.py, hit.live);
  });
  window.addEventListener('keydown', (ev) => {
    const k = ev.key.toLowerCase(), step = ev.shiftKey ? 42 : 16;
    const cur = g.cursor;
    if (k === 'arrowleft' || k === 'a') cur.x = Math.max(8, cur.x - step);
    else if (k === 'arrowright' || k === 'd') cur.x = Math.min(598, cur.x + step);
    else if (k === 'arrowup' || k === 'w') cur.y = Math.max(8, cur.y - step);
    else if (k === 'arrowdown' || k === 's') cur.y = Math.min(464, cur.y + step);
    else if (k === 'tab') { cur.panel = 1 - cur.panel; ev.preventDefault(); }
    else if (k === 'enter' || k === ' ') {
      if (g.screen === 'complete') act.button('next');
      else if (g.screen === 'play' && !g.paused) act.mark(cur.x, cur.y, cur.panel === 1);
      ev.preventDefault();
    }
    else if (k === 'h') act.button('hint');
    else if (k === 'z') act.button('zoom');
    else if (k === 'l') act.button('ledger');
    else if (k === 'p') act.button('pause');
    else if (k === 'r') act.button('restart');
    else if (k === 'm') { g.muted = !g.muted; }
    else if (k >= '1' && k <= '6') act.shift(Number(k) - 1);
    else return;
    g.mouseScene = { x: cur.x, y: cur.y };
  });
}
