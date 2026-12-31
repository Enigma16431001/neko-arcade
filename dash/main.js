import {skins,icon,catFace,catSprite,coinSprite,bordered,surface,blit} from './art.js'
import {word} from './type.js'
import {cone} from './roof.js'
import {Display} from './scene.js'
import {Run,DT,CHARGE,FRENZY} from './run.js'
import {Effects} from './sound.js'
import {$,inside,put,setupTitle} from './interface.js'

const storageKey='nekoDash.save.1',nf=n=>n.toLocaleString('ja-JP');
const points=n=>String(n).padStart(6,'0');
const defaultData={best:0,total:0,cat:0,sound:true,taught:false,seen:0};
let data={...defaultData};
try{
 const v=JSON.parse(localStorage.getItem(storageKey))??{};
 for(let key of ['best','total','cat','seen'])if(Number.isSafeInteger(v[key])&&v[key]>=0)data[key]=v[key];
 for(let key of ['sound','taught'])if(typeof v[key]==='boolean')data[key]=v[key];
 if((skins[data.cat]?.at??Infinity)>data.total)data.cat=0
}catch{}
const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(data))}catch{}};
const fx=new Effects(data.sound),scene=new Display($('scene'));
let state='home',run=null,dialog='',returnTo='',lastInput=null;
let startTotal=0,priorBest=0,pressed=0,raf=0,prev=0,clock=0,acc=0;
let oldScore=-1,oldCount=-1,oldMeter='',lastPaint=0,buttonTime=0;
setupTitle();
function soundIcon(){
 inside('sound',icon(data.sound?'sound':'mute'));$('sound').setAttribute('aria-pressed',String(data.sound));
 $('sound').setAttribute('aria-label',data.sound?'効果音をオフにする':'効果音をオンにする')
}
soundIcon();inside('pause',icon('pause'));inside('close',icon('close'));put('gold',bordered(coinSprite(),1));
function updateCat(){
 inside('cats',catFace(data.cat,false,0));
 $('dot').hidden=!skins.some(c=>c.at>data.seen&&c.at<=data.total)
}
function stats(){
 const playing=!!run,n=playing?run.score:data.best,m=playing?run.coins:data.total;
 if(n!==oldScore||m!==oldCount)$('stats').setAttribute('aria-label',(playing?'スコア ':'ベスト ')+n+'、コイン '+m+'枚');
 if(n!==oldScore){put('score',word(points(n)));oldScore=n}
 if(m!==oldCount){put('amount',word('×'+m));oldCount=m}
 if(!playing||!run.combo||run.death){$('charge').hidden=true;return}
 $('charge').hidden=false;
 const active=run.fever>0,name=active?'FEVER ×3':run.combo+' COMBO';
 if(oldMeter!==name){
  put('count',word(name,active?'#ffdc45':'#fff9e1',1));oldMeter=name;
  $('charge').classList.toggle('lit',active)
 }
 $('bar').style.transform='scaleX('+(active?run.fever/FRENZY:run.charge/CHARGE)+')';
 $('charge').style.opacity=run.comboTimer<.45&&!active?.55+run.comboTimer:1
}
function makeHud(){
 put('badge',icon(run?'star':'trophy'));put('label',word(run?'SCORE':'BEST','#ffdc55',1));stats();
 $('menu').hidden=!!run;$('touch').hidden=!run;$('pause').hidden=!run;
 $('hint').hidden=true;
}
function page(name){state=name;$('game').dataset.page=state}
function hidePanel(){
 $('shade').hidden=true;$('inner').replaceChildren();$('hud').inert=false;$('menu').inert=false;$('touch').inert=false;
 dialog='';returnTo=''
}
function home(){
 if(run){data.best=Math.max(data.best,run.score);save()}
 hidePanel();page('home');$('announcer').textContent='';run=null;scene.clear();makeHud();updateCat();
 if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur();
 drawOnce()
}
function start(){
 fx.unlock();fx.play('start');
 hidePanel();page('run');priorBest=data.best;startTotal=data.total;
 scene.clear();run=new Run(Math.random,!data.taught,onEvent);acc=0;prev=performance.now();
 makeHud();$('announcer').textContent='タップでジャンプ。空中でもう一度で二段ジャンプ。';
 if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur();
 drawOnce();
}
function onEvent(event,d){
 fx.play(event);scene.effect(event,run,d);
 if(event==='coin'){
  data.total++;if(data.total%10===0||skins.some(c=>c.at===data.total))save()
 }else if(event==='teach'){data.taught=true;save();$('hint').hidden=true}
 else if(event==='over'){
  page('over');data.best=Math.max(data.best,run.score);save();result()
 }else if(event==='fever')$('announcer').textContent='フィーバー！ コインの得点が3倍'
}
function panel(kind,content,close=true){
 $('shade').hidden=false;$('shade').scrollTop=0;
 $('panel').dataset.kind=kind;dialog=kind;
 $('close').hidden=!close;$('inner').innerHTML=content;
 $('hud').inert=true;$('menu').inert=true;$('touch').inert=true;
 const b=$('inner').querySelector('.dialogbtn')||$('close');b.focus({preventScroll:true})
}
function result(){
 const isRecord=run.score>priorBest,closeCall=priorBest-run.score<Math.max(100,priorBest*.16),opened=skins.filter(s=>s.at>startTotal&&s.at<=data.total);
 const next=skins.find(s=>s.at>data.total);
 const extra=opened.length?
  '<button class="newcat" id="unlocked">'+opened.map(s=>s.name).join('・')+'が仲間になった！　選ぶ</button>':
  next?'<div id="progress">ネコ「'+next.name+'」まで あと'+nf(next.at-data.total)+'枚<i><span style="width:'+Math.floor(data.total/next.at*100)+'%"></span></i></div>':
   '<p class="subtext">'+(isRecord||closeCall?'すべてのネコが仲間に！':'ベスト更新まで あと'+nf(data.best-run.score+1)+'点')+'</p>';
 panel('result',
 '<h2 id="heading" class="result" aria-label="ゲームオーバー"><canvas></canvas></h2>'+
 '<div class="resultValue"><span>'+(isRecord?'ベスト更新！':closeCall?'あと'+nf(priorBest-run.score+1)+'点でベスト更新！':'今回のスコア')+'</span><canvas id="finalScore" aria-label="'+run.score+'点"></canvas></div>'+
 '<div class="boxes"><div>ベスト<b>'+nf(data.best)+'</b></div><div>コイン<b>+'+nf(run.coins)+'</b></div><div>最大コンボ<b>'+nf(run.maxCombo)+'</b></div></div>'+extra+
 '<button id="retry" class="dialogbtn">もう一度</button><button id="back" class="text">タイトルへ</button>',false);
 inside('heading',word('GAME OVER','#ffb252'));put('finalScore',word(points(run.score)));
 $('retry').onclick=start;$('back').onclick=home;
 if($('unlocked'))$('unlocked').onclick=()=>cats('result');
 buttonTime=performance.now();$('announcer').textContent='ゲームオーバー。スコア '+run.score+'点'
}
function pause(){
 if(state!=='run'||run.death)return;
 page('paused');save();
 panel('pause','<h2 id="heading">一時停止</h2><p class="subtext">スコア　'+nf(run.score)+'　／　コイン　'+run.coins+'枚</p>'+
 '<button id="resume" class="dialogbtn">つづける</button><button id="back" class="text">タイトルへ</button>');
 $('resume').onclick=resume;$('back').onclick=home
}
function resume(){
 if(state!=='paused')return;
 fx.unlock();hidePanel();prev=performance.now();acc=0;page('run')
}
function help(){
 fx.unlock();fx.play('click');lastInput=$('help');
 panel('help',
 '<h2 id="heading">遊び方</h2>'+
 '<div class="rule"><canvas id="jumpPic"></canvas><div><h3>タップでジャンプ</h3><p>ネコは自動で走ります。「JUMP ×2」が出たら空中でもう一度タップ！</p></div></div>'+
 '<div class="rule"><canvas id="avoidPic"></canvas><div><h3>遠くまで走ろう</h3><p>走るほど得点アップ。屋上から落ちるか、コーンにぶつかると終了です。</p></div></div>'+
 '<div class="rule"><canvas id="cashPic"></canvas><div><h3>15枚でフィーバー</h3><p>1枚10点のコインを続けて15枚集めると、6秒間はコインを引き寄せて1枚30点！</p></div></div>'+
 '<button class="dialogbtn" id="go">スタート</button>');
 put('jumpPic',catSprite(data.cat,'up',4));let g=surface(26,21);cone(g,13,20);put('avoidPic',g.canvas);
 let coins=surface(30,20);blit(coins,coinSprite(1),1,0);blit(coins,coinSprite(),14,4);put('cashPic',coins.canvas);
 $('go').onclick=start
}
function cats(origin){
 fx.unlock();fx.play('click');returnTo=origin;lastInput=$('cats');
 data.seen=data.total;save();updateCat();
 panel('cats','<h2 id="heading">ネコを選ぶ</h2><div class="coinrow"><canvas id="hoard"></canvas>累計コイン <strong>'+nf(data.total)+'</strong> 枚</div><div id="grid"></div><div id="unlockNote" role="status"></div><button id="choose" class="dialogbtn">決定</button>');
 put('hoard',coinSprite());
 const choose=k=>{
  if(skins[k].at>data.total){
   $('unlockNote').textContent=skins[k].name+'まで あと'+nf(skins[k].at-data.total)+'枚！';return
  }
  fx.play('click');data.cat=k;save();updateCat();drawOnce();
  for(let [i,b] of [...$('grid').children].entries()){
   b.setAttribute('aria-pressed',String(i===k));
   if(skins[i].at<=data.total)b.querySelector('small').textContent=i===k?'選択中':'選べます'
  }
  $('unlockNote').textContent='コインを集めると新しいネコが仲間に！'
 };
 for(let [i,s] of skins.entries()){
  const b=document.createElement('button'),locked=s.at>data.total;
  b.className='choice';b.setAttribute('aria-disabled',String(locked));
  b.innerHTML='<canvas class="portrait"></canvas>'+s.name+'<small>'+(locked?'<canvas></canvas>'+nf(s.at)+'枚':'')+'</small>';
  put(b.querySelector('canvas'),catFace(i,false,0));if(locked)put(b.querySelector('small canvas'),icon('lock'));
  b.onclick=()=>choose(i);$('grid').appendChild(b)
 }
 choose(data.cat);$('choose').onclick=close
}
function close(){
 if(dialog==='result')return;
 if(dialog==='pause'){resume();return}
 if(returnTo==='result'){hidePanel();result();return}
 hidePanel();if(lastInput&&lastInput.matches(':focus-visible'))lastInput.focus({preventScroll:true})
}
$('sound').onclick=()=>{
 data.sound=!data.sound;fx.enabled=data.sound;fx.unlock();fx.play('click');save();soundIcon()
};
$('play').onclick=start;$('pause').onclick=pause;$('close').onclick=close;$('help').onclick=help;$('cats').onclick=()=>cats('home');
$('shade').onclick=e=>{if(e.target===$('shade'))close()};
function jump(){
 if(state!=='run'||run.death)return;
 const now=performance.now();if(now-pressed<48)return;
 fx.unlock();run.jump();pressed=now
}
$('touch').addEventListener('pointerdown',e=>{
 if(e.button!==0)return;
 e.preventDefault();jump()
},{passive:false});
$('touch').addEventListener('click',e=>{if(e.detail===0)jump()});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('keydown',e=>{
 if(e.repeat)return;
 if(e.code==='Escape'||e.code==='KeyP'){
  if(dialog)close();else pause();return
 }
 if(!['Space','ArrowUp','Enter'].includes(e.code))return;
 if(e.target instanceof HTMLButtonElement&&e.target.matches(':focus-visible')&&e.code!=='ArrowUp'&&state!=='run')return;
 e.preventDefault();
 if(dialog==='result'&&performance.now()-buttonTime>250){start();return}
 if(state==='paused'){resume();return}
 if(dialog)return;
 if(state==='home')start();else jump()
});
function storeProgress(){
 if(run){data.best=Math.max(data.best,run.score);save()}
}
window.addEventListener('pagehide',()=>{pause();storeProgress()});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){pause();save();cancelAnimationFrame(raf)}
 else {prev=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
});
window.addEventListener('blur',pause);
window.addEventListener('resize',()=>{scene.fit();drawOnce()});
function drawOnce(){scene.paint(clock,0,run,data.cat)}
function tick(now){
 raf=requestAnimationFrame(tick);
 const delta=prev?Math.max(0,Math.min((now-prev)/1000,.075)):0;prev=now;
 if(dialog)return;
 clock+=delta;
 if(state==='run'){
  acc+=delta;
  while(acc>=DT&&state==='run'){run.step();acc-=DT}
  stats();$('hint').hidden=!run.waiting;
 }else if(now-lastPaint<32)return;
 scene.paint(clock,delta,run,data.cat);lastPaint=now
}
home();raf=requestAnimationFrame(tick);
