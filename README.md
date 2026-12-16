# SIGNAL BOX TWINS — Spot the Wrong Signal

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/meviusorg5799/signal-box-twins-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/meviusorg5799/signal-box-twins-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

You are the signal-box inspector. Every shift shows two twin railway
pictures side by side: the **booked working** (left) and the **live line**
(right). Somewhere in the live picture, signals lie, clocks jump, pigeons
vanish and luggage moves. Ring every wrong detail before the express bell.

A spot-the-difference game in bold vintage railway-poster style: flat
colour, thick ink outlines, signal red + deep teal + mustard on cream paper.

## The route — six shifts, rising difficulty

1. **Morning Platform** (7 faults) — semaphore, station clock, pigeons
2. **Goods Yard** (8) — crane, wagons, coal sacks, a lying gantry
3. **Seaside Terminus** (9) — gulls, ices, striped canopy, boats
4. **Mountain Pass** (9) — viaduct, tunnel mouth, snow peaks
5. **Desert Junction** (10) — water tower, cacti, mirrored sign
6. **Grand Terminus Finale** (12) — three trains under the great glass roof

Faults are hidden by design, never pixel-hunting: signal aspects flip,
numbers change, objects appear, vanish, move, swap colour, change count,
pattern, size or direction. Each find is named in the fault log
("Wrong signal: starter showed GREEN, booked RED").

## How to play

- **Click either panel** to ring a difference — markers stamp onto both.
- **Arrows / WASD + Enter** move the inspection cursor and mark; Tab swaps panel.
- **H** signal-lamp hint: pulses the quadrant holding a fault (−10s, −50).
- **Z** zoom lens, synced on both panels. **1–6** pick a shift.
- **L** route ledger · **P** pause · **R** restart shift · **M** mute.
- Wrong click = ink blot, −5s, streak lost. Streaks pay more; finishing
  fast and lamp-free earns bonuses and up to ★★★ per shift.
- Three difficulty sets (Trainee / Signalman / Inspector) change the bell
  timer, lamp count and misclick penalty. A seeded daily order is shown
  in the ledger.

## Run it

Static files, no build step, no network: serve `game/` with any static
server (or open `game/index.html`) in desktop Chrome.

Screenshots are staged deterministically with `?demo=cover|zoom|ledger|complete`.

## Layout

`game/src/` is split by job: `main.js` (loop + scoring), `state.js`,
`shifts.js`, `differences.js` (every planted fault), six `scenes-*.js`
painters over shared `painters.js` poster primitives, `render-panels.js`
(frame + HUD), `markers.js`, `hint-lamp.js`, `zoom-lens.js`,
`route-ledger.js`, `audio.js` (generated WebAudio bells), `input.js`.

`main.ts` hands the entry in: it copies `game/` and `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` with
`buildDossier` from the vendored `vendor/makefun-game.ts`.

## License

MIT — see [LICENSE](LICENSE).
