import test from 'node:test';
import assert from 'node:assert/strict';
import {dailyWord,resumeLesson,validLastLesson,nextLesson} from '../src/design/home.ts';
import {units} from '../src/curriculum/catalog.ts';
import {parseBackup} from '../src/backup.ts';
test('word of the day is stable within a local day and changes next day',()=>{const a=dailyWord(new Date(2026,11,1,1)),b=dailyWord(new Date(2026,11,1,23)),c=dailyWord(new Date(2026,11,2,1));assert.ok(a&&b&&c);assert.equal(a.id,b.id);assert.notEqual(a.id,c.id);assert.ok(a.examples.length);assert.notEqual(a.wordType,'Sentence');assert.ok(units.some(u=>u.lessons.some(l=>l.entryIds.includes(a.id))));});
test('resume retains exact saved position and rejects unknown lessons',()=>{const l=units[0].lessons[0];assert.equal(resumeLesson(l.id,{[l.id]:2}).position,2);assert.equal(resumeLesson(l.id,{[l.id]:999}).position,0);assert.equal(resumeLesson('unknown',{}),undefined);assert.equal(validLastLesson(null),false);});
test('last lesson is included in validated backup schema',()=>{const l=units[0].lessons[0],b={format:'english-masterbook',schema:1,createdAt:new Date().toISOString(),data:{'em-last-lesson-v1':l.id}};assert.equal(parseBackup(b).data['em-last-lesson-v1'],l.id);assert.throws(()=>parseBackup({...b,data:{'em-last-lesson-v1':'unknown'}}));});

test('next lesson resumes incomplete saved position and advances after completion',()=>{
 const first=nextLesson('',{},[]);assert.ok(first);assert.equal(first.unit.level,'A1');
 const l=first.lesson;assert.equal(nextLesson(l.id,{[l.id]:1},[]).lesson.id,l.id);
 const next=nextLesson(l.id,{},[{id:l.id,complete:true}]);assert.ok(next);assert.notEqual(next.lesson.id,l.id);
 const all=units.flatMap(u=>u.lessons.map(x=>({id:x.id,complete:true})));assert.equal(nextLesson(l.id,{},all),undefined);
 assert.equal(nextLesson('unknown',{},[]).lesson.id,l.id);
});

test('path continuation never leaves the requested path and returns no lesson when completed',()=>{
 const scope='مقابلات العمل',p=units.filter(u=>u.category===scope).flatMap(u=>u.lessons);
 const first=nextLesson(units[0].lessons[0].id,{},[],scope);assert.equal(first.lesson.id,p[0].id);
 assert.equal(nextLesson(p[0].id,{[p[0].id]:2},[],scope).position,2);
 assert.equal(nextLesson(p[0].id,{},[{id:p[0].id,complete:true}],scope).lesson.id,p[1].id);
 assert.equal(nextLesson('',{},p.map(l=>({id:l.id,complete:true})),scope),undefined);
});
