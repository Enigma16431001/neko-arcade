import {fish,cast,measure,checkBook,total,found,largest} from './catch.js';
import {Island} from './island.js';
import {illustration} from './fish.js';
import {logo,stars} from './lettering.js';

const $=id=>document.getElementById(id),key='tsuriNeko.history.1';
const main=$('play'),scene=new Island($('island')),again=$('again'),book=$('book'),sound=$('sound');
let state={};
try{state=JSON.parse(localStorage.getItem(key))||{}}catch{}
const records=checkBook(state.book);
let last=state.last||'',audio=null,enabled=state.enabled!==false,current=null,pressTimer;
let startTime=0,lastFrame=0,request;
function store(){try{localStorage.setItem(key,JSON.stringify({book:records,last,enabled}))}catch{}}
function updateTotals(){
 $('max').textContent=measure(largest(records));
 $('progress').textContent=found(records)+'/'+fish.length;
 $('album').setAttribute('aria-label','図鑑を開く　'+found(records)+'／'+fish.length+'種類');
}
function mergeBook(saved){
 const other=checkBook(saved);
 for(const id in other){
  records[id]={count:Math.max(other[id].count,records[id]?.count||0),best:Math.max(other[id].best,records[id]?.best||0)}
 }
}
function refreshBook(){
 try{mergeBook(JSON.parse(localStorage.getItem(key))?.book)}catch{}
}
window.addEventListener('storage',e=>{
 if(e.key!==key||!e.newValue)return;
 try{
  const latest=JSON.parse(e.newValue);
  mergeBook(latest.book);updateTotals();
  enabled=latest.enabled!==false;soundLabel()
 }catch{}
});
function soundLabel(){
 sound.setAttribute('aria-pressed',String(enabled));
 sound.setAttribute('aria-label',enabled?'効果音をオフにする':'効果音をオンにする')
}
function pop(rank=0){
 if(!enabled)return;
 try{
  if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
  if(audio.state!=='running')audio.resume().catch(()=>{});
  const at=audio.currentTime;
  const bubble=(delay,from,to,volume,len)=>{
   const start=at+delay,osc=audio.createOscillator(),v=audio.createGain();
   osc.frequency.setValueAtTime(from,start);osc.frequency.exponentialRampToValueAtTime(to,start+len);
   v.gain.setValueAtTime(.0001,start);v.gain.exponentialRampToValueAtTime(volume,start+.009);
   v.gain.exponentialRampToValueAtTime(.0001,start+len);osc.connect(v);v.connect(audio.destination);
   osc.start(start);osc.stop(start+len+.01);osc.onended=()=>{osc.disconnect();v.disconnect()}
  };
  bubble(0,305,650+rank*95,.104,.125);
  if(rank)bubble(.047,712,1390,.042,.148);
  if(rank>=4)bubble(.073,1700,1800,.047,.44)
 }catch{}
}
function layout(){
 const style=getComputedStyle(main),top=parseFloat(style.paddingTop)||0,bottom=parseFloat(style.paddingBottom)||0;
 const w=main.clientWidth,h=main.clientHeight,H=h-top-bottom;
 if(w<=0||H<=0)return;
 scene.size(w,h,top,bottom);
 main.style.setProperty('--u',scene.u+'px');
 for(let [key,k] of Object.entries({logoY:w/H>.8?.12:.151,newY:.347,catchY:.613,btnY:.889})){
  main.style.setProperty('--'+key,top+H*k+'px')
 }
 if(current)show(performance.now())
}
function show(now){
 const age=(now-startTime)/1000;
 scene.draw(current.f,now/1000,age);lastFrame=now
}
function frame(now){
 if(book.open||document.hidden)return;
 if((!scene.reduce&&now-lastFrame>=31)||now-startTime<390)show(now);
 request=requestAnimationFrame(frame)
}
function wake(){
 cancelAnimationFrame(request);
 if(document.hidden||book.open)return;
 show(performance.now());request=requestAnimationFrame(frame)
}
function pull(first=false){
 if(book.open)return;
 if(!first)refreshBook();
 current=cast(records,last);const {f,size,isBig,isNew,all,record}=current;
 last=f.id;startTime=performance.now();
 $('name').textContent=f.name;$('length').textContent=measure(size);
 updateTotals();
 stars($('rank'),f.rank);$('rank').setAttribute('aria-label','星'+f.rank);
 const badge=all?'図鑑完成！':isNew?'NEW!':isBig?'最大更新！':record?'記録更新！':'';
 $('badge').hidden=!badge;$('badge').textContent=badge;
 show(startTime);store();
 if(!first){
  again.classList.add('pressed');clearTimeout(pressTimer);
  pressTimer=setTimeout(()=>again.classList.remove('pressed'),102);pop(f.rank)
 }
}
function openBook(){
 if(book.open)return;
 cancelAnimationFrame(request);
 refreshBook();updateTotals();
 const k=found(records),n=fish.length;
 $('stats').textContent=(k===n?'コンプリート！':k+' / '+n+' 種類')+'　・　累計 '+total(records).toLocaleString('ja-JP')+' 匹';
 $('track').firstElementChild.style.width=k/n*100+'%';
 const list=$('collection');list.replaceChildren();
 for(let f of fish){
  const record=records[f.id],card=document.createElement('div'),c=document.createElement('canvas');
  card.className='entry'+(record?'':' locked')+(f.id===last?' caught':'');
  c.width=288;c.height=186;
  const g=c.getContext('2d');g.translate(144,94);g.scale(.93,.93);illustration(g,f,0,false);
  if(!record){g.globalCompositeOperation='source-in';g.fillStyle='#91bbcf';g.fillRect(-155,-106,320,220)}
  c.setAttribute('aria-hidden','true');card.append(c);
  const detail=(type,str,cls='')=>{const node=document.createElement(type);node.textContent=str;node.className=cls;card.append(node)};
  detail('small','★'.repeat(f.rank),'rank');detail('div',record?f.name:'？？？');
  if(record){detail('strong',measure(record.best)+' cm');detail('small','釣った数　'+record.count+'匹')}
  list.append(card)
 }
 book.showModal();list.scrollTop=0;pop()
}
again.addEventListener('pointerdown',e=>{
 if(e.isPrimary&&e.button===0){e.preventDefault();pull()}
});
again.addEventListener('click',e=>{if(e.detail===0)pull()});
window.addEventListener('keydown',e=>{
 if(book.open||e.repeat||!['Space','Enter'].includes(e.code))return;
 if(e.target.closest('button')&&e.target!==again&&e.target.matches(':focus-visible'))return;
 e.preventDefault();pull()
});
$('album').addEventListener('click',openBook);$('close').onclick=()=>book.close();
book.addEventListener('click',e=>{if(e.target===book)book.close()});book.addEventListener('close',wake);
sound.onclick=()=>{refreshBook();enabled=!enabled;soundLabel();store();pop()};
window.addEventListener('resize',layout);document.addEventListener('visibilitychange',wake);
main.addEventListener('contextmenu',e=>e.preventDefault());
logo($('logo'));soundLabel();layout();pull(true);wake()
