import test from 'node:test';
import assert from 'node:assert/strict';
import {entries} from '../src/data.ts';
import {units} from '../src/curriculum/catalog.ts';
import {studyEntry} from '../src/curriculum/examples.ts';
import {makeExercise,correct,validAttempts} from '../src/exercises/engine.ts';
import {vocabularyOptions,sameQuestionDomain,optionKey,seededRandom} from '../src/exercises/distractors.ts';
import {emptyConversation,validConversations,questionsFor} from '../src/conversations/progress.ts';
import {parseBackup} from '../src/backup.ts';
const activeIds=[...new Set(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds)))];
test('original vocabulary text, category, translations, IDs and order match production v2.8.1',()=>{
 const original=entries.slice(0,450);assert.equal(original.length,450);
 let h=2166136261;for(const c of JSON.stringify(original))h=Math.imul(h^c.charCodeAt(0),16777619);
 assert.equal((h>>>0).toString(16),'9cc271a3');
 assert.equal(new Set(entries.map(e=>e.id)).size,entries.length);
});
test('all active vocabulary entries preserve four distinct same-domain choices over eight deterministic seeds',()=>{
 for(const id of activeIds){const target=studyEntry(id);
  for(let seed=0;seed<8;seed++){
   const options=vocabularyOptions(target,seededRandom(seed+id*8));
   assert.equal(options.length,4,id+' seed '+seed);
   assert.equal(new Set(options.map(o=>optionKey(o.arabic))).size,4);
   assert.ok(options.every(o=>sameQuestionDomain(target,o)));
   const q=makeExercise([id],'choice',seededRandom(seed+id*8));
   assert.ok(q);
   assert.equal(q.options.filter(o=>correct(q,o)).length,1);
   assert.equal(q.id,id);
  }
 }
});
test('ambiguous homographs retain curated disambiguation in choice, listening and translation',()=>{
 for(const id of [59,205,259,363,389])for(const mode of ['choice','listening','translation']){
  const q=makeExercise([id],mode,seededRandom(id));assert.ok(q);assert.deepEqual(q.context,studyEntry(id).context);assert.ok(q.context.ar&&q.context.en);
 }
});
test('malformed conversation edition records fail validation instead of throwing',()=>{
 const base=emptyConversation();
 for(const bad of [null,{}, {answers:null},{answers:'invalid'},{answers:{length:0}},{answers:[],bank:99}]){
  const data={coffee:{...base,role0:bad}};assert.equal(validConversations(data),false);
  assert.throws(()=>parseBackup({format:'english-masterbook',schema:1,createdAt:new Date().toISOString(),data:{'em-conversations-v1':data}}),/Invalid backup field/);
 }
 assert.deepEqual(questionsFor('missing','role0'),[]);
});
