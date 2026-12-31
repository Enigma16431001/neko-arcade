import test from 'node:test'
import assert from 'node:assert/strict'
import {Run, DT, FRENZY, CHARGE, LIMIT} from '../dash/run.js'
import {seed} from '../dash/city.js'
test('initial tap hint gives an unlimited chance to learn',()=>{
 const a=new Run(seed(15),true);
 for(let i=0;i<1300;i++)a.step();
 assert.equal(a.waiting,true);assert.ok(a.jump());
 for(let i=0;i<103;i++)a.step();
 assert.equal(a.on.id,1);assert.ok(a.coins>=4);
})
test('no input ends a run once',()=>{
 const events=[],a=new Run(seed(79),false,s=>events.push(s));
 for(let i=0;i<600;i++)a.step();
 assert.equal(a.cause,'gap');assert.equal(events.filter(s=>s==='over').length,1)
})
test('jump limit and recovery',()=>{
 const a=new Run();
 assert.ok(a.jump());for(let k=0;k<42;k++)a.step();
 assert.ok(a.jump());assert.equal(a.jumps,2);assert.equal(a.jump(),false)
})
test('combo break and fever bonus',()=>{
 const a=new Run();a.pickup({});a.x=0;a.ground[0].end=9000;a.items=[];a.cones=[];
 for(let i=0;i<=LIMIT/DT+1;i++)a.step();
 assert.equal(a.charge,0);
 for(let i=0;i<CHARGE;i++)a.pickup({});
 assert.equal(a.fever,FRENZY);const before=a.score;
 a.pickup({});assert.equal(a.score-before,30)
})
test('random layouts allow a continuous route through all cycles',()=>{
 let collected=0;
 for(let j=1;j<=60;j++){
  const r=new Run(seed(j));let wasLong=false;
  for(let i=0;i<120*135&&!r.death;i++){
   if(r.on){
    let b=r.ground.find(p=>p.id===r.on.id+1),obstacle=r.cones.find(c=>c.x>r.x);
    if(obstacle&&obstacle.x-r.x<r.speed*.36){r.jump();wasLong=false;}
    else if(r.on.end-r.x<r.speed*.10){
     r.jump();wasLong=b.long;
    }
   }else if(wasLong&&r.jumps===1&&r.sinceJump>.34){r.jump()}
   r.step()
  }
  collected+=r.coins;
  assert.ok(!r.death,'seed '+j+' at '+r.x+' '+r.cause+' '+JSON.stringify(r.ground.filter(a=>a.end>r.x-300&&a.x<r.x+120)));
 }
 console.log(Math.round(collected/60),'mean coins per 135 s with automated jumps')
})
test('a late tap still clears the first gap',()=>{
 const a=new Run(seed(3));while(a.on)a.step();
 for(let i=0;i<6;i++)a.step();
 assert.ok(a.jump());assert.equal(a.jumps,1);
 for(let i=0;i<99;i++)a.step();
 assert.equal(a.on.id,1)
})
test('a cone is a loss, unless the cat is high enough',()=>{
 const a=new Run(seed(3));a.cones=[{x:25,y:0}];
 for(let k=0;k<28;k++)a.step();assert.equal(a.cause,'cone');
 const b=new Run(seed(3));b.cones=[{x:25,y:0}];b.jump();
 for(let k=0;k<100;k++)b.step();assert.equal(b.cause,'')
})
test('a fever attracts unreachable coins and expires',()=>{
 const a=new Run(seed(8));a.ground[0].end=5000;a.cones=[];a.items=[];
 a.fever=FRENZY;a.coin(65,-104);
 for(let i=0;i<110;i++)a.step();
 assert.equal(a.points,30);
 for(let i=0;i<720;i++)a.step();
 assert.equal(a.fever,0);a.pickup({});assert.equal(a.points,40)
})
