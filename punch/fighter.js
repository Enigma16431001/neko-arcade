import {ink,grad,star,oval,path,line,rect,spark,paw} from './paint.js';

// Hand-drawn contours use a local joint at the wrist, the neck or the ankle.
function glove(g,x,y,scale,angle,reverse=false){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(scale*(reverse?-1:1),scale);
 // Wrist strap
 rect(g,-24,7,36,28,7,'#b20c3e',ink,4);
 rect(g,-23,12,33,13,3,'#fff5db',ink,2.5);
 line(g,'M-16 18L-10 18','#ff5141',3);
 // Fist and thumb
 path(g,'M-26 12C-33 7 -34 -11 -27 -22C-20 -35 7 -37 20 -30C33 -23 35 -9 32 2Q29 18 15 23C5 25 -13 21 -26 12Z',
  grad(g,-8,-32,5,21,'#ff7253','#ff303a','#e00e36','#9f0642'),ink,4.5);
 path(g,'M-26 12Q-9 15 1 12C17 8 30 -4 27 -20Q36 5 18 17Q7 26 -26 12','#97063c');
 path(g,'M-27 -9Q-27 -29 -7 -30L8 -30Q16 -30 23 -24Q2 -27 -8 -19Q-19 -12 -27 -9','#ff8765');
 oval(g,-14,-24,8,3.8,'#fff3c8',null,0,-.42);
 oval(g,-24,-16,2.8,2.3,'#ffe9b8');
 path(g,'M-21 13C-32 7 -33 -3 -24 -8C-17 -12 -6 -8 -1 2Q2 9 -3 14',
  grad(g,-22,-10,-17,15,'#ff594d','#f6193f','#b30838'),ink,3.5);
 line(g,'M-25 -3Q-21 -7 -16 -5','#ffb08b',2.5);
 line(g,'M7 17 Q17 16 23 8','#ff3052',3);
 g.restore()
}
function foot(g,x,y,angle){
 g.save();g.translate(x,y);g.rotate(angle);
 path(g,'M-15 -22L9 -22L12 -15Q26 -13 25 -3L23 1L-14 1Q-22 -3 -15 -22Z','#fff3de',ink,4.5);
 path(g,'M-14 -18L10 -16L15 -10Q2 -4 -15 -7Z','#efae87');
 line(g,'M-16 -5L23 -5',ink,2.8);
 line(g,'M11 -6L15 -11M18 -6L20 -9',ink,2.1);
 g.restore()
}
function head(g,t,blink,squint){
 g.save();g.translate(0,0);
 // Tails of the red headband
 const wave=Math.sin(t*6)*4;
 path(g,'M-56 -19Q-86 '+(-12+wave)+' -106 '+(-34+wave)+'L-100 -17L-112 -15Q-82 5 -56 -4Z','#ed2542',ink,4);
 path(g,'M-54 -11Q-93 -13 -101 '+(17-wave)+'L-87 12L-85 25Q-76 '+(1+wave)+' -56 1Z','#ef2040',ink,4);
 line(g,'M-69 -13Q-84 -12 -95 '+(-21+wave),'#ff9966',3);
 oval(g,-65,-10,11,11,'#e31a40',ink,4);
 const silhouette='M-67 -3C-70 -25 -66 -61 -59 -64Q-54 -70 -23 -44Q-5 -50 21 -46Q40 -63 54 -64Q62 -63 63 -23L64 -6Q80 17 63 34C47 54 3 56 -33 49Q-74 40 -74 15Q-74 3 -67 -3Z';
 path(g,silhouette,'#fff5d9',ink,6);
 g.save();g.clip(new Path2D(silhouette));
 path(g,'M-78 0Q-69 33 -37 36Q29 53 47 33Q69 20 69 10L83 52L-78 65Z','#efb596');
 path(g,'M-75 -48L-52 -80L-21 -50C-18 -30 -23 7 -66 10L-82 0Z','#ff932e');
 path(g,'M-19 -53Q0 -37 -3 -18T24 3Q39 -3 38 -36L55 -74Z','#ff9634');
 path(g,'M-3 -49L2 -30L11 -40L9 -52M-56 -64L-49 -44L-38 -49Z','#e86924');
 path(g,'M-72 2L-51 5L-65 13L-52 17L-73 23Z','#e66c24');
 path(g,'M-54 -50L-36 -36L-58 -25Z M36 -38L53 -52L55 -29Z','#fa8c7d','#5e2633',3);
 // Sweatband
 path(g,'M-71 -29Q-22 -49 67 -30L67 -15Q2 -29 -71 -7Z','#f32440',ink,3.5);
 path(g,'M-70 -26Q-11 -44 66 -28L66 -24Q-14 -36 -70 -19Z','#ff6343');
 path(g,'M-70 -11Q-40 -22 6 -23Q-38 -21 -68 -5Z','#a30837');
 rect(g,-1,-36,29,15,4,'#fff9dc',ink,2.3);paw(g,13,-28,.395,'#ee2239');
 // Eyes, muzzle and whiskers
 for(let j of [-1,1]){
  const x=14+j*25;
  if(blink||squint)line(g,'M'+(x-7)+' 4l7 -4l7 4',ink,4);
  else{
   oval(g,x,1,6.4,9.6,ink);
   oval(g,x+1.6,-2.6,2.6,3.3,'#fff');
   oval(g,x-.5,6.2,2,1.5,'#694974');
  }
  line(g,j===-1?'M-22 -14L-3 -7':'M31 -8L48 -16',ink,5.2);
  oval(g,x+3*j,16,10,4.6,'#ff9689');
 }
 oval(g,13,21,28,15,'#fffdf5');
 path(g,'M9 11Q14 9 19 11Q18 16 14 16Q9 15 9 11Z',ink);
 path(g,'M4 20Q11 23 14 16Q17 23 24 20Q21 33 14 33Q7 33 4 20Z','#e54056',ink,2.7);
 line(g,'M-1 17Q6 26 14 16Q21 26 28 17',ink,3.2);
 line(g,'M-65 -8Q-61 -30 -61 -45','#ffe59c',2.4);
 g.restore();
 line(g,silhouette,ink,5.5);
 line(g,'M-64 11L-38 14M-61 26L-39 21M53 12L72 8M54 20L73 23',ink,2.9);
 g.restore()
}
export function fighter(g,t,reach,impact,quality){
 g.save();
 const bob=Math.sin(t*5.6),lean=reach*(28+9*quality);
 // Tail swings around the planted leg.
 const tip=11*Math.sin(t*3.2);
 g.save();g.translate(-30+lean*.25,-47);g.rotate(-.13*reach);
 const tail='M-3 7Q-44 19 -64 '+(-14+tip)+'C-81 '+(-47+tip)+' -53 '+(-52+tip)+' -49 '+(-31+tip)+'Q-44 '+(-8+tip*.3)+' -6 -12Z';
 path(g,tail,'#ff9029',ink,5);g.save();g.clip(new Path2D(tail));
 line(g,'M-47 14L-39 -14M-67 -5L-42 -22','#d74c20',8);
 path(g,'M-72 '+(-14+tip)+'L-43 '+(-24+tip)+'V-64H-86Z','#fff6d9');
 g.restore();line(g,tail,ink,4.7);g.restore();
 // Legs and shorts
 line(g,'M-15 -42L-36 -19L-41 -16M20 -41L40 -16',ink,27);
 line(g,'M-15 -42L-36 -19L-41 -16M20 -41L40 -16','#f8c3a1',18);
 foot(g,-40-reach*7,-4,-.035+reach*.13);foot(g,35+reach*6,-4,.015);
 g.save();g.translate(lean*.31,bob*1.8+5*reach);
 path(g,'M-32 -101Q-51 -72 -40 -50L41 -50Q48 -78 26 -105Z','#fff6dc',ink,5);
 path(g,'M-38 -97L9 -73L39 -87L36 -106Z','#f2b593');
 path(g,'M-41 -67Q-3 -57 36 -68L51 -36L12 -24L0 -36L-9 -25L-53 -36Z',grad(g,0,-70,0,-25,'#419ff8','#175ae9','#24319c'),ink,5);
 line(g,'M-49 -41L-13 -30M17 -30L47 -40','#45dcff',4.5);
 path(g,'M-41 -70Q-7 -62 37 -70L41 -56Q-6 -46 -43 -56Z','#ffbd26',ink,4);
 oval(g,4,-59,12,11,'#ffef69',ink,3);
 star(g,4,-59,7,'#f35624',ink,1);
 g.restore();
 g.translate(lean,bob*3+7*reach);
 g.save();g.translate(-2+reach*8,-138+5*reach);g.rotate(-.045+bob*.024+reach*.13);
 const blink=t%4.3>4.16;head(g,t,blink,impact>.65);g.restore();
 // The punching arm telescopes in perspective.
 let ex=64+(44+quality*7)*reach,ey=-92+3*bob-36*reach;
 line(g,'M24 -82L'+ex+' '+ey,ink,34);
 line(g,'M24 -82L'+ex+' '+ey,'#ffefcd',24);
 if(reach>.15){
  line(g,'M35 -80L'+ex+' '+(ey+4),'#eab38d',5)
 }
 glove(g,ex,ey,1.0+reach*.37,.15+reach*1.14);
 glove(g,-43-13*reach,-81-bob*4+reach*10,1.07,-.21-reach*.37,true);
 g.restore()
}
export function bag(g,t,angle,impact){
 g.save();
 const swing=angle+.013*Math.sin(t*1.96);
 const metal=grad(g,-9,0,9,0,'#7883b0','#eff9ff','#7377ab');
 for(let j=0;j<40;j++){
  const y=-j*12;
  if(j%2)rect(g,-2.4,y-1,5,15,2,'#818fb6',ink,2.8);
  else{rect(g,-6.5,y-1,13,18,5,'#98a8d6',ink,2.5);rect(g,-2.5,y+3,5,10,2,'#34325d')}
 }
 g.rotate(swing);
 for(let d of [-1,1]){
  line(g,'M0 9L'+(38*d)+' 59',ink,8);
  line(g,'M0 9L'+(38*d)+' 59','#94b3da',3.5);
  for(let j=1;j<=4;j++){
   g.save();g.translate(d*7.3*j,10+9.35*j);g.rotate(-d*.64);
   rect(g,-4,-7,8,15,3,null,ink,4);rect(g,-4,-7,8,15,3,null,'#bfd1ed',2.2);g.restore()
  }
 }
 oval(g,0,8,9,9,metal,ink,3);oval(g,0,8,4,4,ink);
 g.translate(0,150);g.scale(1-impact*.08,1+impact*.035);
 const body='M-51 -84Q-51 -98 -40 -99Q0 -105 40 -99Q51 -98 51 -84L54 79Q54 98 38 99Q0 105 -38 99Q-54 98 -54 79Z';
 path(g,body,grad(g,-55,0,55,0,'#334269','#273250','#212240','#15152e','#352654'),ink,6);
 g.save();g.clip(new Path2D(body));
 // Bright leather panels and stitched bindings
 for(let d of [-1,1]){
  g.save();g.scale(1,d);
  path(g,'M-58 62Q-3 70 58 62V109H-58Z',grad(g,-52,0,52,0,'#ec0d35','#ff5034','#fd2831','#bb113d','#6e1341'),ink,4.5);
  line(g,'M-53 58Q0 66 53 58','#ffeeae',3.6);
  line(g,'M-53 70Q0 78 53 70','#ff9b66',2.2);
  line(g,'M-44 90Q0 96 44 90','#971137',2.5);
  g.restore()
 }
 path(g,'M-48 -86Q-50 -93 -32 -95L-32 94Q-47 93 -48 85Z','#bfeafa2f');
 path(g,'M38 -94L47 -91L50 88Q42 93 37 93Z','#090c2945');
 line(g,'M-44 -85L-44 75','#fffaed36',3);
 line(g,'M44 -84L46 77','#08092388',1.5);
 for(let i=-75;i<77;i+=9)line(g,'M33 '+i+'v4','#a1b3d14a',1.6);
 // Emblem
 g.translate(-6,0);g.scale(.94,1);
 oval(g,0,0,39,39,'#f74132',ink,3.2);
 oval(g,0,0,31,31,'#fff4ce',ink,2);
 oval(g,0,0,22,22,'#f3243b',ink,2);
 paw(g,0,1,.89,'#ffecd0');
 g.restore();line(g,body,ink,5.5);
 g.restore()
}
