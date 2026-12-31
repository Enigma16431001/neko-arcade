import {path,line,oval,box,grad,glow,star,spark,paw,round,rng,ink} from './paint.js'
import {illustration} from './fish.js'
const TAU=Math.PI*2;
function cloud(g,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s);
 const shape='M-96 3Q-89 -18 -65 -15Q-60 -42 -34 -36C-7 -102 57 -69 55 -29Q82 -40 83 -11Q100 -15 113 2Q33 14 -96 3Z';
 path(g,shape,'#fffef3');g.clip(new Path2D(shape));
 path(g,'M-101 5Q-69 -10 -48 -1Q-36 -19 -23 -14Q6 -34 21 -22Q49 -25 53 -42Q57 -35 52 -22Q78 -22 78 -2L113 -4V19H-99Z','#cbf2fc');
 g.restore()
}
function palm(g,x,y,s,flip=1){
 g.save();g.translate(x,y);g.scale(s*flip,s);
 path(g,'M-8 2Q-13 -53 28 -90L34 -88Q1 -45 7 3Z','#b66340','#165165',2.3);
 for(let i=0;i<6;i++)line(g,'M'+(-7+i*i*.65)+' '+(-6-12*i)+'l9 3','#713d31',2);
 g.translate(30,-85);
 for(let [angle,sz,rev] of [[-2.6,.83,1],[-1.1,.94,1],[-.48,1,1],[.35,.9,1],[.92,.75,1],[-.25,1,-1],[.58,.89,-1]]){
  g.save();g.scale(rev,1);g.rotate(angle);g.scale(sz,sz);
  path(g,'M-4 0Q31 -34 68 20Q54 11 45 9L34 -3L37 7L24 4L16 -5L17 3Z','#36b957','#096470',2);
  path(g,'M-4 0Q30 -31 65 17Q36 -8 -4 0','#90df45');
  g.restore()
 }
 for(let i of [-1,0,1])oval(g,i*7,6+Math.abs(i)*4,5,5,'#b27029','#14555f',1.6);
 g.restore()
}
function frond(g,x,y,s,angle,col,r,d=4){
 g.save();g.translate(x,y);g.scale(s,s);g.rotate(angle);
 line(g,'M0 4Q-9 -25 1 -43',col,14);
 if(d>0){
  frond(g,1,-42,.76,r(-.68,.38),col,r,d-1);
  frond(g,-3,-26,.72,r(.38,1.21),col,r,d-1)
 }
 g.restore()
}
function lagoon(g,w,h,u,b,top,H){
 const r=rng(2292),horizon=top+.324*H;
 box(g,0,0,w,h,grad(g,0,0,0,horizon,'#229ffa','#47ceff','#9feafb','#ffedb2'));
 glow(g,w*.33,horizon*.54,horizon*.62,'#fffcd365');
 for(let i=0;i<18;i++){
  let x=r(0,w),y=r(0,horizon*.85);
  spark(g,x,y,r(2,5),'#ffffffa5')
 }
 const middle=w/2;
 for(let j of [-1,1]){
  cloud(g,middle+j*Math.max(w*.52,188*u),horizon*.62,1.02*u);
  cloud(g,middle+j*Math.max(w*.44,160*u),horizon*.895,.86*u);
  cloud(g,middle+j*132*u,horizon*.76,.5*u);
 }
 // Soft hills and the reef on the horizon.
 for(let i=0;i<2;i++){
  for(let j=0;j<18;j++){
   const x=r(0,w);oval(g,x,horizon+6*u,r(12,73)*u,r(6,22-i*6)*u,i?'#48bac1':'#7cc8c3')
  }
 }
 for(let k of [-1,1]){
  const x=middle+k*Math.min(w*.47,364*u);g.save();g.translate(x,horizon);g.scale(u,u);
  const s=k<0?1:.77;
  g.scale(-k*s,s);palm(g,-14,-9,.8);palm(g,40,-5,.52,-1);
  for(let i=0;i<16;i++){
   const x=r(-75,50);oval(g,x,-r(2,12),r(7,20),r(6,15),['#5eba4c','#189363','#98d741','#017969'][i%4])
  }
  oval(g,-9,1,90,13,'#f0b452');oval(g,-11,0,83,9,'#ffe58a');oval(g,6,4,97,5,'#fffada');g.restore()
 }
 for(let [j,v,s] of [[-.48,.675,7],[-.29,.725,5],[-.57,.593,4]]){
  const x=w*.5+j*Math.min(w*.5,343*u),y=horizon*v;
  line(g,'M'+(x-1.4*s*u)+' '+y+'q'+(s*u)+' 0 '+1.4*s*u+' '+s*.7*u+'q'+(.6*s*u)+' '+(-s*u)+' '+(1.5*s*u)+' '+(-.9*s*u),'#167bb4',2*u)
 }
 box(g,0,horizon+3*u,w,h-horizon,grad(g,0,horizon,0,h,'#04d8dc','#009ed9','#026cbd','#064697','#102f79','#102561'));
 // Caustics
 for(let i=0;i<w/u*.47;i++){
  const y=r(0,.23)*H,x=r(-23,w/u)*u,ww=r(3,54)*u;
  g.globalAlpha=r(.17,.96)*(1-y/(.26*H));
  oval(g,x,horizon+y+5*u,ww,Math.max(.65,r(.5,2.5)*u),i%4?'#b0fff3':'#0476cd')
 }
 g.globalAlpha=1;
 const fx=middle-30*u,fy=.438*H+top;
 glow(g,fx,fy,251*u,'#97fff576');
 g.save();g.translate(fx,fy);
 for(let i=0;i<25;i++){
  g.rotate(TAU/25);
  path(g,'M0 0L-10 265L32 265Z',grad(g,0,0,0,264,'#eefff841','#caffff16','#ffffff00'))
 }
 g.restore();
 // Plants and fish silhouettes lie along the edges, clear of the results.
 for(let k of [-1,1]){
  const x=middle+k*w*.5;g.save();g.translate(x,h);g.scale(-k*u,u);
  for(let i=0;i<10;i++){
   const xx=r(0,w/u*.26),yy=-r(.16,.44)*H/u;
   g.save();g.translate(xx,yy);g.scale(k,1);oval(g,0,0,11,5.5,'#02296036');path(g,'M-8 0l-9 -6v12Z','#02296036');g.restore()
  }
  for(let j=0;j<8;j++){
   g.save();g.translate(r(0,82),r(-15,38));g.rotate(r(-.54,.66));g.scale(.87,r(.54,1.25));
   path(g,'M0 0Q-31 -73 3 -154Q-9 -111 8 -77Q28 -35 0 0Z',j%2?'#0951a7':'#1468b8');
   g.restore()
  }
  frond(g,21,12,1.2,.1,'#117cbc',r);
  frond(g,9,30,1.24,.17,'#083974',r);
  frond(g,24,25,.91,.32,k===1?'#fa6983':'#f98074',r);
  frond(g,83,14,.55,.65,'#0d99bf',r);
  for(let j=0;j<9;j++)oval(g,r(-10,108),r(-9,15),r(9,23),r(11,28),'#11245a');
  g.restore()
 }
}
function skipper(g,t,cast){
 g.save();
 // Fishing rod and line, curving towards the catch.
 const bend=cast*13;
 const pole='M-37 -26Q-106 '+(-162+bend)+' -215 -70';
 line(g,pole,ink,6);line(g,pole,'#fa9b37',2.9);
 line(g,'M-215 -70Q-221 -40 -210 10','#f5ffffe6',1.7);
 oval(g,-210,11,6.5,10,'#ff4b3a',ink,2.3,-.14);
 line(g,'M-215 10l10 -2','#fff9da',4);
 // Tail and neckerchief
 line(g,'M27 -36Q63 -28 58 -59',ink,17);
 line(g,'M27 -36Q63 -28 58 -59','#ff9836',11);
 oval(g,58,-58,6,7,'#fffde7');
 path(g,'M19 -45Q52 -68 62 -52L53 -49L60 -43Q40 -47 27 -37Z','#fe4632',ink,3);
 path(g,'M-31 -14Q-35 -57 -14 -61L19 -57Q39 -42 26 -11Z','#ffefce',ink,4);
 path(g,'M-32 -52L-22 -32Q0 -31 31 -50V-59Z','#ff4227',ink,3.5);
 line(g,'M-47 -39L-25 -9',ink,10);line(g,'M-47 -39L-25 -9','#af6038',5);
 oval(g,-46,-26,8,8,'#70dff0',ink,3);
 oval(g,-31,-33,10,8,'#fff8df',ink,3,-.6);
 // The captain
 g.save();g.translate(-3,-72-2*Math.sin(t*3.3)-cast*4);g.rotate(-.11);
 const head='M-37 -5L-38 -33Q-38 -41 -20 -23Q0 -30 21 -20Q34 -35 38 -31L38 -5C55 19 23 31 -7 29Q-53 26 -37 -5Z';
 path(g,head,'#fff9df',ink,4.3);
 g.save();g.clip(new Path2D(head));
 path(g,'M-39 -30L17 -34L2 -4Q-10 5 -26 -6L-46 1Z M35 3L22 8L34 12L29 17L51 18L47 -1Z','#ff932d');
 path(g,'M-46 0Q-41 26 -6 24Q27 27 43 8L34 37H-46Z','#fcb888');g.restore();
 line(g,head,ink,4);
 for(let k of [-1,1]){
  oval(g,-5+k*22,12,6.5,3.4,'#ff9685');
  if(t%4.9>4.74||cast>.6)line(g,'M'+(-10+k*15)+' 4q5 -8 10 0',ink,3);
  else{oval(g,-6+k*15,3,4.25,6.1,ink);oval(g,-7+k*15,1,1.55,1.9,'#fff')}
 }
 path(g,'M-14 10Q-6 14 1 10Q-5 30 -14 10Z','#fc6653',ink,2.4);oval(g,-6,8,2.5,2,ink);
 line(g,'M-42 4l10 3M-43 13l10 -1M27 9l16 -3M27 14l15 2',ink,2);
 // Woven sunhat
 g.save();g.rotate(.22);g.translate(7,-18);
 path(g,'M-29 -2Q-28 -36 1 -35Q28 -34 30 -2Z','#ffd660',ink,3.6);
 line(g,'M-15 -24l3 -2M-9 -16l4 -2M9 -25l5 3M16 -18l4 3','#e2902c',2);
 path(g,'M-28 -14Q-6 -8 29 -15L30 -2L-30 -1Z','#e93d30',ink,2.3);
 oval(g,0,-2,47,8.4,'#ffcd50',ink,3.5);
 line(g,'M-33 -3Q0 -10 34 -4','#fff6a0',2.4);g.restore();g.restore();
 // Dinghy
 path(g,'M-95 -28Q-24 -19 82 -29Q74 9 48 12L-57 12Q-80 8 -95 -28Z','#d63e23',ink,4.3);
 path(g,'M-85 -17Q-2 -11 75 -20L69 -8Q14 -1 -78 -7Z','#ff7931');
 path(g,'M-98 -34Q-41 -25 81 -34Q89 -34 86 -24Q-5 -13 -96 -23Z','#fff3ce',ink,3.8);
 for(let x of [-59,-37,56])oval(g,x,-10,3.2,3.2,ink);
 oval(g,21,-17,18,18,'#f83a27',ink,3);
 for(let j of [-1,1]){line(g,'M'+(21+j*14)+' -17h1','#fffee9',7);line(g,'M21 '+(-17+j*14)+'v1','#fff7db',7)}
 oval(g,21,-17,8,8,'#383d61',ink,2.6);
 for(let x of [-1,1])oval(g,x*20,-29,9.8,7.8,'#fff0d0',ink,3.3);
 path(g,'M-99 9Q-92 -1 -73 5Q-69 -3 -52 7Q-25 13 2 6Q24 -2 36 6Q48 -3 54 4Q75 -6 86 6Q74 16 4 14T-99 9Z','#ddffff');
 g.restore()
}
function splash(g,t,big){
 g.save();g.scale(1+big*.11,1+big*.15);
 oval(g,0,34,138,20,'#086ebfb0','#83fdf8',3);
 oval(g,0,31,105,12,null,'#e0ffff',3);
 for(let d of [-1,1]){
  g.save();g.scale(d,1);
  path(g,'M5 33Q98 39 107 12Q129 -8 150 -11Q128 2 132 11Q148 6 163 14Q129 17 115 31Q61 45 5 33Z','#f3fffc');
  path(g,'M19 31Q102 30 133 -3Q109 23 144 15L114 27Q86 38 19 31Z','#52eeff');
  for(let i=0;i<8;i++){
   const k=(t*.63+i*.47+d*.12+1)%1,xx=99+64*k+8*Math.sin(i*12.9),yy=12-Math.sin(k*3.14)*(i*8+9);
   oval(g,xx,yy,1.2+4*(1-k),2+6*(1-k),'#f0ffff',null,0,.69)
  }
  g.restore()
 }
 g.restore()
}
export class Island{
 constructor(c){this.c=c;this.g=c.getContext('2d',{alpha:false});this.static=document.createElement('canvas');this.reduce=matchMedia('(prefers-reduced-motion:reduce)').matches}
 size(w,h,top,bottom){
  const H=h-top-bottom,u=Math.min(w/400,H/690),b=top+H*.378,d=this.d=Math.min(devicePixelRatio||1,2);
  Object.assign(this,{w,h,H,u,b,top});
  this.static.width=this.c.width=Math.ceil(w*d);this.static.height=this.c.height=Math.ceil(h*d);
  const g=this.static.getContext('2d');round(g);g.scale(d,d);lagoon(g,w,h,u,b,top,H);
 }
 draw(f,clock,age){
  const {g,w,h,H,b,u,top,d}=this,t=this.reduce?1.2:clock;g.setTransform(1,0,0,1,0,0);
  g.drawImage(this.static,0,0);g.setTransform(d,0,0,d,0,0);round(g);
  const bump=this.reduce?0:Math.max(0,1-age/.35)**2;
  for(let i=0;i<24;i++){
   const y=(i*.571+t*.082)%1,xx=(i%2?1:-1)*(w*(.31+.17*Math.sin(i*7.72))+4*Math.sin(i+t));
   if(Math.abs(xx)<136*u)continue;
   const x=w/2+xx,cy=top+H*(.98-.61*y),r=u*(3+(i%5)*1.3);
   oval(g,x,cy,r,r,'#acffff1c','#a8ffff77',1.5*u);
   oval(g,x-r*.28,cy-r*.41,r*.23,r*.19,'#c6ffffb5')
  }
  g.save();g.translate(w/2+u*94,b+u*Math.sin(t*2.4)*2);g.scale(u,u);g.rotate(.024*Math.sin(t*2.35));
  skipper(g,t,bump);g.restore();
  g.save();g.translate(w/2,top+H*.489);g.scale(u,u);
  splash(g,t,bump);
  g.translate(-3,-8+Math.sin(t*2.96)*4-6*bump);
  if(f.rank>=4)glow(g,0,0,152,'#fff3a3dc');
  for(let i=0;i<9;i++){
   const xx=(i%2?-1:1)*(110+40*(.5+.5*Math.sin(i*12.06))),yy=Math.cos(i*5.6)*67;
   const r=(.5+Math.sin(t*4+i*2.4)*.34)*(i%3===0?17:10);
   spark(g,xx,yy,r,i%2?'#ffffa5':'#ffffff')
  }
  g.save();
  const sz=(['squid','sun','lamp','octo','gold','rainbow'].includes(f.id)?1.02:1.14)*(1+bump*.086);
  g.scale(sz,sz);g.rotate(.028*Math.sin(t*4)-.12*bump);illustration(g,f,t);g.restore();
  if(bump>0){
   g.globalAlpha=Math.min(1,4*bump);
   for(let j=0;j<18;j++){
    let a=j*TAU/18,l=128+60*(1-bump);
    if(j%3===0)star(g,Math.cos(a)*l,Math.sin(a)*l*.67,8+4*bump,'#ffee6c',ink,1.5,a+3*bump);
    else oval(g,Math.cos(a)*l,Math.sin(a)*l*.64,6,3,'#ffffff',null,0,a)
   }
  }
  g.restore()
 }
}
