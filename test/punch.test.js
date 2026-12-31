import {test} from 'node:test'
import assert from 'node:assert/strict'
import {judge,needle,PASS,PERFECT,timingLabel} from '../punch/timing.js'
import {geometry} from '../punch/ring.js'
test('the center and both edges score immediately',()=>{
 assert.equal(needle(0).x,0);assert.equal(judge(0).score,0);
 assert.equal(needle(460).x,.5);assert.equal(judge(460).score,1000);
 assert.equal(needle(920).x,1);assert.equal(judge(920).score,0);
 assert.equal(judge(1380).score,1000)
})
test('the center is reachable in either direction every 920 milliseconds',()=>{
 for(let i=0;i<1000;i++){
  const t=i*PASS+PASS/2;
  assert.equal(judge(t).score,1000);
  assert.equal(judge(t).delta,0);
  assert.ok(judge(t-90).delta<0&&judge(t+90).delta>0);
  assert.ok(Math.abs(needle(t).x-.5)<1e-8)
 }
})
test('same error, same score and 8ms perfect window',()=>{
 for(let direction of [-1,1]){
  for(let dt=0;dt<PASS/2;dt++){
   const s=judge(PASS/2+direction*dt);
   assert.equal(s.score,judge(PASS/2-direction*dt).score);
   assert.equal(s.score===1000,dt<=PERFECT);
   if(dt>PERFECT)assert.ok(s.score<judge(PASS/2+direction*(dt-1)).score)
  }
 }
})
test('result describes the tap timing within the pass',()=>{
 assert.match(timingLabel(judge(460)),/0.000/);
 assert.match(timingLabel(judge(464)),/満点.*0.004/);
 assert.match(timingLabel(judge(481)),/0.021.*遅い/);
 assert.match(timingLabel(judge(430)),/0.030.*早い/);
 assert.match(timingLabel(judge(1350)),/0.030.*早い/)
})
test('rapid taps and long sessions use gesture time without accumulated drift',()=>{
 const taps=[0,74,131,290,460,516,651];
 for(let t of taps)assert.deepEqual(judge(t+PASS*2*500000),judge(t));
 assert.equal(judge(460).score,1000)
})
test('fighter and bag are visible with safe areas and small screen widths',()=>{
 for(const [w,h,top,bot] of [[320,568,0,0],[390,844,47,34],[430,743,0,0],[932,430,0,21],[1280,900,0,0]]){
  const {base,scale,usable}=geometry(w,h,top,bot);
  assert.ok(base-238*scale>top+.21*usable);
  assert.ok(base+10*scale<top+.645*usable);
  assert.ok(w/2>188*scale)
 }
})
import {readRecord,updateRecord,saveKey} from '../punch/progress.js'
test('an older tab cannot lower an existing score when it saves or toggles audio',()=>{
 const memory=new Map();
 const storage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)};
 const old=readRecord(storage)
 const first=updateRecord(storage,old,{score:960})
 assert.ok(first.record)
 const muted=updateRecord(storage,old,{enabled:false})
 assert.deepEqual(muted.next,{best:960,enabled:false})
 const lower=updateRecord(storage,old,{score:743})
 assert.ok(!lower.record)
 assert.deepEqual(lower.next,{best:960,enabled:false})
 const full=updateRecord(storage,first.next,{score:1000})
 assert.ok(full.record)
 assert.deepEqual(readRecord(storage),{best:1000,enabled:false})
 assert.equal(updateRecord(storage,old,{score:1000}).record,false)
 assert.deepEqual(JSON.parse(memory.get(saveKey)),{best:1000,enabled:false})
})
test('blocked or invalid browser storage keeps play and session records usable',()=>{
 const broken={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}}
 const start=readRecord(broken)
 assert.deepEqual(start,{best:0,enabled:true})
 const {next}=updateRecord(broken,start,{score:775})
 assert.deepEqual(readRecord(broken,next),{best:775,enabled:true})
 assert.deepEqual(readRecord({getItem(){return '{"best":9999,"enabled":null}'}},next),next)
 assert.deepEqual(readRecord({getItem(){return '{'}},next),next)
 assert.deepEqual(readRecord({getItem(){return '{"best":955,"enabled":false}'}}),{best:955,enabled:false})
})
