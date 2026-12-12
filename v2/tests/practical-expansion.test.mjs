import test from 'node:test';
import assert from 'node:assert/strict';
import {entries} from '../src/data.ts';
import {units} from '../src/curriculum/catalog.ts';
import {practicalEntries,practicalUnits,practicalPaths} from '../src/curriculum/practical-expansion.ts';
import {studyEntry,examples} from '../src/curriculum/examples.ts';
import {makeExercise,correct,modes,validAttempts} from '../src/exercises/engine.ts';
import {seededRandom,optionKey} from '../src/exercises/distractors.ts';
import {validStudy} from '../src/curriculum/progress.ts';
import {normalizeRoute,routeHash,parseRoute} from '../src/design/navigation.ts';
import {filterEntries,searchCurriculum,entryLevel} from '../src/design/library.ts';
import {parseBackup} from '../src/backup.ts';
test('four practical paths contain 48 unique appended IDs and 96 bilingual examples',()=>{
 assert.equal(practicalPaths.length,4);assert.equal(practicalUnits.length,8);assert.equal(practicalEntries.length,48);
 assert.deepEqual(practicalEntries.map(e=>e.id),Array.from({length:48},(_,i)=>546+i));assert.equal(entries.length,618);
 const seen=new Set(entries.slice(0,546).map(e=>optionKey(e.english)));
 for(const e of practicalEntries){assert.ok(!seen.has(optionKey(e.english)),e.english);seen.add(optionKey(e.english));assert.equal(studyEntry(e.id).wordType,e.wordType);assert.equal(examples[e.id].length,2);assert.notEqual(examples[e.id][0].en,examples[e.id][1].en);assert.ok(examples[e.id].every(x=>x.en&&x.ar));}
 for(const p of practicalPaths){assert.equal(practicalEntries.filter(e=>e.category===p.category).length,12);assert.equal(practicalUnits.filter(u=>u.category===p.category).length,2);}
});
test('all new entries use all seven modes and preserve route, example search and backup integrity',()=>{
 for(const u of practicalUnits)for(const l of u.lessons){
  assert.deepEqual(parseRoute(routeHash(normalizeRoute('lesson',u.category,l.id))),{tab:'lesson',scope:u.category,lessonId:l.id});
  for(const id of l.entryIds){
   const e=studyEntry(id);assert.equal(entryLevel(id),u.level);
   assert.ok(searchCurriculum(e.english).lessons.some(x=>x.lesson.id===l.id));
   assert.ok(filterEntries({query:e.examples[0].en,category:u.category,level:u.level,state:'',favorites:false,saved:{},stateOf:()=> 'new'}).some(x=>x.id===id));
   for(const mode of modes){const q=makeExercise([id],mode,seededRandom(id));assert.ok(q,id+' '+mode);assert.ok(correct(q,q.answer));if(['choice','listening','situation'].includes(mode))assert.equal(q.options.filter(o=>correct(q,o)).length,1);}
   const at=Date.now(),attempt={id,at,mode:'choice',correct:true,lessonId:l.id,version:3};
   assert.deepEqual(validAttempts([attempt]),[attempt]);assert.deepEqual(validStudy([{id,at}]),[{id,at}]);
   const data={'masterbook-known':{0:true,[id]:true},'em-exercises-v1':[attempt],'em-study-v1':[{id,at}],'em-last-lesson-v1':l.id};
   assert.deepEqual(parseBackup({format:'english-masterbook',schema:1,createdAt:new Date(at).toISOString(),data}).data,data);
  }
 }
 assert.equal(units.flatMap(u=>u.lessons).length,103);
});
