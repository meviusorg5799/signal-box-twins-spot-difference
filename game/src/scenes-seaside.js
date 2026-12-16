// scenes-seaside.js — Shift 3: Seaside Terminus. Pier, striped canopy,
// gulls, ice-cream cart, flags, boats beyond the train.
import { rect,circ,poly,line,text,skyBands,sun,cloud,semaphore,train,person,gull,INK,RED,TEAL,MUSTARD,SKY,CREAM,GREEN } from './painters.js';
export function drawSeaside(c, wrong, t) {
  skyBands(c,'#79bcd9','#cdeaf2',300); sun(c,540,56,28); cloud(c,300,48,.8);
  gull(c,392,84,1); gull(c,520,116,.8); gull(c,300,120,.7);
  if (wrong('s-gull')) gull(c,462,82,1);
  rect(c,0,238,606,86,TEAL,0);
  for(let x=10;x<606;x+=52){c.strokeStyle='rgba(255,248,234,.8)';c.lineWidth=4;c.beginPath();c.arc(x,262+(x%3)*18,16,Math.PI,0);c.stroke();}
  // boats
  for (const [bx,by,s] of [[384,214,1],[96,226,.75],[520,222,.65]]) {
    poly(c,[[bx-38*s,by+22*s],[bx+38*s,by+22*s],[bx+24*s,by+40*s],[bx-24*s,by+40*s]],RED,4);
    line(c,bx,by+20*s,bx,by-44*s,INK,5);
    poly(c,[[bx,by-44*s],[bx,by+16*s],[bx+34*s,by+16*s]],CREAM,4);
    if (wrong('s-sail') && bx===384) poly(c,[[bx+2,by-26],[bx+2,by-6],[bx+22,by-6]],TEAL,3);
    poly(c,[[bx,by-38*s],[bx,by+16*s],[bx-28*s,by+16*s]],MUSTARD,4);
  }
  rect(c,0,324,606,148,'#ecd9a8',0);
  // canopy with stripes
  for(let i=0;i<8;i++){const col=(wrong('s-canopy')&&i===3)?CREAM:(i%2?CREAM:RED);
    poly(c,[[150+i*32,132],[182+i*32,132],[190+i*32,166],[142+i*32,166]],col,3);}
  line(c,168,166,168,300,INK,7); line(c,392,166,392,300,INK,7);
  rect(c,196,104,168,30,TEAL,4); text(c,'SEASIDE',280,120,24,CREAM);
  // pier flag
  line(c,122,196,122,66,INK,7); poly(c,[[122,66],[176,82],[122,104]], wrong('s-flag')?TEAL:RED,4);
  train(c,168,424,264,TEAL, wrong('s-train')?'21':'12',RED);
  semaphore(c,540,336, wrong('s-signal')?GREEN:RED,.8);
  // lifebuoy on post
  line(c,72,392,72,262,INK,8); const ly=wrong('s-ring')?340:304;
  circ(c,72,ly,27,CREAM,5); circ(c,72,ly,13,SKY,4);
  for(const a of [.6,2.2,3.8,5.4]){c.fillStyle=RED;c.fillRect(72+Math.cos(a)*20-8,ly+Math.sin(a)*20-8,16,16);}
  // ice-cream cart
  rect(c,452,352,104,58,CREAM,5); poly(c,[[444,352],[564,352],[540,318],[468,318]],RED,4);
  circ(c,478,418,15,'#20302e',4); circ(c,530,418,15,'#20302e',4);
  poly(c,[[492,352],[516,352],[504,322]],'#d9a45c',4);
  circ(c,504,316,17, wrong('s-scoop')?GREEN:'#f2a7bb',4);
  text(c,'ICES',504,382,24,TEAL);
  person(c,120,392,RED,MUSTARD,.95); person(c,452,404,TEAL,RED,.85);
  if (!wrong('s-bucket')) { poly(c,[[128,404],[176,404],[168,444],[136,444]],RED,4); line(c,128,404,152,384,INK,4); line(c,176,404,152,384,INK,4); }
  else { poly(c,[[128,424],[176,424],[168,444],[136,444]],'#ecd9a8',0); }
  rect(c,0,448,606,24,'#c9a86a',0);
}
