// differences.js — every planted fault: where it sits, its kind, and the
// found-log line that names it when the inspector marks it.
// Coordinates are in panel space (606 x 472). variant 0 = booked working,
// variant 1 = live line; painters read `has(id)` to draw the wrong detail.
export const DIFFS = {
  platform: [
    { id:'p-signal', x:512, y:262, r:44, kind:'signal aspect', label:'Wrong signal: starter showed GREEN, booked RED' },
    { id:'p-clock', x:300, y:112, r:40, kind:'time changed', label:'Station clock jumped from 9:05 to 9:40' },
    { id:'p-board', x:98, y:214, r:42, kind:'number changed', label:'Departure board read Platform 5, not 2' },
    { id:'p-case', x:150, y:388, r:42, kind:'colour swapped', label:'Red suitcase turned mustard yellow' },
    { id:'p-parcel', x:222, y:352, r:42, kind:'object added', label:'Extra parcel appeared on the porter trolley' },
    { id:'p-pigeon', x:438, y:414, r:42, kind:'count changed', label:'One platform pigeon vanished' },
    { id:'p-loco', x:420, y:366, r:42, kind:'number changed', label:'Loco number plate 47 became 74' },
  ],
  yard: [
    { id:'y-gantry', x:472, y:150, r:44, kind:'signal aspect', label:'Gantry signal showed AMBER, booked RED' },
    { id:'y-crane', x:368, y:198, r:44, kind:'object missing', label:'Crane hook lost its crate load' },
    { id:'y-wagon', x:252, y:312, r:42, kind:'number changed', label:'Wagon side number 8 became 3' },
    { id:'y-crates', x:118, y:362, r:44, kind:'count changed', label:'Crate stack grew by one crate' },
    { id:'y-barrel', x:522, y:382, r:42, kind:'colour swapped', label:'Teal barrel turned signal red' },
    { id:'y-sack', x:424, y:404, r:42, kind:'object missing', label:'Coal sack missing from the row' },
    { id:'y-lamp', x:92, y:296, r:42, kind:'lamp lit', label:'Shunter headlamp lit without orders' },
    { id:'y-arrow', x:560, y:238, r:40, kind:'rotated', label:'Yard direction arrow flipped round' },
  ],
  seaside: [
    { id:'s-flag', x:122, y:88, r:42, kind:'colour swapped', label:'Pier flag swapped red for teal' },
    { id:'s-gull', x:462, y:82, r:42, kind:'count changed', label:'A fourth gull joined the sky' },
    { id:'s-canopy', x:252, y:148, r:46, kind:'pattern changed', label:'Canopy stripes lost their red band' },
    { id:'s-sail', x:384, y:214, r:42, kind:'pattern changed', label:'Boat sail gained a bold stripe' },
    { id:'s-ring', x:72, y:304, r:42, kind:'moved', label:'Lifebuoy moved down the pier post' },
    { id:'s-scoop', x:502, y:332, r:42, kind:'colour swapped', label:'Ice-cream scoop turned green' },
    { id:'s-train', x:300, y:360, r:42, kind:'number changed', label:'Seaside train number 12 became 21' },
    { id:'s-signal', x:545, y:302, r:40, kind:'signal aspect', label:'Pier signal showed GREEN, booked RED' },
    { id:'s-bucket', x:152, y:424, r:42, kind:'object missing', label:'Red beach bucket vanished' },
  ],
  mountain: [
    { id:'m-snow', x:142, y:92, r:46, kind:'size changed', label:'Snow cap shrank on the high peak' },
    { id:'m-sign', x:302, y:238, r:42, kind:'number changed', label:'Tunnel mouth sign 4 became 9' },
    { id:'m-signal', x:545, y:234, r:42, kind:'signal aspect', label:'Pass signal showed GREEN, booked AMBER' },
    { id:'m-pine', x:482, y:304, r:44, kind:'object missing', label:'Tall pine missing beside the line' },
    { id:'m-window', x:522, y:362, r:42, kind:'lamp lit', label:'Crossing hut window lit at noon' },
    { id:'m-warn', x:92, y:384, r:42, kind:'rotated', label:'Warning triangle turned upside down' },
    { id:'m-lamp', x:382, y:410, r:40, kind:'object added', label:'Extra lamp hung under the viaduct arch' },
    { id:'m-goat', x:212, y:404, r:42, kind:'object added', label:'A goat appeared on the trackside' },
    { id:'m-window2', x:258, y:322, r:42, kind:'pattern changed', label:'Carriage window blind pulled down' },
  ],
  desert: [
    { id:'d-tower', x:142, y:150, r:46, kind:'sign changed', label:'Water tower letters read WATRE' },
    { id:'d-birds', x:332, y:150, r:44, kind:'count changed', label:'Two wire birds became four' },
    { id:'d-mesa', x:462, y:200, r:46, kind:'pattern changed', label:'Mesa gained a pale rock stripe' },
    { id:'d-dust', x:202, y:262, r:42, kind:'object added', label:'Dust devil spun up by the track' },
    { id:'d-cross', x:558, y:330, r:42, kind:'signal aspect', label:'Crossing light showed GREEN, booked RED' },
    { id:'d-cactus', x:478, y:340, r:44, kind:'object missing', label:'Cactus lost its left arm' },
    { id:'d-loco', x:352, y:332, r:42, kind:'number changed', label:'Desert loco number 6 became 9' },
    { id:'d-sign', x:432, y:384, r:42, kind:'mirrored', label:'Junction sign arrow mirrored' },
    { id:'d-wheel', x:240, y:404, r:42, kind:'size changed', label:'Handcar wheel grew oversize' },
    { id:'d-barrel', x:92, y:412, r:42, kind:'object added', label:'Extra barrel by the water crane' },
  ],
  terminus: [
    { id:'t-clock', x:303, y:88, r:44, kind:'time changed', label:'Grand clock hands moved an hour' },
    { id:'t-banner', x:122, y:142, r:44, kind:'colour swapped', label:'Excursion banner turned teal' },
    { id:'t-arch', x:402, y:122, r:44, kind:'pattern changed', label:'Arched roof pane filled in solid' },
    { id:'t-poster', x:556, y:202, r:42, kind:'sign changed', label:'Poster sun became a crescent moon' },
    { id:'t-pigeon', x:350, y:206, r:40, kind:'count changed', label:'Roof pigeons: three became five' },
    { id:'t-lamp', x:202, y:242, r:40, kind:'lamp lit', label:'Platform lamp lit in daylight' },
    { id:'t-signal', x:472, y:340, r:42, kind:'signal aspect', label:'Bay signal showed GREEN, booked RED' },
    { id:'t-train', x:112, y:320, r:42, kind:'number changed', label:'Left train number 3 became 8' },
    { id:'t-stripe', x:360, y:351, r:44, kind:'colour swapped', label:'Centre carriage stripe turned red' },
    { id:'t-hat', x:252, y:336, r:42, kind:'colour swapped', label:'Traveller hat swapped mustard for red' },
    { id:'t-luggage', x:531, y:351, r:44, kind:'count changed', label:'Luggage mountain lost its top case' },
    { id:'t-trolley', x:92, y:428, r:42, kind:'moved', label:'Porter trolley rolled a pace left' },
  ],
};
export function diffAt(shiftKey, px, py) {
  return DIFFS[shiftKey].find(d => Math.hypot(d.x - px, d.y - py) <= d.r) || null;
}
export function quadrantOf(d) {
  return (d.y < 236 ? 'top' : 'bottom') + '-' + (d.x < 303 ? 'left' : 'right');
}
