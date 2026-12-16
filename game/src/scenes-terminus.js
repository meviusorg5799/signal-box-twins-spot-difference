// scenes-terminus.js — Shift 6: Grand Terminus Finale. Arched glass roof,
// three trains, bold crowd figures, big clock, banners, luggage mountain.
import { rect,circ,poly,line,text,semaphore,person,suitcase,pigeon,INK,RED,TEAL,MUSTARD,SKY,CREAM,GREEN } from './painters.js';
export function drawTerminus(c, wrong, t) {
  rect(c,0,0,606,472,'#bfe0ea',0);
  // arched glass roof
  c.beginPath(); c.arc(303,330,300,Math.PI,0); c.fillStyle='#8fc7dd'; c.fill();
  c.strokeStyle=INK; c.lineWidth=7; c.stroke();
  for(let i=0;i<=6;i++){const a=Math.PI+i*Math.PI/6;line(c,303,330,303+Math.cos(a)*300,330+Math.sin(a)*300,INK,4);}
  for(const r of [110,190,258]){c.beginPath();c.arc(303,330,r,Math.PI,0);c.strokeStyle='rgba(23,48,46,.55)';c.lineWidth=4;c.stroke();}
  if (wrong('t-arch')) poly(c,[[368,66],[438,96],[404,158],[344,128]],TEAL,4);
  circ(c,303,88,42,CREAM,7);
  const ha=wrong('t-clock')?0.4:-1.9, ma=wrong('t-clock')?-1.4:0.9;
  line(c,303,88,303+Math.cos(ha)*24,88+Math.sin(ha)*24,INK,8);
  line(c,303,88,303+Math.cos(ma)*34,88+Math.sin(ma)*34,RED,6); circ(c,303,88,6,INK,0);
  // banners
  line(c,60,110,186,110,INK,5); rect(c,66,110,112,64, wrong('t-banner')?TEAL:RED,5);
  text(c,'EXCURSION',122,134,20,CREAM); text(c,'★ ★ ★',122,158,18,MUSTARD);
  line(c,420,110,546,110,INK,5); rect(c,426,110,112,64,MUSTARD,5);
  text(c,'SEASIDE',482,134,22,INK); text(c,'SPECIAL',482,158,20,INK);
  // poster
  rect(c,524,168,64,84,CREAM,5);
  if (wrong('t-poster')) { circ(c,556,202,20,MUSTARD,4); circ(c,566,196,17,CREAM,0); }
  else { circ(c,556,202,20,MUSTARD,4); }
  text(c,'GO!',556,238,18,RED);
  pigeon(c,318,206,.8); pigeon(c,382,196,-.8);
  if (wrong('t-pigeon')) { pigeon(c,350,206,.8); pigeon(c,282,222,.7); }
  else pigeon(c,350,222,.7);
  // hanging lamp
  line(c,202,178,202,224,INK,5); circ(c,202,242,19, wrong('t-lamp')?MUSTARD:'#d8e4e2',5);
  if (wrong('t-lamp')){c.fillStyle='rgba(233,168,33,.3)';c.beginPath();c.arc(202,242,38,0,7);c.fill();}
  rect(c,0,330,606,142,'#c9b18a',0);
  // three trains: left, centre, right bays
  const bay=(x,body,num,stripe)=>{rect(c,x,286,168,86,body,5);rect(c,x,274,168,16,INK,4);
    for(let i=0;i<3;i++)rect(c,x+14+i*52,298,40,36,SKY,4);
    rect(c,x,344,168,14,stripe,3);circ(c,x+84,358,0,CREAM,0);
    circ(c,x+34,380,17,'#20302e',5);circ(c,x+134,380,17,'#20302e',5);
    circ(c,x+84,320,19,CREAM,4);text(c,num,x+84,321,22,INK);};
  bay(28,RED, wrong('t-train')?'8':'3',MUSTARD);
  bay(219,TEAL,'5', wrong('t-stripe')?RED:MUSTARD);
  bay(410,'#7a4a8b','9',CREAM);
  // centre number sits at 303,320 — stripe diff marker is lower at 382,382 on centre bay edge
  semaphore(c,472,372, wrong('t-signal')?GREEN:RED,.8);
  // crowd
  person(c,150,420,TEAL,RED,.95); person(c,252,420,RED, wrong('t-hat')?RED:MUSTARD,1);
  person(c,338,428,TEAL,MUSTARD,.9); person(c,420,420,RED,TEAL,.95);
  // luggage mountain
  suitcase(c,478,404,88,44,TEAL); suitcase(c,492,366,72,40,RED);
  if (!wrong('t-luggage')) suitcase(c,504,334,54,34,MUSTARD);
  // porter trolley (moves left when wrong)
  const tx=wrong('t-trolley')?58:92;
  line(c,tx-34,448,tx+34,448,INK,7); circ(c,tx-24,458,11,'#20302e',4); circ(c,tx+24,458,11,'#20302e',4);
  rect(c,tx-28,408,56,38,'#c98d4b',4); person(c,tx+52,420,TEAL,MUSTARD,.85);
  rect(c,0,462,606,10,'#8a6b4a',0);
}
