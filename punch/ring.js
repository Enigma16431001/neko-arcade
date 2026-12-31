import {ink,oval,path,box,grad,glow,rect,star,line,round,rng,spark,paw} from './paint.js'
import {fighter,bag} from './fighter.js'
import {clamp} from './timing.js'

function ring(g,W,H){
 const r=rng(8721),left=-W/2;
 // The cheering section is behind the canvas, ropes and posts.
 box(g,left,-H,W,H+12,grad(g,0,-H,0,0,'#080d2e','#141857','#302181','#6441ab','#191746'));
 glow(g,-W*.35,-H*.77,H*.5,'#2f42c956');
 glow(g,W*.4,-H*.55,H*.5,'#9a32ee55');
 const curve=(y,bend)=>'M'+left+' '+(y-bend)+'Q0 '+(y+bend)+' '+(-left)+' '+(y-bend);
 for(let y of [-263,-227]){
  line(g,curve(y,48),'#151137',18);
  line(g,curve(y-7,48),'#923aba',2.6);
  line(g,curve(y+6,48),'#4944a4',2);
  for(let x=left;x<=-left;x+=14){
   let b=y-48*(x*2/W)**2;
   if(r()>.24)rect(g,x,b-3,10,5,1.5,r()>.7?'#ff6597':'#6988e9')
  }
 }
 for(let i=0;i<4;i++){
  const off=r(0,26),s=.65+i*.12;
  for(let x=left-off;x<=-left+10;x+=13*s+r(0,3)){
   let y=-226+i*24+r(-8,5)-36*(2*x/W)**2;
   let col=['#413078','#2e2161','#171644','#151235'][i];
   oval(g,x,y,6.3*s,7.8*s,col);oval(g,x,y+22*s,11*s,18*s,col);
   if(r()<.31){
    const d=r()<.5?-1:1;
    line(g,'M'+(x+5*d)+' '+(y+11)+'l'+(d*7)+' -12l'+(-2*d)+' -7',col,4*s);
    line(g,'M'+(x+10*d)+' '+(y-6)+'l'+(d*r(-6,4))+' -10',r()<.55?'#ff698e':'#56f6ff',2.4*s)
   }
  }
 }
 // Lamps on the curved stadium truss
 for(let d of [-1,1]){
  const lx=d*Math.min(W*.458,320),ly=-H*.663;
  g.save();
  g.translate(lx,ly);g.rotate(-d*.32);
  for(let i=-2;i<=2;i++){
   const length=620,dx=-lx*.55+18*i;
   path(g,'M'+(i*17-5)+' 10L'+(dx-94)+' '+length+'L'+(dx+109)+' '+length+'L'+(i*17+5)+' 10Z',grad(g,0,0,0,H*.62,'#8df6ff3b','#5fbaff12','#5058ff00'))
  }
  rect(g,-61,-20,122,40,8,'#171638','#0a0b26',4);
  rect(g,-58,-17,116,34,6,'#343770','#7191d5',1.5);
  for(let a=-3;a<=3;a++)for(let b of [-1,1]){
   let x=a*16,y=b*7.5;
   glow(g,x,y,19,'#35c6ff96');oval(g,x,y,5.9,5.9,'#8af5fc');
   oval(g,x,y,4.3,4.3,'#f8fff4')
  }
  glow(g,0,0,134,'#48cfff72');g.restore()
 }
 const bg=grad(g,0,-70,0,175,'#2c80d6','#3d98ea','#27379d','#170e53','#130c3a');
 box(g,left,-76,W,H+90,bg);
 for(let i=-9;i<=9;i++){
  path(g,'M'+(i*66)+' -76L'+(i*210+60)+' 232L'+(i*210-45)+' 232Z',i%2?'#cdfdff13':'#080b490f')
 }
 oval(g,0,-2,245,48,'#81f2ff1c','#bdebf673',3.3);
 oval(g,0,-2,217,42,null,'#bdebf664',1.3);
 g.save();g.scale(1,.31);paw(g,0,4,5.2,'#abf0ff34');g.restore();
 for(let i=-6;i<=6;i++)if(i!==0)star(g,49*i,30,8,'#9cf5ff51',null,0,.15);
 // Flags on the upper edge of the stand
 for(let j=-1;j<2;j+=2){
  const x=j*Math.min(-left*.83,300);
  line(g,'M'+x+' -203v130','#0e1232',17);
  const c=j===1?['#ff6571','#e9264c','#711345']:['#80deff','#284ae5','#1e2072'];
  rect(g,x-15,-192,30,124,10,grad(g,x-12,0,x+12,0,...c),ink,4);
  line(g,'M'+(x-9)+' -177v88','#fff5da51',3.8);
 }
 const bar=(y,c,high,shadow)=>{
  line(g,curve(y+4,11),'#13113f8e',13);
  line(g,curve(y,11),ink,12);line(g,curve(y,11),shadow,8);
  line(g,curve(y-1.4,11),c,5);line(g,curve(y-2.7,11),high,1.6)
 };
 bar(-151,'#ff4549','#ff9d76','#b81349');bar(-116,'#fffbdd','#ffffff','#9ba3db');bar(-81,'#2d88ff','#6ffbff','#2343bc');
 for(let j of [-1,1]){
  const x=j*Math.min(-left*.83,300);
  rect(g,x-18,-181,36,110,9,grad(g,x-14,0,x+18,0,...(j<0?['#4072ff','#263db4','#11133f']:['#fc5652','#d51944','#671442'])),ink,4);
  line(g,'M'+(x-13)+' -168V-85','#ffffff42',3);
  for(let i of [-1,0,1])star(g,x,-128+i*24,8,'#fff6dba8',null,0)
 }
}
function explosion(g,t,strength,seed){
 const k=clamp(t/.48),r=rng(seed);
 if(k===1)return;
 g.save();g.translate(65,-134);g.globalAlpha=1-k*k;
 if(k<.52){
  g.save();g.rotate(k*.42);
  const radius=(48+56*strength)*(.85+Math.sin(k*4)*.33);
  star(g,0,0,radius,'#ff8a10',ink,4,0,12,.47);
  star(g,0,0,radius*.82,'#ffdf26',null,0,.23,12,.42);
  star(g,0,0,radius*.57,'#fffbd4',null,0,.22,9,.53);g.restore()
 }
 for(let i=0;i<15+strength*13;i++){
  const a=r(0,Math.PI*2),m=r(45,105)+(40+strength*80)*(1-(1-k)**2);
  const x=Math.cos(a)*m,y=Math.sin(a)*m+k*k*45;
  let color=['#ffeb67','#f75739','#fff','#8deeff'][i%4];
  if(i%4===0)star(g,x,y,r(7,16)*(1-.53*k),color,ink,2,k*5+i);
  else line(g,'M'+x+' '+y+'l'+(Math.cos(a)*17*(1-k))+' '+(Math.sin(a)*17*(1-k)),color,r(2,5))
 }
 g.restore()
}
export function geometry(w,h,top=0,bottom=0){
 const usable=h-top-bottom,landscape=w/h>1.18;
 const scale=Math.min(w/398,usable/(landscape?645:665));
 return {w,h,top,bottom,usable,scale,base:top+usable*.596};
}
export class Ring{
 constructor(c){this.canvas=c;this.g=c.getContext('2d',{alpha:false});this.reduced=matchMedia('(prefers-reduced-motion:reduce)').matches}
 resize(geo,dpr){
  this.geo=geo;
  const {w,h,base,scale,top,usable}=geo;
  const c=this.canvas;c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);
  this.cache=document.createElement('canvas');this.cache.width=c.width;this.cache.height=c.height;
  const g=this.cache.getContext('2d');round(g);
  g.setTransform(dpr,0,0,dpr,0,0);box(g,0,0,w,h,'#090a2a');
  g.save();g.translate(w/2,base);g.scale(scale,scale);ring(g,(w+4)/scale,(base+4)/scale);g.restore();
  const f=grad(g,0,base,0,base+usable*.31,'#0f0b3400','#131344be','#13103c','#0d0a2b');
  box(g,0,base,w,h-base,f);
  for(let j=0;j<2;j++){
   const x=j?w:0;
   for(let y=top+usable*.688;y<h;y+=7)for(let i=0;i<12;i++){
    const r=(1-i/12)*1.8;oval(g,x+(j?-1:1)*(i*7+((y/7|0)%2)*3.5),y,r,r,'#7666bb38')
   }
  }
  this.dpr=dpr
 }
 paint(t,hit,age){
  const {w,h,scale,base,top,usable}=this.geo,g=this.g,dpr=this.dpr;
  const idle=this.reduced?0:t;
  const q=hit?hit.score/1000:0,dt=age-.072,s=clamp(age/.072);
  const strength=hit?s<1?1-(1-s)**3:1-clamp((dt-.052)/.235)**1.35:0;
  const impact=hit&&dt>=0?Math.exp(-dt*18):0;
  const angle=hit&&dt>0?-(.16+q*.38)*Math.sin(dt*10.7)*Math.exp(-dt*4.5):0;
  g.setTransform(1,0,0,1,0,0);g.drawImage(this.cache,0,0);
  g.setTransform(dpr,0,0,dpr,0,0);round(g);
  g.save();g.translate(w/2,base);g.scale(scale,scale);
  if(!this.reduced&&impact>.03)g.translate(impact*Math.cos(247*dt)*6*q,impact*Math.sin(158*dt)*4*q);
  if(!this.reduced){
   for(let j of [-1,1]){
    const x=j*Math.min(w*.453/scale,320),y=-base*.663/scale;
    spark(g,x-j*26,y+8,9+5*Math.sin(t*2+j));spark(g,x-j*45,y+15,4+3*Math.cos(t*3))
   }
  }
  oval(g,-76,-2,78,12,'#15195477');oval(g,-77,0,66,7.6,'#0b123757');
  oval(g,107-252*angle,0,57,11,'#25155f77');
  g.save();g.translate(108,-286);bag(g,idle,this.reduced?angle*.44:angle,impact);g.restore();
  if(dt>=0&&!this.reduced&&hit)explosion(g,dt,q,hit.n*73);
  g.save();g.translate(-74,0);fighter(g,idle,strength,impact,q);g.restore();
  if(impact>.09)spark(g,81,-134,38*impact);
  g.restore()
 }
}
