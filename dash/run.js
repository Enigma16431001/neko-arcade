// All distances are in game pixels. Inputs and collisions run on a fixed clock
// so a promising run survives changes of frame rate, orientation and viewport.
export const DT=1/120, CHARGE=15, FRENZY=6, LIMIT=2.25, PERIOD=26;
const gravity=655,impulse=249;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export class Run {
 constructor(random=Math.random,tutorial=false,notify=()=>{}){
  this.rand=random;this.notify=notify;this.tutorial=tutorial;this.waiting=false;
  this.x=0;this.y=0;this.vy=0;this.speed=115;this.time=0;
  this.coins=0;this.points=0;this.combo=0;this.maxCombo=0;this.comboTimer=0;
  this.charge=0;this.fever=0;this.magnets=0;
  this.ground=[{x:-450,end:132,y:0,id:0}];this.on=this.ground[0];
  this.grace=0;this.buffer=0;this.jumps=0;this.sinceJump=0;
  this.items=[];this.cones=[];this.death=0;this.over=false;this.cause='';
  this.fill()
 }
 get score(){return Math.floor(this.x/6)+this.points}
 get mode(){return Math.floor(this.time/PERIOD)%4}
 range(lo,hi){return lo+this.rand()*(hi-lo)}
 coin(x,y){this.items.push({x,y,id:this.items.length})}
 fill(){
  while(this.ground.at(-1).end<this.x+1150){
   const a=this.ground.at(-1),id=a.id+1;
   const speed=115+76*(1-Math.exp(-a.end/6800));
   const level=Math.min(1,id/24),ext=id>=5&&id%3!==0&&this.rand()<.14+.16*level&&!a.long;
   const gap=Math.round(speed*(id<3?.43:ext?this.range(.70,.83):this.range(.36,.48+level*.1)));
   const change=id===1?0:Math.round(this.range(-14,14));
   const y=clamp(a.y+change,-23,22),left=a.end+gap;
   const hazard=!ext&&id>=4&&this.rand()<.15+.13*level&&!a.hazard;
   const span=hazard?2.12:id<=3?this.range(1,1.16):this.range(.86-.23*level,1.11-.22*level);
   const b={x:left,end:left+Math.round(speed*span),y,id,hazard,long:ext};
   this.ground.push(b);
   if(hazard){
    const cx=Math.round(left+(b.end-left)*.50);
    this.cones.push({x:cx,y});
    for(let i=-1;i<=1;i++)this.coin(cx+i*18,y-56+i*i*9)
   }else if(id<3||this.rand()<.67)this.coin(Math.round((left+b.end)/2),y-16);
   const count=ext?8:5;
   // The coin trail describes a viable line across each gap.
   for(let i=0;i<count;i++){
    const f=i/(count-1),x=a.end-14+(gap+28)*f;
    const arch=ext?Math.sin(Math.PI*f)**.87*78:Math.sin(Math.PI*f)*39;
    this.coin(x,a.y+(y-a.y)*f-18-arch)
   }
  }
 }
 jump(){
  if(this.death||this.over)return false;
  if(this.tutorial){
   this.waiting=false;this.tutorial=false;this.notify('teach');
  }
  if(this.on||this.grace>0){
   this.jumps=1;this.vy=-impulse;this.grace=0;this.on=null
  }else if(this.jumps<2&&this.vy<370){
   this.vy=-(impulse+ Math.max(0,.17-this.sinceJump)*182);this.jumps=2;
  }else{
   this.buffer=.09;return false;
  }
  this.sinceJump=0;this.buffer=0;this.notify(this.jumps===1?'jump':'double');
  return true
 }
 pickup(c){
  const active=this.fever>0,amount=active?30:10;
  this.points+=amount;this.coins++;this.combo++;this.comboTimer=LIMIT;
  this.maxCombo=Math.max(this.combo,this.maxCombo);
  this.notify('coin',{x:c.x,y:c.y,amount});
  if(!active&&++this.charge>=CHARGE){
   this.charge=0;this.fever=FRENZY;this.magnets++;this.notify('fever')
  }
 }
 die(cause){
  this.cause=cause;this.death=.001;this.notify('fall');
  if(cause==='cone')this.vy=-174;
  this.on=null
 }
 step(dt=DT){
  if(this.over||this.waiting)return;
  if(this.death){
   this.death+=dt;this.vy+=dt*gravity;this.y+=this.vy*dt;
   if(this.death>(this.cause==='cone'?.76:.36)){this.over=true;this.notify('over')}
   return
  }
  this.time+=dt;this.speed=115+76*(1-Math.exp(-this.x/6800));
  this.x+=dt*this.speed;this.sinceJump+=dt;
  if(this.tutorial&&this.x>=115){this.waiting=true;return}
  this.fever=Math.max(0,this.fever-dt);this.comboTimer=Math.max(0,this.comboTimer-dt);
  if(!this.comboTimer){this.combo=0;this.charge=0}
  this.grace-=dt;this.buffer-=dt;
  if(this.on&&this.x-5>this.on.end){
   this.grace=.082;this.on=null;this.jumps=1
  }
  if(!this.on){
   const old=this.y;this.vy+=gravity*dt;this.y+=this.vy*dt;
   if(this.vy>=0){
    for(const a of this.ground)if(this.x+6>a.x&&this.x-5<a.end&&old<=a.y+.001&&this.y>=a.y){
     this.on=a;this.y=a.y;this.vy=0;this.jumps=0;this.grace=0;this.notify('land');
     if(this.buffer>0)this.jump();
     break
    }
   }
  }
  for(let i=this.items.length-1;i>=0;i--){
   const c=this.items[i],dx=this.x+3-c.x,dy=this.y-13-c.y;
   if(dx>70){this.items.splice(i,1);continue}
   if(dx<-105)continue;
   if(this.fever>0&&Math.abs(dx)<96&&Math.abs(dy)<126){
    c.x+=dx*dt*9;c.y+=dy*dt*10;
   }
   if(dx*dx/324+dy*dy/529<=1){
    this.items.splice(i,1);this.pickup(c)
   }
  }
  for(let cone of this.cones){
   if(Math.abs(cone.x-this.x-2)<11&&this.y>cone.y-15&&this.y-19<cone.y){this.die('cone');return}
  }
  if(this.y>75){this.die('gap');return}
  if(this.ground[0].end<this.x-480)this.ground.shift();
  if(this.cones[0]?.x<this.x-470)this.cones.shift();
  this.fill()
 }
}
