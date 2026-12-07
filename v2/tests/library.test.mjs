import test from 'node:test';
import assert from 'node:assert/strict';
import {filterEntries,searchCurriculum,matches,entryLevel} from '../src/design/library.ts';
import {entries} from '../src/data.ts';
const base={query:'',category:'',level:'',state:'',favorites:false,saved:{},stateOf:id=>id===0?'established':'new'};
test('library retains archived entries and favorites',()=>{assert.equal(filterEntries(base).length,entries.length);const f=filterEntries({...base,favorites:true,saved:{0:true,100:true}});assert.deepEqual(f.map(e=>e.id).sort((a,b)=>a-b),[0,100]);});
test('filters combine category level state and saved status',()=>{const e=entries.find(e=>e.id===0);const f=filterEntries({...base,category:e.category,level:entryLevel(0),state:'established',favorites:true,saved:{0:true,1:true}});assert.deepEqual(f.map(e=>e.id),[0]);});
test('bilingual matching tolerates Arabic accents and multiple words',()=>{assert.ok(matches('الأَفعال الأساسية','الافعال الاساسية'));assert.ok(matches('Technical Support','support technical'));assert.ok(!matches('Technical Support','network'));});
test('curriculum search finds actual path titles and lesson IDs',()=>{assert.ok(searchCurriculum('Technical Support').paths.includes('الدعم الفني'));assert.ok(searchCurriculum('verbs-0-1').lessons.some(x=>x.lesson.id==='verbs-0-1'));assert.deepEqual(searchCurriculum(''),{paths:[],lessons:[]});});

test('cached curriculum search preserves bilingual matching, ordering and fresh result arrays',()=>{const first=searchCurriculum('الافعال');const ids=first.lessons.map(x=>x.lesson.id);assert.ok(ids.length>0);first.paths.length=0;first.lessons.length=0;assert.deepEqual(searchCurriculum('الأَفعال').lessons.map(x=>x.lesson.id),ids);assert.ok(searchCurriculum('Technical Support').paths.includes('الدعم الفني'));assert.deepEqual(searchCurriculum('zzzz-no-such-lesson'),{paths:[],lessons:[]});});
