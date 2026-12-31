import {Ring,geometry} from './ring.js'
import {meter,resultScore,titleImage,trophy} from './arcade.js'
import {judge,needle,timingLabel} from './timing.js'
import {round} from './paint.js'
import {saveKey,readRecord,updateRecord} from './progress.js'

const el=id=>document.getElementById(id);
const ring=new Ring(el('stage')),overlay=el('graphics'),g=overlay.getContext('2d');
const root=document.querySelector('main'),punch=el('punch'),sound=el('sound');
const reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
let geo,dpr,title,hit=null,n=0,ctx,noise,anim,storage;
let started=performance.now(),hiddenAt=0,stamp=-10000,prev=-10000,pressed=false;
try{storage=window.localStorage}catch{}
let progress=readRecord(storage);
function reflect(){
 const {best,enabled}=progress;
 el('best').textContent=best;
 sound.setAttribute('aria-pressed',String(enabled));
 sound.setAttribute('aria-label',enabled?'効果音をオフにする':'効果音をオンにする')
}
function sync(){
 const latest=readRecord(storage,progress);
 if(latest.best>progress.best)el('bestLabel').textContent='BEST';
 progress=latest;reflect()
}
window.addEventListener('storage',e=>{if(e.key===saveKey)sync()});
reflect();
const cup=el('cup').getContext('2d');round(cup);trophy(cup,48,48,2.13);

function fxReady(){
 if(!progress.enabled)return;
 try{
  if(!ctx){
   const AC=window.AudioContext||window.webkitAudioContext;
   if(!AC)return;
   ctx=new AC({latencyHint:'interactive'});
   noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.24),ctx.sampleRate);
   const a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
  }
  if(['suspended','interrupted'].includes(ctx.state))ctx.resume().catch(()=>{})
 }catch{}
}
function thump(score){
 if(!progress.enabled||!ctx||!noise)return;
 const t=ctx.currentTime,p=score/1000;
 function connect(source,time,len,level){
  const v=ctx.createGain();v.gain.setValueAtTime(.0001,time);
  v.gain.exponentialRampToValueAtTime(level,time+.005);
  v.gain.exponentialRampToValueAtTime(.0001,time+len);
  source.connect(v);v.connect(ctx.destination);source.start(time);source.stop(time+len);
  source.onended=()=>{source.disconnect();v.disconnect()}
 }
 function hitSound(time,f0,f1,len,level){
  const o=ctx.createOscillator();o.frequency.setValueAtTime(f0,time);o.frequency.exponentialRampToValueAtTime(f1,time+len);
  connect(o,time,len,level)
 }
 const air=ctx.createBufferSource();air.buffer=noise;air.playbackRate.value=.65;connect(air,t,.09,.043);
 const knock=ctx.createBufferSource();knock.buffer=noise;knock.playbackRate.value=.78;connect(knock,t+.071,.14,.12+p*.11);
 hitSound(t+.071,201+p*76,42,.185+p*.05,.35);
 if(score>=900){hitSound(t+.096,1120,1121,.35,.073);hitSound(t+.098,1794,1780,.32,.029)}
}
function size(){
 const style=getComputedStyle(root),w=root.clientWidth,h=root.clientHeight;
 if(w<1||h<1)return;
 dpr=Math.min(window.devicePixelRatio||1,2);
 geo=geometry(w,h,parseFloat(style.paddingTop)||0,parseFloat(style.paddingBottom)||0);
 const {top,usable:H}=geo;
 root.style.setProperty('--buttonY',(top+H*.88)+'px');
 root.style.setProperty('--messageY',(top+H*.666)+'px');
 ring.resize(geo,dpr);
 overlay.width=Math.round(w*dpr);overlay.height=Math.round(h*dpr);
 g.setTransform(dpr,0,0,dpr,0,0);round(g);
 const titleWidth=Math.min(w*.939,H*.72,764);
 title=titleImage(titleWidth,titleWidth*112/460,dpr);
 draw(performance.now(),true)
}
function draw(now,force=false){
 if(!geo)return;
 const {w,h,top,usable:H}=geo;
 const elapsed=now-started,age=(now-stamp)/1000;
 if(force||age<.81||(!reduced&&now-prev>=1000/36)){
  ring.paint(elapsed*.001,hit,age);prev=now
 }
 g.clearRect(0,0,w,h);
 if(!hit){
  const tw=title.width/dpr,th=title.height/dpr;
  g.drawImage(title,(w-tw)/2,top+H*(w/H>.82?.136:.171)-th/2,tw,th)
 }else{
  resultScore(g,w,top+H*(w/H>.82?.146:.169),hit,Math.min(w/360,H/695,1.65),reduced?1:age)
 }
 const mw=Math.min(w*.906,H*.69,695),mh=Math.min(H*.054,w*.105,54);
 meter(g,w/2,top+H*.755,mw,mh,needle(elapsed).x,hit);
 if(pressed&&age>.111){punch.classList.remove('pressed');pressed=false}
}
function tick(now){
 if(document.hidden)return;
 draw(now);anim=requestAnimationFrame(tick)
}
function strike(timestamp){
 const now=performance.now();
 // Timestamp the gesture before drawing or resuming the sound engine.
 const tap=timestamp>0&&timestamp<=now+2&&now-timestamp<180?timestamp:now;
 if(tap-stamp<45)return;
 stamp=tap;hit={...judge(tap-started),n:++n};
 const {next,record}=updateRecord(storage,progress,{score:hit.score});
 const changed=progress.best!==next.best||progress.enabled!==next.enabled;
 progress=next;
 if(changed)reflect();
 if(record){
  el('bestLabel').textContent='NEW BEST';
  el('best').parentElement.classList.remove('record');
  requestAnimationFrame(()=>el('best').parentElement.classList.add('record'))
 }else el('bestLabel').textContent='BEST';
 if(n===1){
  punch.classList.add('replay');
  punch.setAttribute('aria-label','もう一発！ 真ん中の星に針が重なったら画面をタップ')
 }
 pressed=true;punch.classList.add('pressed');
 el('callout').textContent=timingLabel(hit);
 el('announce').textContent=hit.score+'点、'+timingLabel(hit)+(record?' ベスト更新！':'');
 draw(now,true);fxReady();thump(hit.score)
}
punch.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 e.preventDefault();strike(e.timeStamp)
});
punch.addEventListener('click',e=>{if(e.detail===0)strike(e.timeStamp)});
sound.addEventListener('click',()=>{
 const {next}=updateRecord(storage,progress,{enabled:!progress.enabled});
 if(next.best>progress.best)el('bestLabel').textContent='BEST';
 progress=next;reflect();
 if(progress.enabled){fxReady();thump(100)}
});
window.addEventListener('keydown',e=>{
 if(e.code!=='Space'&&e.code!=='Enter')return;
 if(e.target===sound&&sound.matches(':focus-visible'))return;
 e.preventDefault();if(!e.repeat)strike(e.timeStamp)
});
window.addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('resize',size);
function resume(){
 const now=performance.now();cancelAnimationFrame(anim);
 if(document.hidden){hiddenAt||=now;return}
 if(hiddenAt){
  const pause=now-hiddenAt;
  started+=pause;
  if(hit)stamp+=pause;
  hiddenAt=0
 }
 sync();
 draw(now,true);anim=requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',resume);
window.addEventListener('pagehide',()=>{
 hiddenAt||=performance.now();cancelAnimationFrame(anim)
});
window.addEventListener('pageshow',event=>{
 if(event.persisted){size();resume()}
});
size();anim=requestAnimationFrame(tick);
