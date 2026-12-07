import test from 'node:test';
import assert from 'node:assert/strict';
import {buildSession,sessionSummary,sessionSizes} from '../src/exercises/session.ts';
import {modes,correct} from '../src/exercises/engine.ts';
import {seededRandom} from '../src/exercises/distractors.ts';
import {units} from '../src/curriculum/catalog.ts';
test('finite sessions retain scope, size, mode, and visit distinct available entries first',()=>{
 const ids=[0,1,2,3,4,5];
 for(const size of sessionSizes)for(const mode of [...modes,'mixed']){
  const q=buildSession(ids,mode,size,seededRandom(73));assert.equal(q.length,size,mode);
  assert.ok(q.every(x=>ids.includes(x.id)&&correct(x,x.answer)&&(mode==='mixed'||x.mode===mode)));
  assert.equal(new Set(q.slice(0,Math.min(ids.length,size)).map(x=>x.id)).size,Math.min(ids.length,size));
  assert.deepEqual(q,buildSession(ids,mode,size,seededRandom(73)));
 }
 const mixed=buildSession(ids,'mixed',15,seededRandom(12));assert.ok(new Set(mixed.map(x=>x.mode)).size>=5);
});
test('every lesson can generate a bounded mixed session without escaping its lesson IDs',()=>{
 for(const u of units)for(const l of u.lessons){const q=buildSession(l.entryIds,'mixed',5,seededRandom(17));assert.equal(q.length,5,l.id);assert.ok(q.every(x=>l.entryIds.includes(x.id)));}
 assert.deepEqual(buildSession([],'mixed',10),[]);assert.deepEqual(buildSession([-1],'choice',5),[]);assert.deepEqual(buildSession([0],'choice',99),[]);
});
test('summary separates skipped from accuracy and retains exact missed questions',()=>{
 const q=buildSession([0,1,2],'choice',5,seededRandom(1));
 const rows=[{question:q[0],status:'correct',input:q[0].answer},{question:q[1],status:'incorrect',input:'wrong'},{question:q[2],status:'skipped',input:''}];
 const s=sessionSummary(rows);assert.deepEqual([s.correct,s.incorrect,s.skipped,s.answered,s.total,s.accuracy],[1,1,1,2,3,50]);assert.deepEqual(s.missed,[q[1],q[2]]);assert.equal(s.missed[0],q[1]);assert.equal(sessionSummary([rows[2]]).accuracy,null);
});
