// scenes-yard.js — Shift 2: Goods Yard. Wagons, crane, crates, barrels,
// shunter loco, signal gantry, coal sacks.
import { rect,circ,poly,line,text,skyBands,sun,cloud,colourLight,person,crate,barrel,steam,INK,RED,TEAL,MUSTARD,SKY,CREAM,AMBER } from './painters.js';
export function drawYard(c, wrong, t) {
  skyBands(c,'#93c4d8','#cfe4e2',340); sun(c,548,58,28); cloud(c,150,56,.9); cloud(c,360,40,.65);
  poly(c,[[0,300],[140,238],[300,292],[470,232],[606,286],[606,472],[0,472]],'#7fae8d',4);
  rect(c,20,196,150,104,'#b5674a',5); poly(c,[[8,198],[95,150],[182,198]],'#7a4230',5);
  rect(c,58,238,52,62,INK,4); rect(c,120,216,36,36,SKY,4); text(c,'GOODS',95,182,24,CREAM);
  // signal gantry
  line(c,420,300,420,96,INK,9); line(c,540,300,540,96,INK,9); line(c,408,104,552,104,INK,10);
  for(let x=428;x<540;x+=28)line(c,x,104,x+20,140,INK,4);
  colourLight(c,472,190, wrong('y-gantry')?AMBER:RED);
  // crane
  line(c,302,330,302,92,INK,11); line(c,302,96,430,140,INK,9); line(c,302,96,214,150,INK,7);
  line(c,368,118,368,168,INK,4); circ(c,302,96,14,MUSTARD,4);
  if (!wrong('y-crane')) crate(c,338,168,60);
  else { line(c,368,168,352,190,INK,5); line(c,368,168,384,190,INK,5); }
  rect(c,0,330,606,142,'#a98a64',0);
  // shunter loco left, wagon centre
  rect(c,30,268,124,66,TEAL,5); rect(c,96,224,52,48,TEAL,5); rect(c,104,232,36,28,SKY,4);
  rect(c,38,238,22,34,INK,4); circ(c,92,296,17, wrong('y-lamp')?MUSTARD:'#40504e',4);
  if (wrong('y-lamp')) { c.fillStyle='rgba(233,168,33,.35)'; c.beginPath(); c.arc(92,296,34,0,7); c.fill(); }
  circ(c,58,342,19,'#20302e',5); circ(c,126,342,19,'#20302e',5); steam(c,48,224,t);
  rect(c,176,262,168,74,'#8a5a34',5); for(let i=0;i<4;i++)line(c,176,280+i*16,344,280+i*16,INK,3);
  circ(c,252,300,24,CREAM,4); text(c, wrong('y-wagon')?'3':'8',252,301,30,INK);
  circ(c,206,344,19,'#20302e',5); circ(c,314,344,19,'#20302e',5);
  rect(c,372,282,150,56,RED,5); circ(c,404,346,18,'#20302e',5); circ(c,490,346,18,'#20302e',5);
  text(c,'COAL',447,311,26,CREAM);
  crate(c,84,380,56); crate(c,142,392,48,'#b57a3e');
  if (wrong('y-crates')) crate(c,96,330,50,'#d9a45c');
  barrel(c,500,352, wrong('y-barrel')?RED:TEAL); barrel(c,546,366,MUSTARD);
  // coal sacks row
  for (const x of [356,404,452]) { if (wrong('y-sack') && x===404) continue;
    poly(c,[[x,428],[x+6,388],[x+38,388],[x+44,428]],'#4a4a52',4); text(c,'◆',x+22,410,18,CREAM); }
  person(c,566,392,RED,TEAL,.9);
  // direction arrow sign
  line(c,560,318,560,238,INK,7); c.save(); c.translate(560,238); if (wrong('y-arrow')) c.scale(-1,1);
  poly(c,[[-30,-16],[12,-16],[12,-30],[38,0],[12,30],[12,16],[-30,16]],MUSTARD,4); c.restore();
  rect(c,0,446,606,26,'#6b5138',0); line(c,0,446,606,446,'#d9d9d9',5);
}
