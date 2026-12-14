import test from 'node:test';
import assert from 'node:assert/strict';
import {entries} from '../src/data.ts';
import {generalEntries,generalUnits} from '../src/curriculum/general-expansion.ts';
import {studyEntry,examples} from '../src/curriculum/examples.ts';
import {makeExercise,correct,modes,validAttempts} from '../src/exercises/engine.ts';
import {seededRandom,optionKey} from '../src/exercises/distractors.ts';
import {validStudy} from '../src/curriculum/progress.ts';
import {parseBackup} from '../src/backup.ts';
import {normalizeRoute,routeHash,parseRoute} from '../src/design/navigation.ts';
import {entryLevel,filterEntries,searchCurriculum} from '../src/design/library.ts';
test('all V3.0.1 examples are immutable and general English adds three curated examples per entry',()=>{
 const original=Object.fromEntries(Object.entries(examples).filter(([id])=>Number(id)<594).map(([id,rows])=>[id,rows.slice(0,2)]));let h=2166136261;for(const c of JSON.stringify(original))h=Math.imul(h^c.charCodeAt(0),16777619);assert.equal((h>>>0).toString(16),'6c0d6e40');
 assert.equal(generalEntries.length,144);assert.equal(generalUnits.length,24);assert.deepEqual(generalEntries.map(e=>e.id),Array.from({length:144},(_,i)=>594+i));const seen=new Set(entries.filter(e=>e.id<594).map(e=>optionKey(e.english)));
 for(const e of generalEntries){assert.ok(!seen.has(optionKey(e.english)),e.english);seen.add(optionKey(e.english));const w=studyEntry(e.id);assert.equal(w.wordType,e.wordType);assert.equal(w.examples.length,3);assert.equal(new Set(w.examples.map(ex=>ex.en)).size,3);for(const ex of w.examples){assert.ok(ex.en.toLowerCase().includes(e.english.toLowerCase()));assert.ok(ex.ar.trim());}}
});
test('all new IDs work across every exercise mode, search, navigation and legacy-compatible backup validation',()=>{
 for(const u of generalUnits)for(const l of u.lessons){const route=normalizeRoute('lesson',u.category,l.id);assert.deepEqual(parseRoute(routeHash(route)),route);for(const id of l.entryIds){const e=studyEntry(id);assert.equal(entryLevel(id),u.level);assert.ok(searchCurriculum(e.english).lessons.some(x=>x.lesson.id===l.id));assert.ok(filterEntries({query:e.examples[0].en,category:u.category,level:u.level,state:'',favorites:false,saved:{},stateOf:()=> 'new'}).some(x=>x.id===id));
 for(const seed of [1,2,3,42])for(const mode of modes){const q=makeExercise([id],mode,seededRandom(seed));assert.ok(q,id+' '+mode);assert.equal(q.id,id);assert.ok(correct(q,q.answer));if(['choice','listening','situation'].includes(mode))assert.equal(q.options.filter(o=>correct(q,o)).length,1);if(mode==='blank')assert.equal(q.blankFocus,'target');}
 const at=Date.now(),attempt={id,at,mode:'choice',correct:true,lessonId:l.id,version:3};assert.deepEqual(validAttempts([attempt]),[attempt]);assert.deepEqual(validStudy([{id,at}]),[{id,at}]);const data={'masterbook-known':{0:true,[id]:true},'em-exercises-v1':[{id:0,at,mode:'choice',correct:true,lessonId:'verbs-0-1'},attempt],'em-study-v1':[{id:0,at},{id,at}],'em-last-lesson-v1':l.id};assert.deepEqual(parseBackup({format:'english-masterbook',schema:1,createdAt:new Date(at).toISOString(),data}).data,data);
 }}
});

 test('batch 9 preserves every previous general example and adds 90 distinct bilingual examples',()=>{const previous=Object.fromEntries(Object.entries(examples).filter(([id])=>Number(id)<678).map(([id,rows])=>[id,rows.slice(0,Number(id)<594?2:3)]));let h=2166136261;for(const c of JSON.stringify(previous))h=Math.imul(h^c.charCodeAt(0),16777619);assert.equal((h>>>0).toString(16),'de2eea46');const newRows=generalEntries.filter(x=>x.id>=678&&x.id<708);assert.equal(newRows.length,30);const bodies=newRows.flatMap(x=>studyEntry(x.id).examples.map(ex=>optionKey(ex.en)));assert.equal(bodies.length,90);assert.equal(new Set(bodies).size,90);for(const level of ['A1','A2','B1','B2','C1'])assert.equal(newRows.filter(e=>entryLevel(e.id)===level).length,6);});

test('batch 15 adds 30 distinct entries and 90 bilingual examples while preserving the entire previous example bank',()=>{const old=Object.fromEntries(Object.entries(examples).filter(([id])=>Number(id)<708));let h=2166136261;for(const c of JSON.stringify(old))h=Math.imul(h^c.charCodeAt(0),16777619);assert.equal((h>>>0).toString(16),'b0a6982b');const added=generalEntries.filter(x=>x.id>=708&&x.id<738);assert.equal(added.length,30);const seen=new Set(Object.values(old).flat().map(ex=>optionKey(ex.en)));for(const e of added)for(const ex of studyEntry(e.id).examples){const k=optionKey(ex.en);assert.ok(!seen.has(k),ex.en);seen.add(k);}for(const level of ['A1','A2','B1','B2','C1'])assert.equal(added.filter(e=>entryLevel(e.id)===level).length,6);});
