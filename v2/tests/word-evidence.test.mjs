import test from 'node:test';
import assert from 'node:assert/strict';
import {indexWordAttempts,wordEvidence,evidenceMinimum,evidenceDays} from '../src/adaptive/word-evidence.ts';
const now=Date.now(),day=86400000,a=(id,mode,at,correct)=>({id,mode,at,correct,lessonId:''});
test('word evidence has independent modes and reports no percentage for insufficient observations',()=>{
 const raw=[a(0,'choice',now-1,true),a(0,'translation',now-3,true),a(0,'translation',now-2,false),a(0,'translation',now-1,false),a(1,'translation',now,true)];
 const index=indexWordAttempts(raw,now),p=wordEvidence(0,index.get(0));
 assert.equal(p.rows.length,7);assert.equal(p.rows.find(r=>r.mode==='choice').state,'limited');assert.equal(p.rows.find(r=>r.mode==='choice').accuracy,null);assert.equal(p.rows.find(r=>r.mode==='listening').state,'untested');assert.equal(p.rows.find(r=>r.mode==='translation').accuracy,33);assert.deepEqual(p.recommendation,{mode:'translation',scope:'الأفعال',lesson:'verbs-0-1'});assert.equal(evidenceMinimum,3);
});
test('index ignores future, expired, archived and invalid modes; preserves boundary and input order',()=>{
 const input=[a(0,'choice',now-evidenceDays*day,true),a(0,'choice',now-evidenceDays*day-1,false),a(0,'choice',now+1,false),a(100,'choice',now,false),a(0,'bad',now,false),a(0,'choice',now,false),a(0,'choice',now,true)];
 const copy=JSON.stringify(input),index=indexWordAttempts(input,now);assert.deepEqual([...index.keys()],[0]);assert.equal(index.get(0).length,3);const p=wordEvidence(0,index.get(0));assert.equal(p.rows[0].latestCorrect,true);assert.equal(p.rows[0].accuracy,67);assert.equal(JSON.stringify(input),copy);
});
test('untested and error-free words have no error-based recommendation; latest failures outrank older corrected groups',()=>{
 assert.equal(wordEvidence(0,[]).recommendation,null);
 assert.equal(wordEvidence(0,[a(0,'choice',now,true)]).recommendation,null);
 const p=wordEvidence(0,[a(0,'choice',now-2,false),a(0,'choice',now,true),a(0,'listening',now,false)]);
 assert.equal(p.recommendation.mode,'listening');
});
