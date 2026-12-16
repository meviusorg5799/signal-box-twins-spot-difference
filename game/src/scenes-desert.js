// scenes-desert.js — Shift 5: Desert Junction. Water tower, cacti,
// telegraph poles, handcar, mesas, level crossing.
import { rect,circ,poly,line,text,skyBands,sun,cloud,colourLight,train,person,barrel,steam,INK,RED,TEAL,MUSTARD,CREAM,GREEN } from './painters.js';
export function drawDesert(c, wrong, t) {
  skyBands(c,'#a8d3e6','#f2dfae',330); sun(c,64,60,32); cloud(c,520,48,.7);
  poly(c,[[330,300],[380,168],[548,168],[606,300]],'#c47a4e',5);
  if (wrong('d-mesa')) rect(c,386,196,168,20,'#f2dfae',3);
  poly(c,[[-20,320],[60,214],[196,214],[250,320]],'#d18d5a',5);
  rect(c,0,320,606,152,'#ecd29a',0);
  for(let x=16;x<606;x+=72)line(c,x,452,x+34,452,'rgba(122,84,40,.5)',5);
  // water tower
  line(c,96,340,116,208,INK,9); line(c,188,340,168,208,INK,9); line(c,102,286,182,286,INK,6);
  rect(c,78,104,128,104,TEAL,5); poly(c,[[68,106],[142,62],[216,106]],RED,5);
  text(c, wrong('d-tower')?'WATRE':'WATER',142,150,34,CREAM);
  line(c,196,208,196,300,INK,8); line(c,196,300,228,300,INK,8);
  // telegraph poles + wire birds
  for(const x of [268,398,520]){line(c,x,330,x,128,INK,8);line(c,x-30,146,x+30,146,INK,7);}
  c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(238,146);c.quadraticCurveTo(332,182,428,146);c.stroke();
  c.beginPath();c.moveTo(368,146);c.quadraticCurveTo(462,182,550,146);c.stroke();
  const birds = wrong('d-birds') ? [300,332,364,396] : [316,356];
  for(const bx of birds){circ(c,bx,150+Math.sin(bx)*8,11,INK,0);poly(c,[[bx+8,146+Math.sin(bx)*8],[bx+24,150+Math.sin(bx)*8],[bx+8,156+Math.sin(bx)*8]],MUSTARD,2);}
  if (wrong('d-dust')) { c.strokeStyle='#c9a86a'; for(let i=0;i<4;i++){c.lineWidth=7;c.beginPath();c.arc(202,300-i*26,16+i*9,Math.PI*.15,Math.PI*1.5);c.stroke();} }
  steam(c,300,252,t);
  train(c,232,424,268,RED, wrong('d-loco')?'9':'6',TEAL);
  colourLight(c,558,372, wrong('d-cross')?GREEN:RED);
  // crossing crossbuck
  line(c,528,332,560,300,INK,7); line(c,560,332,528,300,INK,7);
  // cactus
  const cx=502; rect(c,cx-14,300,28,118,'#3d8b5f',4);
  if (!wrong('d-cactus')) { rect(c,cx-46,322,18,52,'#3d8b5f',4); rect(c,cx-46,362,34,16,'#3d8b5f',4); }
  rect(c,cx+28,312,18,58,'#3d8b5f',4); rect(c,cx+12,358,34,16,'#3d8b5f',4);
  circ(c,cx,292,10,'#f2a7bb',3);
  // handcar
  rect(c,204,376,116,16,'#8a5a34',4); line(c,262,376,262,338,INK,7); line(c,232,338,292,338,INK,7);
  circ(c,226,404, wrong('d-wheel')?30:18,'#20302e',5); circ(c,300,404,18,'#20302e',5);
  person(c,262,376,TEAL,RED,.8);
  // junction sign
  line(c,432,448,432,384,INK,7); c.save(); c.translate(432,384); if (wrong('d-sign')) c.scale(-1,1);
  poly(c,[[-44,-18],[20,-18],[20,-32],[52,0],[20,32],[20,18],[-44,18]],CREAM,4); text(c,'EAST',-8,1,20,INK); c.restore();
  if (wrong('d-barrel')) barrel(c,71,383,RED); else barrel(c,140,398,TEAL);
  rect(c,0,448,606,24,'#c9a86a',0); line(c,0,448,606,448,INK,4);
}
