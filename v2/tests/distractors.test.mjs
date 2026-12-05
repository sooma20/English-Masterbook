import test from 'node:test';
import assert from 'node:assert/strict';
import {units} from '../src/curriculum/catalog.ts';
import {entries} from '../src/data.ts';
import {studyEntry} from '../src/curriculum/examples.ts';
import {seededRandom,optionKey,sameQuestionDomain,vocabularyOptions,exampleOptions} from '../src/exercises/distractors.ts';
import {makeExercise} from '../src/exercises/engine.ts';
const ids=[...new Set(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds)))];
test('legacy vocabulary IDs remain intact and every active choice has one answer and in-domain distractors',()=>{
 assert.deepEqual(entries.slice(0,450).map(e=>e.id),Array.from({length:450},(_,i)=>i));
 for(const id of ids){
  const e=studyEntry(id),options=vocabularyOptions(e,seededRandom(id));
  assert.equal(options.length,4,'four choices for '+id);
  assert.equal(new Set(options.map(o=>optionKey(o.arabic))).size,4);
  assert.equal(options.filter(o=>o.id===id).length,1);
  assert.ok(options.every(o=>sameQuestionDomain(e,o)),String(id));
  for(const mode of ['choice','listening','situation']){
   const q=makeExercise([id],mode,seededRandom(id));
   assert.ok(q,mode+' '+id);
   assert.equal(q.options.filter(o=>optionKey(o)===optionKey(q.answer)).length,1);
   assert.equal(new Set(q.options.map(optionKey)).size,q.options.length);
  }
 }
});
test('fixed seeds reproduce options while varying seeds change distractors and answer position',()=>{
 const e=studyEntry(0),a=vocabularyOptions(e,seededRandom(42));
 assert.deepEqual(a,vocabularyOptions(e,seededRandom(42)));
 const results=Array.from({length:32},(_,i)=>vocabularyOptions(e,seededRandom(i)));
 assert.ok(new Set(results.map(v=>v.filter(o=>o.id!==e.id).map(o=>o.id).sort().join(','))).size>1);
 assert.equal(new Set(results.map(v=>v.findIndex(o=>o.id===e.id))).size,4);
 assert.ok(vocabularyOptions(studyEntry(3),seededRandom(2)).every(o=>o.id!==2&&o.id!==4));
 assert.equal(optionKey('يُحَدِّث'),'يحدث');
});
test('sentence choice candidates are bilingual distinct and sourced only from target category',()=>{
 for(const id of ids){const e=studyEntry(id);for(const ex of e.examples){
  const options=exampleOptions(e,ex,seededRandom(id));
  assert.equal(options.filter(o=>o===ex.en).length,1);
  assert.equal(new Set(options.map(optionKey)).size,options.length);
  assert.ok(options.length>=2);
  for(const option of options)assert.ok(option===ex.en||ids.some(i=>{const v=studyEntry(i);return sameQuestionDomain(e,v)&&v.examples.some(x=>x.en===option);}));
 }}
});
