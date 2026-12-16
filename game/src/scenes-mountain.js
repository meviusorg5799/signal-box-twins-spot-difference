// scenes-mountain.js — Shift 4: Mountain Pass. Viaduct, tunnel mouth,
// snow peaks, pines, crossing keeper hut, warning signs.
import { rect,circ,poly,line,text,skyBands,cloud,semaphore,train,person,pine,steam,INK,RED,TEAL,MUSTARD,SKY,CREAM,GREEN,AMBER } from './painters.js';
export function drawMountain(c, wrong, t) {
  skyBands(c,'#8fc3dc','#d7ecf2',320); cloud(c,500,52,.85); cloud(c,300,38,.6);
  poly(c,[[-20,320],[142,54],[310,320]],'#6d87a0',5);
  poly(c,[[220,320],[420,96],[606,320]],'#7d99b2',5);
  const cap = wrong('m-snow') ? 34 : 62;
  poly(c,[[142-cap,54+cap*1.55],[142,54],[142+cap,54+cap*1.55],[142+cap*.4,54+cap*1.25],[142,54+cap*1.6],[142-cap*.45,54+cap*1.22]],'#fff8ea',4);
  poly(c,[[372,176],[420,96],[470,176],[442,158],[420,182],[396,156]],'#fff8ea',4);
  poly(c,[[0,472],[0,330],[220,290],[430,336],[606,306],[606,472]],'#5d9b7a',4);
  // tunnel mouth in the hill
  poly(c,[[238,352],[238,262],[302,214],[366,262],[366,352]],'#8a8f96',5);
  poly(c,[[262,352],[262,278],[302,244],[342,278],[342,352]],INK,4);
  circ(c,302,238,23,CREAM,4); text(c, wrong('m-sign')?'9':'4',302,239,28,INK);
  // viaduct arches foreground
  rect(c,0,368,606,104,'#b08968',0);
  for(let i=0;i<4;i++){const x=40+i*150;poly(c,[[x,472],[x,404],[x+52,378],[x+104,404],[x+104,472]],'#7a5c40',4);}
  line(c,0,368,606,368,INK,6);
  if (wrong('m-lamp')) { line(c,382,378,382,404,INK,4); circ(c,382,416,14,MUSTARD,4); }
  steam(c,150,238,t);
  train(c,86,368,300,TEAL,'7',RED);
  if (wrong('m-window2')) rect(c,232,292,52,34,MUSTARD,4);
  semaphore(c,540,268, wrong('m-signal')?GREEN:AMBER,.8);
  pine(c,452,392,1); pine(c,66,430,.85);
  if (!wrong('m-pine')) pine(c,482,382,1.15);
  // crossing keeper hut
  rect(c,478,330,92,76,'#e8d3a8',5); poly(c,[[466,332],[524,292],[582,332]],RED,5);
  rect(c,504,344,38,36, wrong('m-window')?MUSTARD:SKY,4); line(c,523,344,523,380,INK,3);
  rect(c,486,382,24,24,INK,3);
  // warning triangle
  line(c,92,448,92,404,INK,7); c.save(); c.translate(92,384); if (wrong('m-warn')) c.rotate(Math.PI);
  poly(c,[[0,-30],[30,22],[-30,22]],MUSTARD,5); text(c,'!',0,8,32,INK); c.restore();
  if (wrong('m-goat')) { const x=212,y=404; rect(c,x-30,y-16,60,30,CREAM,4); circ(c,x+40,y-22,15,CREAM,4);
    line(c,x+34,y-34,x+26,y-48,INK,5); line(c,x+46,y-34,x+52,y-48,INK,5);
    line(c,x-20,y+14,x-20,y+34,INK,6); line(c,x+20,y+14,x+20,y+34,INK,6); circ(c,x+44,y-24,3,INK,0); }
  else { pine(c,212,448,.7); }
  person(c,404,420,RED,MUSTARD,.85);
}
