import {surface,rect,line,disc,glint,blit} from './art.js'
export const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
export function seed(n){
 return (min=0,max=1)=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return min+n/4294967296*(max-min)}
}
function mix(a,b,f){
 let c='#';for(let j of [1,3,5])c+=Math.round(parseInt(a.slice(j,j+2),16)*(1-f)+parseInt(b.slice(j,j+2),16)*f).toString(16).padStart(2,'0');return c
}
const palettes=[
 {name:'夕暮れ',sky:['#4232a1','#8552cf','#ea75ae','#ff997f','#ffca71','#ffe59a'],glow:'#ffbd51',sun:['#ffffd4','#fff585','#ffcd54'],clouds:['#7743af','#bf54ad','#fe8999','#ffb18e','#ffe184'],far:['#fa9890','#e87792','#c56097','#924b91'],near:['#64357f','#422868','#30205a','#231847'],lit:['#ffb26c','#ffdd8d','#fb718d','#b262c8','#a190ee'], tower:['#b64968','#f96960','#fff1a2']},
 {name:'星空',sky:['#130f4a','#242075','#493190','#634ebe','#b763bf','#f897aa'],glow:'#e9a0ff',sun:['#fffcdf','#fffddb','#fbe5ff'],clouds:['#302074','#44318f','#7353ae','#9960ba','#dd88dd'],far:['#9c6ac6','#7258bb','#544095','#453488'],near:['#35257a','#211957','#17164a','#151032'],lit:['#ffbd6d','#ffed95','#42cbed','#ab6dfc','#f459ad'],tower:['#901f63','#ff3682','#ffce9e']},
 {name:'夜明け',sky:['#192b89','#4455bf','#837edf','#e692cd','#ffb6a4','#ffdc9a'],glow:'#ffb690',sun:['#fffedb','#fff5b1','#ffe998'],clouds:['#50429b','#8260bd','#bd7dc7','#f39dc1','#ffdfba'],far:['#f291b5','#be7ab4','#9764ac','#6354a1'],near:['#4b3a8a','#2d2d73','#20205b','#141537'],lit:['#ffc272','#fff9c3','#ff82aa','#ae7be0','#82bace'],tower:['#a84279','#fd7885','#ffe4b1']},
 {name:'青空',sky:['#2255b1','#4489e7','#71c4fa','#89dafa','#f7eeb4','#ffec99'],glow:'#fffaa6',sun:['#ffffec','#ffffdc','#fffbb1'],clouds:['#698bde','#7eb0ec','#aedcfa','#d1f0ff','#ffffe7'],far:['#b0b7e1','#919cdb','#747cc2','#5b58a2'],near:['#564688','#3c3676','#2b2563','#24204e'],lit:['#ffd76e','#fff3c3','#fd9597','#ad86dc','#8dcdfe'],tower:['#a0435b','#ff675d','#fff7c1']}
]
function halo(g,x,y,r,color,a=.55){
 const m=g.createRadialGradient(x,y,.01,x,y,r);m.addColorStop(0,color);m.addColorStop(1,color+'00');g.globalAlpha=a;rect(g,x-r,y-r,2*r,2*r,m);g.globalAlpha=1
}
function clouds(g,w,h,p,r,phase){
 // Each cloud is a set of overlapping lit banks, interrupted by horizontal streaks.
 function bank(x,y,size,shade,edge){
  const n=Math.round(size*.6);
  let lobes=[];
  for(let i=0;i<n;i++){
   const dx=r(-1,1),rad=r(.04,.29)*(1.09-.73*Math.abs(dx));
   lobes.push([Math.round(x+dx*size),Math.round(y-r(.02,.33)*size*(1-Math.abs(dx))),Math.floor(rad*size)+1])
  }
  for(let layer=0;layer<4;layer++){
   for(let [u,v,rr] of lobes){
    const c=layer===0?edge:layer===1?mix(shade,edge,.58):layer===2?mix(shade,edge,.25):shade;
    const top=Math.min(y,v-rr),bottom=Math.min(y, v+Math.round(rr*.86))-Math.round(layer*rr*.14);
    for(let a=top;a<=bottom;a++){
     const wide=Math.round(Math.sqrt(Math.max(0,rr*rr-(a-v)*(a-v)))*1.5);
     const length=wide*2+(a===bottom?Math.round(r(1,rr*2.4)):0);
     if(length>0)rect(g,u-wide+layer*1,a-layer,length,1,c)
    }
   }
  }
  for(let i=0;i<size*.45;i++){
   const dy=r(-.16,.14)*size;rect(g,r(x-size*1.18,x+size*.72),y+dy,r(3,size*.65),r()>.87?2:1,dy>=0?edge:shade)
  }
 }
 for(let i=0;i<Math.round(w/32);i++){
  let y=r(.26,.54);bank(Math.floor(r(0,w)),Math.floor(y*h),Math.floor(r(.028,.096)*h),p.clouds[y<.31?2:3],p.clouds[4])
 }
 let s=Math.min(w*.29,h*.23);
 bank(Math.round(-s*.16),Math.floor(h*.36),Math.floor(s*1.25),p.clouds[1],p.clouds[3]);
 bank(Math.round(w+s*.22),Math.floor(h*.295),Math.floor(s*1.55),p.clouds[1],p.clouds[2]);
 bank(Math.round(w-s*.2),Math.floor(h*.41),Math.floor(s*1.18),p.clouds[2],p.clouds[4]);
 bank(Math.round(-s*.05),Math.floor(h*.457),Math.floor(s*.83),p.clouds[2],p.clouds[4]);
 for(let i=0;i<w*.21;i++){
  const y=r(.1,.52),x=r(-10,w),length=r(2,h*.085);
  const c=y<.23?p.clouds[2]:y<.32?p.clouds[3]:p.clouds[4];
  g.globalAlpha=r(.22,.83);rect(g,x,y*h,length,1,c);
  if(length>h*.06)rect(g,x-6,y*h+2,length*.4,1,c);g.globalAlpha=1
 }
}
function tokyo(g,x,b,height,p){
 const [shadow,body,light]=p.tower,unit=height/95;
 function pole(u,v,dx,dy,c){rect(g,x+u*unit,b+v*unit,Math.max(1,dx*unit),Math.max(1,dy*unit),c)}
 function girder(u,v,px,py,c){line(g,x+u*unit,b+v*unit,x+px*unit,b+py*unit,c)}
 for(let d of [-1,1]){
  for(let i=0;i<8;i++){
   const y=i*6,wi=2+16*Math.pow(1-i/8,2),wn=2+16*Math.pow(1-(i+1)/8,2);
   girder(d*wi,-y,d*wn,-y-6,shadow);girder(d*(wi-1),-y,d*(wn-1),-y-6,body);
   girder(d*(wi-3),-y,d*(wn-2),-y-6,shadow);
   girder(d*wi,-y,d*(wn-3),-y-6,body);
   girder(d*(wi-3),-y,d*wn,-y-6,i%2?body:shadow);
   pole(-wi,-y,wi*2,1,i%3?shadow:body)
  }
  girder(d*2,-48,d,-74,shadow)
 }
 pole(-1,-94,2,48,body);
 for(let y=50;y<93;y+=6)pole(-1,-y,2,3,light);
 for(let [y,width] of [[-47,13],[-70,7]]){
  pole(-width/2,y-3,width,6,shadow);pole(-width/2-1,y-2,width+2,1,body);
  pole(-width/2,y,width,2,light);pole(-width/2-1,y+2,width+2,1,shadow);
  for(let i=1;i<width;i+=3)pole(i-width/2,y,1,2,body)
 }
 pole(-1,-95,2,3,shadow);pole(-.5,-95,1,1,'#fff');
}
function background(w,h,mode){
 const g=surface(w,h),r=seed(2745+mode*549),p=palettes[mode],night=mode===1;
 const x=Math.round(w*(w/h>.98?.236:.291)),y=Math.round(h*(night?.395:.431)),radius=Math.floor(Math.min(h*.083,w*.131));
 const st=[0,.115,.252,.365,.46,.59];
 let grad=g.createLinearGradient(0,0,0,h);
 st.forEach((a,i)=>grad.addColorStop(a,p.sky[i]));rect(g,0,0,w,h,grad);
 halo(g,x,y,radius*3.75,p.glow,night?.24:.58);
 clouds(g,w,h,p,r,mode);
 halo(g,x,y,radius*1.78,p.sun[1],.52);
 const rad=night?Math.round(radius*.68):radius;
 for(let i=-rad;i<=rad;i++){
  const l=Math.round(Math.sqrt(rad**2-i**2));
  rect(g,x-l,y+i,2*l+1,1,mix(p.sun[0],p.sun[2],(i+rad)/(rad*2)))
 }
 if(night){
  for(let i=0;i<9;i++)disc(g,x+Math.round(r(-.6,.6)*rad),y+Math.round(r(-.6,.6)*rad),Math.floor(r(1,.18*rad)),'#eee5eb')
 }else for(let i=0;i<4;i++){
  rect(g,x-rad*1.2,y+(.20+i*.20)*rad,rad*2.4,i*.64+.56,mix(p.sky[4],p.glow,.3))
 }
 if(!night){
   for(let i of [-.4,.06,.38]){
    const side=i>0?1:-1;rect(g,x+rad*(side>0?.67:-1.61),y+rad*i,rad*.96,1,'#ffe385')
   }
 }
 for(let i=0;i<Math.round(w*(night?.95:.41));i++){
  const a=Math.round(r(0,w)),b=Math.round(r(0,h*(night?.48:.29)));
  g.globalAlpha=r(.23,.92);rect(g,a,b,1,1,'#fff8e0')
 }
 g.globalAlpha=1;
 // The farthest silhouettes catch the sun.
 for(let i=0;i<2;i++){
  let x=-2;while(x<w){
   const width=Math.floor(r(4,15)),v=Math.round(h*r(.478+i*.044,.555+i*.04)),col=p.far[i];
   rect(g,x,v,width,h-v,col);rect(g,x+1,v-2,width*.55,2,col);
   if(r()<.3)rect(g,x+2,v-r(4,12),1,13,col);
   for(let j=0;j<7;j++)rect(g,x+Math.floor(r(1,width-1)),v+Math.floor(r(1,14)),1,r(1,3),p.lit[j%3]);
   x+=width+Math.floor(r(0,3))
  }
 }
 const towerX=Math.round(w*(w/h>1.1?.792:.846)),base=Math.round(h*.574),height=Math.round(h*(w/h>1?.273:.217));
 tokyo(g,towerX,base,height,p);
 return {img:g.canvas,tip:[towerX,base-height]}
}
function antenna(g,x,y,size,col,lit){
 rect(g,x,y-size,1,size,col);rect(g,x-3,y-size+2,8,1,col);
 rect(g,x-4,y-size+5,9,1,col);rect(g,x-2,y-size,1,7,col);
 rect(g,x+2,y-size,1,7,col);if(lit)rect(g,x,y-size,1,1,'#ff8085')
}
function building(g,x,y,w,h,depth,p,r){
 const edge=depth===0?p.far[2]:depth===1?p.far[3]:p.near[depth-2];
 const shade=depth===0?p.far[3]:depth===1?p.near[0]:p.near[depth-1];
 const tone=mix(edge,shade,r(.05,.55)),rim=mix(edge,p.lit[0],.48);
 const side=Math.round(w*r(.17,.36)),right=x+w-side;
 rect(g,x,y,w,h-y,edge);rect(g,right,y,side,h-y,shade);rect(g,x,y,w,1,rim);
 const height=Math.floor(r(1,w*.43)),u=x+Math.round(r(0,w*.34)),wide=Math.ceil(w*r(.24,.62));
 rect(g,u,y-height,wide,height,tone);rect(g,u,y-height,wide,1,rim);
 rect(g,u+wide-2,y-height,2,height,shade);
 if(r()<.27){
  const top=y-height;rect(g,u+1,top-6,1,6,shade);rect(g,u+wide-2,top-6,1,6,shade);
  rect(g,u-1,top-7,wide+2,4,shade);
  for(let i=1;i<wide;i+=3)rect(g,u+i,top-6,2,2,r()<.4?p.lit[2]:tone)
 }
 if(r()<.37)antenna(g,x+Math.round(w*.68),y-height,Math.round(r(7,15)),shade,true);
 if(r()<.28){
  const dh=r(10,26);rect(g,x+1,y-dh,1,dh,shade);rect(g,x+1,y-dh,1,1,'#fff99b');
  rect(g,x+3,y-dh*.5,1,dh*.5,shade)
 }
 const kind=r(),yStep=Math.floor(r(3,6)+depth*.8),ww=kind<.45?1+depth:kind<.8?2:Math.max(4,w-side-4),wh=kind<.45?2:kind<.8?Math.ceil(depth*1.1+1):1;
 const xStep=ww+(kind>.45?2:1+depth%2),light=Math.floor(r(0,5));
 for(let j=y+3;j<h;j+=yStep){
  const dark=r()<.26;
  for(let k=x+2;k<right-ww;k+=xStep){
   const c=r()<.57&&!dark?p.lit[r()<.75?light:Math.floor(r(0,5))]:shade;
   rect(g,k,j,ww,wh,c);if(wh>3)rect(g,k,j+2,ww,1,edge)
  }
  for(let k=right+2;k<x+w-1;k+=3){
   if(r()<.32)rect(g,k,j,1,wh,r()<.43?p.lit[light]:tone)
  }
  if(depth>0&&r()<.17)rect(g,x,j-2,w,1,shade);
 }
 if(depth>0&&w>21&&r()<.48){
  rect(g,x+w-3,y+1,2,h-y,shade);rect(g,x+w-3,y+2,1,h-y,tone)
 }
}
function street(w,h,depth,mode){
 const p=palettes[mode],r=seed(1749+87843*depth),g=surface(w,h);
 const ys=[[.494,.573],[.519,.633],[.557,.698],[.617,.789],[.69,.88]][depth];
 let x=0;
 while(x<w){
  const bias=Math.max(0,.205-Math.min(x/w,1-x/w))*.33-.017;
  const y=Math.floor((r(...ys)-bias)*h),width=Math.floor(r(9,20)*(1+.45*depth));
  building(g,x,y,width,h,depth,p,r);
  x+=width+Math.floor(r(0,4))
 }
 if(depth<3){
  const fade=g.createLinearGradient(0,h*(ys[0]-.06),0,h*ys[1]);
  fade.addColorStop(0,p.far[0]+'00');fade.addColorStop(1,p.far[1]+'4d');
  g.globalCompositeOperation='source-atop';rect(g,0,0,w,h,fade);
 }
 return g.canvas
}
function wire(g,x,y,u,v,drop,col){
 for(let i=0;i<=Math.abs(x-u);i++){
  const k=i/Math.abs(x-u);rect(g,x+(u-x)*k,y+(v-y)*k+4*drop*k*(1-k),1,1,col)
 }
}
function telegraph(g,x,y,w,h,p,flip){
 const d=flip?-1:1,c=p.near[3],a=p.near[1],b=p.near[2];
 const t=x+d*w*.216,ty=y+h*.145;
 for(let i of [0,3,10,22]){
  wire(g,x,y+i,x-d*w*.24,y-19+i,11,c);
  wire(g,x,y+i,t,ty+i+(i===11?2:0),h*(i===3?.027:.057),a)
 }
 rect(g,t-1,ty-3,3,h-ty+3,b);rect(g,t-7,ty,15,1,b);
 rect(g,x-2,y-7,5,h-y+7,c);rect(g,x-2,y-5,1,h-y+5,a);
 for(let i of [0,10,22]){
  rect(g,x-11,y+i,24,2,c);rect(g,x-9,y+i-3,2,4,c);rect(g,x+9,y+i-3,2,4,c);
  rect(g,x-6,y+i-3,1,3,c);rect(g,x+6,y+i-3,1,3,c);
  line(g,x+9,y+i,x,y+i+8,c);line(g,x-9,y+i,x,y+i+8,c)
 }
 rect(g,x-7,y+15,6,12,c);rect(g,x-8,y+15,8,2,b);rect(g,x+2,y+23,5,10,c);
 rect(g,x-6,y+17,1,8,b);rect(g,x+3,y+25,1,6,b);
 line(g,x,y+36,x-d*20,y+h*.25,c)
}
function poles(w,h,mode){
 const g=surface(w,h),p=palettes[mode],wide=w>h*1.13;
 if(wide)telegraph(g,Math.round(w*.079),Math.round(h*.346),w*.64,h,p,false);
 telegraph(g,Math.round(w*(wide?.946:.982)),Math.round(h*(wide?.375:.467)),w*(wide?.69:.84),h,p,true);
 if(!wide){
  for(let k of [0,3,11])wire(g,-5,h*.447+k,w*.21,h*.57+k,9,p.near[2]);
 }
 return g.canvas
}
function makeWorld(w,h,i){
 const bg=background(w,h,i);
 return {bg,layers:[0,1,2,3,4].map(d=>street(w,h,d,i)),poles:poles(w,h,i)}
}
function loop(g,img,x,w){
 const pos=-(Math.round(x)%w);blit(g,img,pos,0);if(pos)blit(g,img,pos+w,0)
}
export class City{
 constructor(){
  this.layers=new Map();this.t=0;this.w=0;this.h=0;
 }
 resize(w,h){
  if(this.w===w&&this.h===h)return;
  this.w=w;this.h=h;this.layers.clear();
  const r=seed(4798);this.stars=Array.from({length:Math.round(w/11)},()=>[r(.02,.98)*w,r(.015,.34)*h,r(0,7),r(1,3)])
 }
 frame(g,t,x,mode){
  const {w,h}=this;
  if(!this.layers.has(mode))this.layers.set(mode,makeWorld(w,h,mode));
  const world=this.layers.get(mode);blit(g,world.bg.img,0,0);
  for(let [sx,sy,phase,r] of this.stars){
   const a=Math.sin(phase+t*1.91);if(a>.05){
    g.globalAlpha=a*.86;glint(g,sx,sy,Math.max(1,Math.round(a*r)),phase<3?'#fff8be':'#ffd3f2')
   }
  }
  g.globalAlpha=1;
  if(Math.sin(t*3)>0)glint(g,...world.bg.tip,2,'#fc5347');
  for(let i=0;i<5;i++){
   const fx=(w*.393+t*4+i*7)%(w+16)-8,fy=h*.398+Math.sin(t*.64+i*.55)*3+Math.abs(2-i)*2;
   let delta=Math.sin(t*4+i*1.2)>0?-1:1;
   rect(g,fx,fy,1,1,'#744779');rect(g,fx-2,fy+delta,2,1,'#744779');rect(g,fx+1,fy+delta,2,1,'#744779')
  }
  const speed=[.027,.055,.108,.177,.253];for(let i=0;i<5;i++)loop(g,world.layers[i],x*speed[i],w);
  loop(g,world.poles,x*.332,w)
 }
}
