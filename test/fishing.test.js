import test from 'node:test'
import assert from 'node:assert/strict'
import {fish,cast,measure,total,found,largest,checkBook} from '../fishing/catch.js'

test('the very first catch works instantly and is saved to the collection',()=>{
 const book={}
 const {f,size,isNew,isBig,record}=cast(book,'',()=>.5)
 assert.equal(f.name,'カクレクマノミ')
 assert.equal(isNew,true)
 assert.equal(isBig,true)
 assert.equal(record,false)
 assert.equal(total(book),1)
 assert.equal(found(book),1)
 assert.equal(largest(book),size)
 assert.equal(measure(size),'10.6')
 assert.equal(measure(1000),'100.0')
 assert.deepEqual(checkBook(JSON.parse(JSON.stringify(book))),book)
})
test('single casts never repeat a species and preserve all 24 best lengths',()=>{
 const book={},counts={},best={}
 let last='',seed=603,completions=0
 const next=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 for(let i=1;i<=5000;i++){
  const {f,size,isNew,isBig,record,all}=cast(book,last,next)
  assert.notEqual(f.id,last)
  last=f.id
  assert.ok(Number.isInteger(size)&&size>=f.min&&size<=f.max)
  assert.equal(isNew,!counts[last])
  assert.equal(isBig,size>Math.max(0,...Object.values(best)))
  assert.equal(record,size>best[last])
  counts[last]=(counts[last]||0)+1
  best[last]=Math.max(best[last]||0,size)
  if(all)completions++
  assert.equal(total(book),i)
  assert.equal(largest(book),Math.max(...Object.values(best)))
  assert.equal(found(book),Object.keys(counts).length)
 }
 assert.equal(completions,1)
 assert.equal(found(book),24)
 for(const f of fish) assert.deepEqual(book[f.id],{count:counts[f.id],best:best[f.id]})
})
test('bad data cannot inflate a record or erase valid species',()=>{
 assert.deepEqual(checkBook(null),{})
 const input={blue:{best:111,count:13},clown:{best:-12,count:1},orca:{count:-3,best:7913},cosmos:{count:3,best:25801},extra:{best:111,count:13}}
 assert.deepEqual(checkBook(input),{blue:{best:111,count:13}})
})
