// scenes-platform.js — Shift 1: Morning Platform. Red train, semaphore,
// station clock, departure board, porter trolley, suitcases, pigeons.
import { rect,circ,poly,line,text,skyBands,sun,cloud,semaphore,clockFace,train,person,suitcase,pigeon,steam,signBoard,INK,RED,TEAL,MUSTARD,SKY,CREAM,GREEN } from './painters.js';
export function drawPlatform(c, wrong, t) {
  skyBands(c); sun(c,66,64,30); cloud(c,470,58,.9); cloud(c,180,44,.7);
  rect(c,40,140,520,170,'#e8d3a8',5); poly(c,[[20,144],[303,66],[586,144]],TEAL,5);
  for(let i=0;i<6;i++){rect(c,66+i*84,196,52,64,SKY,4);line(c,92+i*84,196,92+i*84,260,INK,3);}
  rect(c,404,152,150,32,TEAL,4); text(c,'MORNINGTON',479,169,21,CREAM);
  circ(c,300,112,36,CREAM,6);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;line(c,300+Math.cos(a)*28,112+Math.sin(a)*28,300+Math.cos(a)*33,112+Math.sin(a)*33,INK,3);}
  const ha = wrong('p-clock') ? -0.5 : -1.65, ma = wrong('p-clock') ? 2.2 : 0.55;
  line(c,300,112,300+Math.cos(ha)*20,112+Math.sin(ha)*20,INK,7);
  line(c,300,112,300+Math.cos(ma)*28,112+Math.sin(ma)*28,RED,5); circ(c,300,112,5,INK,0);
  signBoard(c,42,182,112,64,['PLATFORM', wrong('p-board')?'5':'2'],INK,MUSTARD);
  rect(c,0,310,606,162,'#c9b18a',0);
  for(let x=0;x<606;x+=76)line(c,x,310,x-30,472,'rgba(23,48,46,.25)',4);
  steam(c,430,238,t);
  train(c,286,424,268,RED, wrong('p-loco')?'74':'47');
  semaphore(c,512,300, wrong('p-signal')?GREEN:RED,1.05);
  person(c,262,382,TEAL); person(c,120,330,RED,MUSTARD,.85);
  // porter trolley with parcels
  line(c,196,398,252,398,INK,7); line(c,252,398,272,356,INK,6);
  circ(c,206,412,14,'#20302e',4); circ(c,244,412,14,'#20302e',4);
  rect(c,192,356,58,40,'#c98d4b',4); line(c,192,376,250,376,INK,3);
  if (wrong('p-parcel')) rect(c,202,322,44,34,TEAL,4);
  suitcase(c,112,364,76,48, wrong('p-case')?MUSTARD:RED);
  suitcase(c,52,392,62,40,TEAL);
  pigeon(c,392,414,1); pigeon(c,486,428,-1);
  if (!wrong('p-pigeon')) pigeon(c,438,414,1);
  rect(c,0,452,606,20,'#8a6b4a',0); line(c,0,452,606,452,INK,4);
}
