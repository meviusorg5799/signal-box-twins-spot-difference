// shifts.js — the six shifts of the route, easiest first, each with its
// scene painter and its planted faults from differences.js.
import { DIFFS } from './differences.js';
import { drawPlatform } from './scenes-platform.js';
import { drawYard } from './scenes-yard.js';
import { drawSeaside } from './scenes-seaside.js';
import { drawMountain } from './scenes-mountain.js';
import { drawDesert } from './scenes-desert.js';
import { drawTerminus } from './scenes-terminus.js';
export const SHIFTS = [
  { key:'platform', no:1, title:'MORNING PLATFORM', sub:'the gentle first bell', draw:drawPlatform, diffs:DIFFS.platform, bonusTime:0 },
  { key:'yard', no:2, title:'GOODS YARD', sub:'crates, coal and a lying gantry', draw:drawYard, diffs:DIFFS.yard, bonusTime:15 },
  { key:'seaside', no:3, title:'SEASIDE TERMINUS', sub:'gulls, ices and a striped canopy', draw:drawSeaside, diffs:DIFFS.seaside, bonusTime:30 },
  { key:'mountain', no:4, title:'MOUNTAIN PASS', sub:'viaduct, tunnel and thin air', draw:drawMountain, diffs:DIFFS.mountain, bonusTime:30 },
  { key:'desert', no:5, title:'DESERT JUNCTION', sub:'heat haze and a mirrored sign', draw:drawDesert, diffs:DIFFS.desert, bonusTime:45 },
  { key:'terminus', no:6, title:'GRAND TERMINUS FINALE', sub:'twelve faults under the great roof', draw:drawTerminus, diffs:DIFFS.terminus, bonusTime:60 },
];
export const currentShift = (g) => SHIFTS[g.shiftIndex];
export const remainCount = (g) => currentShift(g).diffs.length - g.found.size;
