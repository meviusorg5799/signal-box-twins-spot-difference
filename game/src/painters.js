// painters.js — bold railway-poster primitives shared by every scene.
// Flat colour, thick ink outlines, big shapes that read at thumbnail size.
export const INK = '#17302e', CREAM = '#f6ead2', RED = '#d63a2f', TEAL = '#14707a',
  MUSTARD = '#e9a821', SKY = '#8fc7dd', PAPER = '#f3e5c3', GREEN = '#2e9e5b', AMBER = '#f2a007';
export function rect(c,x,y,w,h,fill,lw=4){c.fillStyle=fill;c.fillRect(x,y,w,h);if(lw){c.strokeStyle=INK;c.lineWidth=lw;c.strokeRect(x,y,w,h);}}
export function circ(c,x,y,r,fill,lw=4){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=fill;c.fill();if(lw){c.strokeStyle=INK;c.lineWidth=lw;c.stroke();}}
export function poly(c,pts,fill,lw=4){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))c.lineTo(p[0],p[1]);c.closePath();c.fillStyle=fill;c.fill();if(lw){c.strokeStyle=INK;c.lineWidth=lw;c.lineJoin='round';c.stroke();}}
export function line(c,x1,y1,x2,y2,col=INK,w=5){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
export function text(c,s,x,y,size=28,fill=INK,align='center',weight=900){c.fillStyle=fill;c.font=`${weight} ${size}px "Arial Narrow",Arial,sans-serif`;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);}
export function skyBands(c,top='#7fbcd6',mid='#bfe0ea',horizon=330){rect(c,0,0,606,horizon,top,0);rect(c,0,horizon-90,606,90,mid,0);}
export function sun(c,x,y,r=34){circ(c,x,y,r,MUSTARD,5);for(let i=0;i<8;i++){const a=i*Math.PI/4;line(c,x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8),x+Math.cos(a)*(r+22),y+Math.sin(a)*(r+22),MUSTARD,7);}}
export function cloud(c,x,y,s=1){c.fillStyle='#fff8ea';for(const [dx,dy,r] of [[0,0,30],[34,6,24],[-34,8,22],[8,-14,24]]){c.beginPath();c.arc(x+dx*s,y+dy*s,r*s,0,7);c.fill();}line(c,x-48*s,y+20*s,x+52*s,y+20*s,INK,4);}
export function hills(c,y,col='#5d9b7a'){poly(c,[[0,y],[120,y-80],[250,y-20],[380,y-95],[520,y-30],[606,y-70],[606,472],[0,472]],col,4);}
export function rails(c,y=430){rect(c,0,y,606,472-y,'#8a6b4a',0);for(let x=8;x<606;x+=44)rect(c,x,y+16,30,10,'#5d4630',0);line(c,0,y+12,606,y+12,'#d9d9d9',6);line(c,0,y+34,606,y+34,'#d9d9d9',6);}
export function semaphore(c,x,y,aspect,scale=1){ // aspect: RED/GREEN/AMBER colour
  line(c,x,y+95*scale,x,y-55*scale,INK,8*scale);rect(c,x-16*scale,y+88*scale,32*scale,12*scale,INK,0);
  const ang = aspect===GREEN ? -0.7 : aspect===AMBER ? -0.25 : 0.15;
  c.save();c.translate(x,y-42*scale);c.rotate(ang);rect(c,0,-11*scale,74*scale,22*scale,RED,4);rect(c,48*scale,-11*scale,16*scale,22*scale,'#fff8ea',0);c.restore();
  circ(c,x,y-42*scale,13*scale,INK,3);circ(c,x,y+6*scale,17*scale,'#20302e',4);circ(c,x,y+6*scale,10*scale,aspect,0);
}
export function colourLight(c,x,y,aspect){line(c,x,y+70,x,y-30,INK,8);rect(c,x-20,y-72,40,78,'#20302e',4);circ(c,x,y-50,12,aspect===RED?RED:'#5a2b27',3);circ(c,x,y-18,12,aspect===GREEN?GREEN:aspect===AMBER?AMBER:'#274036',3);}
export function clockFace(c,x,y,r,hourAngle,minAngle){circ(c,x,y,r,CREAM,6);for(let i=0;i<12;i++){const a=i*Math.PI/6;line(c,x+Math.cos(a)*(r-9),y+Math.sin(a)*(r-9),x+Math.cos(a)*(r-3),y+Math.sin(a)*(r-3),INK,3);}line(c,x,y,x+Math.cos(hourAngle)*r*.55,y+Math.sin(hourAngle)*r*.55,INK,7);line(c,x,y,x+Math.cos(minAngle)*r*.8,y+Math.sin(minAngle)*r*.8,RED,5);circ(c,x,y,5,INK,0);}
export function train(c,x,y,w,body,number,stripe=MUSTARD){ // side-on poster train, y = rail top
  rect(c,x,y-92,w,72,body,5);rect(c,x,y-104,w,16,INK,4);rect(c,x,y-38,w,14,stripe,3);
  const n=Math.max(3,Math.floor(w/64));
  for(let i=0;i<n;i++)rect(c,x+16+i*(w-32)/n,y-84,(w-32)/n-14,34,SKY,4);
  circ(c,x+42,y-8,20,'#20302e',5);circ(c,x+w-42,y-8,20,'#20302e',5);circ(c,x+w/2,y-8,16,'#20302e',5);
  circ(c,x+w/2,y-58,21,CREAM,4);text(c,number,x+w/2,y-57,24,INK);
}
export function locoFront(c,x,y,body,number){rect(c,x-62,y-150,124,128,body,5);rect(c,x-74,y-166,148,20,INK,4);circ(c,x,y-108,34,SKY,5);rect(c,x-62,y-58,124,16,MUSTARD,3);circ(c,x-38,y-8,20,'#20302e',5);circ(c,x+38,y-8,20,'#20302e',5);circ(c,x,y-34,18,CREAM,4);text(c,number,x,y-33,22,INK);}
export function person(c,x,y,coat,hat=MUSTARD,s=1){circ(c,x,y-62*s,15*s,'#e8b48a',4);rect(c,x-20*s,y-82*s,40*s,10*s,hat,3);rect(c,x-11*s,y-96*s,22*s,16*s,hat,3);poly(c,[[x-16*s,y],[x-11*s,y-48*s],[x+11*s,y-48*s],[x+16*s,y]],coat,4);line(c,x-8*s,y,x-10*s,y+26*s,INK,8*s);line(c,x+8*s,y,x+12*s,y+26*s,INK,8*s);}
export function suitcase(c,x,y,w,h,col){rect(c,x,y,w,h,col,4);line(c,x+w/2-14,y,x+w/2-14,y-12,INK,5);line(c,x+w/2+14,y,x+w/2+14,y-12,INK,5);line(c,x+w/2-14,y-12,x+w/2+14,y-12,INK,5);line(c,x+10,y,x+10,y+h,INK,3);line(c,x+w-10,y,x+w-10,y+h,INK,3);}
export function crate(c,x,y,s,col='#c98d4b'){rect(c,x,y,s,s,col,4);line(c,x,y,x+s,y+s,INK,3);line(c,x+s,y,x,y+s,INK,3);}
export function barrel(c,x,y,col){rect(c,x,y,42,58,col,4);line(c,x,y+14,x+42,y+14,INK,4);line(c,x,y+44,x+42,y+44,INK,4);}
export function pine(c,x,y,s=1){rect(c,x-6*s,y-30*s,12*s,32*s,'#6b4a2c',3);for(let i=0;i<3;i++)poly(c,[[x-(46-i*11)*s,y-(24+i*34)*s],[x+(46-i*11)*s,y-(24+i*34)*s],[x,y-(86+i*34)*s]],'#2f7a52',4);}
export function pigeon(c,x,y,flip=1){c.save();c.translate(x,y);c.scale(flip,1);poly(c,[[-24,4],[8,-12],[26,2],[8,12],[-16,12]],'#7d8fa3',4);circ(c,24,-8,10,'#5d7a94',4);poly(c,[[32,-8],[46,-4],[32,0]],MUSTARD,3);circ(c,26,-10,3,INK,0);line(c,-4,12,-4,24,RED,4);line(c,8,12,8,24,RED,4);c.restore();}
export function gull(c,x,y,s=1){c.strokeStyle=INK;c.lineWidth=5;c.lineCap='round';c.beginPath();c.arc(x-18*s,y,18*s,Math.PI*1.15,Math.PI*1.95);c.stroke();c.beginPath();c.arc(x+18*s,y,18*s,Math.PI*1.05,Math.PI*1.85);c.stroke();circ(c,x,y+2,6,'#fff8ea',3);}
export function steam(c,x,y,t){for(let i=0;i<4;i++){const p=((t*0.25+i*0.25)%1);circ(c,x+p*36,y-p*64,12+p*20,'rgba(255,248,234,0.85)',0);}}
export function signBoard(c,x,y,w,h,lines,bg=TEAL,fg=CREAM){rect(c,x,y,w,h,bg,5);lines.forEach((s,i)=>text(c,s,x+w/2,y+h/2+(i-(lines.length-1)/2)*30,lines.length>1?24:34,fg));}
