import {surface,blit,glint,rect,disc,catSprite,coinSprite,ink} from './art.js'
import {City,clamp} from './city.js'
import {roof,cone} from './roof.js'
import {word} from './type.js'
import {PERIOD} from './run.js'

const choice=(v,n)=>Math.floor(v*n);
function showCoin(g,x,y,t,phase,s,active=false){
 const k=(t*.72+phase*.082)%1;
 const frame=k<.62?0:Math.floor((k-.62)/.38*8);
 const img=coinSprite(frame);
 if(k>.12&&k<.27||active){
  glint(g,x+6*s,y-5*s,Math.round(3*s),'#ffde43','#fffefb')
 }
 blit(g,img,x-7.5*s,y-8*s,s)
}
export class Display{
 constructor(canvas){
  this.canvas=canvas;this.g=canvas.getContext('2d',{alpha:false});
  this.city=new City();this.pfx=[];this.trail=[];this.shake=0;this.land=0;this.flash=0;
  this.lowMotion=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  this.fit();
 }
 fit(){
  const a=this.canvas.clientWidth,b=this.canvas.clientHeight;if(!a||!b)return;
  const size=Math.min(a/232,b/354);
  const w=this.w=Math.round(a/size),h=this.h=Math.round(b/size);
  this.canvas.width=w*2;this.canvas.height=h*2;
  this.g.setTransform(2,0,0,2,0,0);this.g.imageSmoothingEnabled=false;
  this.city.resize(w,h);this.s=Math.min(w/250,h/260);
  this.bg=surface(w,h);this.temp=surface(w,h);
 }
 clear(){this.pfx.length=0;this.trail.length=0;this.flash=0;this.shake=0;this.land=0}
 effect(type,run,d){
  const add=(x,y,n,colors,speed)=>{
   for(let i=0;i<n;i++){
    const vx=(Math.random()-.62)*speed,vy=-(.15+Math.random())*speed;
    this.pfx.push({x,y,vx,vy,color:colors[i%colors.length],start:run.time,life:.16+Math.random()*.27})
   }
  }
  if(type==='jump'||type==='land'){
   add(run.x,run.y-1,7,['#fffad5','#fffacc','#ee96a3'],46);this.land=type==='jump'?0:.09
  }else if(type==='double'){
   add(run.x,run.y,11,['#ffde70','#fff0fb','#88ffff'],65);
   this.pfx.push({x:run.x,y:run.y,ring:true,start:run.time,life:.25})
  }else if(type==='coin'){
   add(d.x,d.y,5,['#fff7b4','#ffae1c','#fff'],57);
   this.pfx.push({x:run.x-35,y:Math.min(d.y-14,run.y-29),text:word('+'+d.amount,d.amount===30?'#ffb8d5':'#fff586',0),start:run.time,life:.48})
  }else if(type==='fever'){
   this.flash=.19;add(run.x,run.y-11,25,['#ffe06a','#ff7da9','#fff','#97fcff'],105)
  }else if(type==='fall'){
   this.shake=.21;add(run.x,run.y-6,18,['#ffde37','#ff6d64','#fffbe1'],94)
  }
 }
 paint(t,dt,run,skin){
  const {g,w,h,city,bg,temp}=this;
  let mode=run?run.mode:0;
  const x=run?run.x*this.s:0;
  const phase=run?run.time%PERIOD:0;
  city.frame(bg,t,x,mode);
  g.drawImage(bg.canvas,0,0);
  if(phase>PERIOD-3){
   city.frame(temp,t,x,(mode+1)%4);g.globalAlpha=(phase-PERIOD+3)/3;
   g.drawImage(temp.canvas,0,0);g.globalAlpha=1
  }
  if(run)this.running(g,w,h,t,dt,run,skin);
  else this.home(g,w,h,t,skin);
 }
 home(g,w,h,t,skin){
  const y=Math.round(h*.644),reach=Math.min(w,h*1.8);
  const cx=Math.round(w*.5-reach*.24),a=Math.round(w*.5-reach*.087),b=Math.round(w*.5+reach*.251);
  const r=Math.min(w*.16,h*.126)/26;
  const s=Math.min(w/241,h/301);
  const shift=Math.ceil(h*.021);
  roof(g,0,y,a,h-y,3,1);roof(g,b,y-shift,w-b,h-y+shift,6,2);
  for(let i=0;i<5;i++){
   const px=a+(b-a)*i/4,py=y-h*(.059+.087*Math.sin(i*Math.PI/4))-shift*i/4;
   showCoin(g,px,py+Math.sin(t*2.96+i*.9)*s*1.8,t,i,s)
  }
  const frame=Math.floor(t*6)%6;
  const cat=catSprite(skin,'idle',frame,t%3.8>3.63);
  rect(g,cx-13*r,y-1,23*r,2,'#351839');
  blit(g,cat,cx-24*r,y-26*r,r);
  if(!this.lowMotion){
   for(let i=0;i<9;i++){
    const k=(t*.44+i*.71)%1;
    const dx=w*.5+reach*(i%2===0?.03:-.02)+Math.sin(k*4+i)*reach*.38;
    const dy=y-h*(.05+.18*k);
    if(k>.24&&k<.68)glint(g,dx,dy,Math.round(s*(i%3===0?2.5:1.5)),'#fff2a3')
   }
  }
  const shadow=g.createLinearGradient(0,h*.653,0,h*.94);
  shadow.addColorStop(0,'#160d3600');shadow.addColorStop(.35,'#170f3656');shadow.addColorStop(1,'#100b30ca');
  rect(g,0,h*.65,w,h*.35,shadow)
 }
 running(g,w,h,t,dt,run,skin){
  const s=this.s,cx=Math.max(w*.223,61*s),base=Math.round(h*.674);
  const vertical=s*clamp(h/(315*s),1,1.23);
  const X=x=>cx+(x-run.x)*s,Y=y=>base+y*vertical,py=Y(run.y);
  const spriteScale=s*(1+(vertical/s-1)*.29);
  const ft=run.fever>0,now=run.time+run.death;
  g.save();
  if(this.shake>0&&!this.lowMotion)g.translate(Math.round(Math.random()*4-2),Math.round(Math.random()*4-2));
  this.shake=Math.max(this.shake-dt,0);
  for(let p of run.ground){
   if(X(p.x)>w||X(p.end)<0)continue;
   roof(g,X(p.x),Y(p.y),(p.end-p.x)*s,h-Y(p.y)+1,p.id);
  }
  for(let k=1;k<run.ground.length;k++){
   const a=run.ground[k-1],b=run.ground[k];
   if(!b.long||run.x<a.end-run.speed*.72||run.x>=b.x||run.death||run.jumps===2)continue;
   const mark=word('JUMP ×2','#fff090',1);
   const u=clamp(X((a.end+b.x)/2),cx+4*s,w-31*s);
   const y=Math.max(h*.165,Y((a.y+b.y)/2-120));
   blit(g,mark,u-mark.width*s*.5,y+Math.sin(t*6)*1.8*s,s)
  }
  const dark=g.createLinearGradient(0,base+30*s,0,h);
  dark.addColorStop(0,'#1f123500');dark.addColorStop(1,'#11082caa');
  rect(g,0,base,w,h-base,dark);
  for(let c of run.items)if(X(c.x)>-20&&X(c.x)<w+20)showCoin(g,X(c.x),Y(c.y)+Math.sin(3*t+c.id)*s*.85,t,c.id%5,s,ft);
  for(let c of run.cones){
   if(X(c.x)>w+16||X(c.x)<-16)continue;
   g.save();g.translate(Math.round(X(c.x)),Math.round(Y(c.y)));g.scale(s,s);cone(g,0,0);g.restore()
  }
  if(ft){
   let grad=g.createLinearGradient(0,0,0,h);
   grad.addColorStop(0,'#ff207a77');grad.addColorStop(.22,'#ff824400');grad.addColorStop(.83,'#ff824400');grad.addColorStop(1,'#ff207a88');
   rect(g,0,0,w,h,grad);
   if(!this.lowMotion){
    const colors=['#ff4778','#ff932d','#ffea4a','#76efd6','#a680ff'];
    if(!this.trail.length||this.trail[0].x<run.x-1)this.trail.unshift({x:run.x,y:run.y-11});
    this.trail.length=Math.min(this.trail.length,18);
    this.trail.forEach((c,k)=>{
     g.globalAlpha=1-k/18;
     for(let j=0;j<5;j++)rect(g,X(c.x)-15*s,Y(c.y)+(j-2)*2*s,7*s,3*s,colors[j])
    });
    g.globalAlpha=1
   }
  }else this.trail.length=0;
  if(!run.death){
   const under=run.ground.find(a=>run.x>=a.x&&run.x<=a.end);
   if(under){g.globalAlpha=.54;rect(g,cx-12*s,Y(under.y)-1,23*s,2*s,ink);g.globalAlpha=1}
  }
  const pose=run.waiting?'idle':run.on?'run':run.vy<0?'up':'down';
  const img=catSprite(skin,pose,Math.floor(t*(run.waiting?5:run.on?15:10))%6,!!run.death);
  const squash=1-(this.land/.09)*.12;this.land=Math.max(0,this.land-dt);
  g.save();g.translate(Math.round(cx),Math.round(py));
  if(run.death&&run.cause==='cone'&&!this.lowMotion)g.rotate(run.death*6.8);
  g.drawImage(img,Math.round(-24*spriteScale),Math.round(-26*spriteScale*squash),Math.round(44*spriteScale),Math.round(26*spriteScale*squash));g.restore();
  if(run.waiting)this.pfx.length=0;
  for(let i=this.pfx.length-1;i>=0;i--){
   const p=this.pfx[i],age=now-p.start,f=age/p.life;if(f>=1){this.pfx.splice(i,1);continue}
   g.globalAlpha=clamp((1-f)*2,0,1);
   if(p.text)blit(g,p.text,X(p.x),Y(p.y-17*f),s*.86);
   else if(p.ring){
    for(let a=0;a<18;a++){
     const x=X(p.x+Math.sin(a*.349)*26*f),y=Y(p.y+Math.cos(a*.349)*6*f);
     rect(g,x,y,4*s,2*s,'#fff')
    }
   }else if(!this.lowMotion){
    const m=Math.round((1-f)*2*s)+1;
    rect(g,X(p.x+p.vx*age),Y(p.y+p.vy*age+98*age*age),m,m,p.color)
   }
  }
  g.globalAlpha=1;
  if(this.flash>0){if(!this.lowMotion){g.globalAlpha=this.flash;rect(g,0,0,w,h,'#fff6b7');g.globalAlpha=1}this.flash-=dt}
  g.restore()
 }
}
