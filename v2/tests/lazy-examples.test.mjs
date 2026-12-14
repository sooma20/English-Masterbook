import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {examples,studyEntry,hasExamples} from '../src/curriculum/examples.ts';
import {entries} from '../src/data.ts';
import {filterEntries} from '../src/design/library.ts';
test('all original example pairs preserve their exact released text and order',()=>{
 const original=Object.fromEntries(Object.entries(examples).filter(([id])=>Number(id)<546).map(([id,rows])=>[id,rows.slice(0,2)]));
 assert.equal(Object.keys(original).length,466);assert.equal(Object.values(original).flat().length,932);assert.equal(Object.keys(examples).length,658);
 let h=2166136261;for(const c of JSON.stringify(original))h=Math.imul(h^c.charCodeAt(0),16777619);
 assert.equal((h>>>0).toString(16),'9d5ddac8');
 for(const e of entries){assert.equal(hasExamples(e.id),!!examples[e.id]);assert.deepEqual(studyEntry(e.id).examples,examples[e.id]??[]);}
 assert.ok(filterEntries({query:'Please check the connection',category:'',level:'',state:'',favorites:false,saved:{},stateOf:()=> 'new'}).some(e=>e.id===0));
});
test('cold startup validates historical data without examples and loads the complete bank only on demand',()=>{
 const script=`import assert from 'node:assert/strict';
 import {examples,studyEntry,hasExamples,loadExamples,examplesReady} from './src/curriculum/examples.ts';
 import {validAttempts} from './src/exercises/engine.ts';
 import {dailyWord} from './src/design/home.ts';
 import {parseBackup} from './src/backup.ts';
 assert.equal(examplesReady(),false);assert.equal(Object.keys(examples).length,0);
 assert.ok(dailyWord());assert.equal(studyEntry(0).english,'Check');assert.ok(hasExamples(0));assert.throws(()=>studyEntry(0).examples,/not been loaded/);
 const attempt={id:0,mode:'blank',correct:true,at:1,lessonId:'verbs-0-1',version:1};
 assert.deepEqual(validAttempts([attempt]),[attempt]);
 assert.deepEqual(parseBackup({format:'english-masterbook',schema:1,createdAt:new Date().toISOString(),data:{'em-exercises-v1':[attempt]}}).data['em-exercises-v1'],[attempt]);
 assert.equal(examplesReady(),false);
 const a=loadExamples(),b=loadExamples();assert.equal(a,b);await a;
 assert.equal(examplesReady(),true);assert.equal(Object.keys(examples).length,658);assert.equal(studyEntry(0).examples[0].en,'Please check the connection.');
 `;
 const run=spawnSync(process.execPath,['--experimental-strip-types','--input-type=module','-e',script],{encoding:'utf8',timeout:30000});
 assert.equal(run.status,0,run.stdout+'\n'+run.stderr);
});

test('batch 13 adds thirty searchable bilingual examples without changing any prior example text or order',()=>{const old=Object.fromEntries(Object.entries(examples).filter(([id])=>Number(id)<708).map(([id,rows])=>[id,rows.slice(0,Number(id)<594?2:3)]));let h=2166136261;for(const c of JSON.stringify(old))h=Math.imul(h^c.charCodeAt(0),16777619);assert.equal((h>>>0).toString(16),'fcf80e0');const added=Object.entries(examples).filter(([id,rows])=>Number(id)<594&&rows.length===3);assert.deepEqual(added.map(([id])=>Number(id)),Array.from({length:30},(_,i)=>i));const seen=new Set(Object.values(old).flat().map(ex=>ex.en.toLowerCase()));for(const [id,rows] of added){const ex=rows[2];assert.ok(ex.en.toLowerCase().includes(studyEntry(Number(id)).english.toLowerCase()));assert.ok(ex.ar.trim());assert.ok(!seen.has(ex.en.toLowerCase()));seen.add(ex.en.toLowerCase());assert.ok(filterEntries({query:ex.en,category:'',level:'',state:'',favorites:false,saved:{},stateOf:()=> 'new'}).some(e=>e.id===Number(id)));}});
