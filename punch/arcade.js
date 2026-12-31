import {path,box,rect,star,line,oval,grad,glow,spark,label,round,paw} from './paint.js'
import {clamp} from './timing.js'
const ink='#130f30';
const glyphs={
 N:[41,'M0 54V0H14L27 27V0H41V54H27L14 27V54Z'],
 E:[36,'M0 0H36V12H15V20H33V32H15V42H36V54H0Z'],
 K:[42,'M0 0H15V21L27 0H43L27 26L43 54H26L16 35L15 37V54H0Z'],
 O:[43,'M0 16L1 -8Q1 -12 6 -10L18 0H25L38 -10Q42 -12 42 -7L43 16V38Q43 54 27 54H16Q0 54 0 38ZM15 16V38Q15 42 19 42H24Q28 42 28 38V16Q28 12 24 12H19Q15 12 15 16Z'],
 P:[40,'M0 0H26Q40 0 40 14V23Q40 36 26 36H15V54H0ZM15 11V24H21Q26 24 26 20V15Q26 11 21 11Z'],
 U:[42,'M0 0H15V37Q15 42 21 42Q27 42 27 37V0H42V38Q42 54 26 54H16Q0 54 0 38Z'],
 C:[40,'M40 21H25V17Q25 12 20 12Q15 12 15 17V37Q15 42 20 42Q25 42 25 37V33H40V39Q40 54 24 54H16Q0 54 0 38V16Q0 0 16 0H24Q40 0 40 15Z'],
 H:[41,'M0 0H15V20H26V0H41V54H26V33H15V54H0Z'],
 '!':[17,'M0 0H17L15 35H2ZM1 40H16V54H1Z']
};
function logo(g,w,h){
 g.save();g.scale(w/460,h/112);g.translate(17,13);g.rotate(-.028);g.transform(1,0,-.148,1,4,6);
 const letters=[];let x=0;
 for(const c of 'NEKO PUNCH!'){
  if(c===' '){x+=10;continue}
  const [width,geom]=glyphs[c];
  let d=geom;

  letters.push({c,x,d:new Path2D(d)});x+=width+3.5
 }
 g.translate((422-x)/2,0);
 function group(lw,color,offset=0){
  g.save();g.translate(0,offset);
  for(let l of letters){
   g.save();g.translate(l.x,0);g.strokeStyle=color;g.fillStyle=color;g.lineWidth=lw;
   g.stroke(l.d);g.fill(l.d,'evenodd');g.restore()
  }
  g.restore()
 }
 group(12,ink,8);group(11,ink,3);group(10,ink);
 group(5,'#b11a49',6);group(5,'#f54a2e',4);group(6,ink);
 for(let {x,c,d} of letters){
  g.save();g.translate(x,0);
  const gold=x>174;
  g.fillStyle=gold?grad(g,0,0,0,54,'#fff592','#ffdf35','#ffbc0f','#ff7909'):grad(g,0,0,0,54,'#ffffff','#fffefa','#fff3cd','#ffbf79');
  g.fill(d,'evenodd');g.save();g.clip(d,'evenodd');
  box(g,0,0,45,3.6,gold?'#ffffcc':'#fff');box(g,0,50,45,5,gold?'#f65e08':'#f79a5b');
  path(g,'M-1 1H48V21Q14 26 -1 32Z','#fffbea22');g.restore();
  if(c==='O')path(g,'M5 4V-5L13 1Z M30 2L38 -5V5Z','#ff7080');
  g.restore()
 }
 g.restore()
}
function badge(g,x,y,unit,title){
 g.save();g.translate(x,y);g.scale(unit,unit);
 const pos=title?67:54;
 for(let d of [1,-1]){
  g.save();g.scale(d,1);
  for(let i=0;i<3;i++){
   const a=pos+3*i;
   path(g,'M'+a+' '+(-5+5*i)+'l'+(28-i*6)+' 0l-5 3h-'+(23-i*6)+'Z','#ffb31a',ink,1.3)
  }
  g.restore()
 }
 label(g,title?'ネ コ パ ン チ':'',0,1,16,'#fffbe4',ink,5);
 g.restore()
}
export function titleImage(w,h,dpr=2){
 const cv=document.createElement('canvas');cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
 const g=cv.getContext('2d');round(g);g.scale(dpr,dpr);
 const {width}=cv,scale=width/dpr/460;
 g.save();g.scale(scale,scale);
 for(let k of [-1,1]){
  g.save();g.translate(230+k*184,43);g.scale(k,1);
  path(g,'M-14 -19L35 -34L16 -8L45 -10L10 11L26 10L-5 32L-28 18Z','#ffbc15',ink,6);
  path(g,'M-9 -16L29 -29L10 -4L32 -7L-6 6Z','#fff577');g.restore()
 }
 logo(g,460,112);
 badge(g,230,99,1.24,true);
 star(g,68,13,11,'#ffe44d',ink,3,.32);
 spark(g,398,79,10,'#fff264');
 g.restore();
 return cv
}
export function trophy(g,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s);
 for(let k of [1,-1]){
  g.save();g.scale(k,1);line(g,'M11 -10L19 -10Q20 2 9 2',ink,7);line(g,'M11 -10L19 -10Q20 2 9 2','#ffb916',3);g.restore()
 }
 rect(g,-3,2,6,13,1,'#ffae1a',ink,3);rect(g,-10,12,20,5,1.7,'#ffcf2e',ink,3);
 path(g,'M-13 -15H13Q13 6 0 7Q-13 6 -13 -15Z',grad(g,-12,0,12,0,'#ff9423','#ffcf19','#fff27a','#ff9720'),ink,3);
 rect(g,-14,-16,28,5,1.8,'#fff277',ink,2.7);
 star(g,0,-3,6,'#dd6e06',null,0);
 g.restore()
}
export function meter(g,x,y,w,h,pos,hit){
 g.save();g.translate(x-w/2,y);g.scale(w/360,h/40);
 const track=334,xx=13+track*pos;
 rect(g,0,-23,360,50,21,'#060925','#080820',3);
 rect(g,1,-24,358,48,21,'#413978','#999ee5',2.3);
 rect(g,5,-20,350,40,18,'#0c0b2b',ink,2);
 const colors=['#4866fb','#347eff','#3995ff','#2bbaff','#2dd7ef','#46efd6','#87f097','#c8f561','#ffdb3a','#ffae10'];
 for(let i=0;i<21;i++){
  const cx=13+track/21*(i+.5);
  const col=colors[Math.min(9,i,20-i)];
  rect(g,cx-6.7,-14,13.4,28,3,col);
  rect(g,cx-6.7,-14,13.4,9,2.5,'#ffffff55');
  rect(g,cx-6.7,8,13.4,6,2.6,'#10207345')
 }
 glow(g,180,0,42,'#ffad3288');
 g.save();g.translate(180,0);g.scale(Math.min(1.05,Math.max(.68,9*h/w)),1);g.translate(-180,0);
 star(g,180,0,22,'#ffd31c',ink,3.4);star(g,180,-1,17,'#fff37c',null,0);
 star(g,180,-1,10,'#fff',null,0);
 g.restore();
 if(hit){
  const last=13+track*hit.x;
  path(g,'M'+last+' 17l-6 10h12Z','#ff4b45',ink,2.2)
 }
 g.save();g.translate(xx,0);
 line(g,'M0 -18V19',ink,8);line(g,'M0 -18V19','#ffffff',4);
 path(g,'M-12 -33H12L0 -14Z','#fffde9',ink,3.5);
 path(g,'M-7 27L0 16L7 27Z','#fff',ink,3);
 g.restore();g.restore()
}
export function resultScore(g,w,cy,hit,u,age){
 const p=age<.27?1+.135*Math.sin(Math.PI*age/.27):1;
 const hot=hit.score>=900;
 g.save();g.translate(w/2,cy);g.scale(u*p,u*p);g.transform(1,0,-.09,1,0,0);
 const gold=grad(g,0,-19,0,36,'#fffbd1','#ffe34b','#ffae13','#ff7306');
 const text=String(hit.score);
 g.font='1000 78px Arial, sans-serif';
 const width=g.measureText(text).width;
 const x=-15;
 label(g,text,x,15,78,'#f13639',ink,12,'Arial,sans-serif');
 label(g,text,x,10,78,gold,ink,8,'Arial,sans-serif');
 label(g,'点',x+width/2+17,24,23,'#fff7dd',ink,5);
 const str=hit.grade;
 label(g,str,0,-34,24,hot?'#ffee53':'#fff9f0',ink,6,'Arial,sans-serif');
 for(let d of [1,-1]){
  const dx=d*(width*.5+48);
  star(g,dx,1,hot?15:11,'#ffdb26',ink,3,d*.32);
  spark(g,dx+d*13,19,6)
 }
 g.restore()
}
