import test from 'node:test';
import assert from 'node:assert/strict';
import {lessonStats,analytics,validStudy} from '../src/curriculum/progress.ts';
import {validAttempts} from '../src/exercises/engine.ts';
import {exportBackup,parseBackup,restoreBackup} from '../src/backup.ts';
import {normalizeRoute,parseRoute,routeHash} from '../src/design/navigation.ts';
import {queue,metrics,validReviews,Rating} from '../src/review.ts';
const now=new Date(),at=now.getTime()-1000;
const attempt=(correct=true)=>({id:0,mode:'choice',at,correct,lessonId:'verbs-0-1'});
function store(initial={}){const m=new Map(Object.entries(initial));return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};}
test('rounded 80 percent is not sufficient for lesson completion',()=>{const a=[...Array.from({length:79},()=>attempt()),...Array.from({length:20},()=>attempt(false))];const s=lessonStats([0],new Set([0]),new Set(),a);assert.equal(s.score,80);assert.equal(s.complete,false);});
test('future activity does not award progress or XP',()=>{const f={...attempt(),at:now.getTime()+60000};const s=analytics([{id:0,at:f.at}],[f],new Set(),new Set(),[],0,now);assert.equal(s.today,0);assert.equal(s.xp,0);assert.equal(s.completed,0);assert.equal(metrics([],[{id:0,at:f.at,grade:Rating.Good}],now).xp,0);});
test('reject invalid lesson membership and extreme future timestamps',()=>{const a=attempt();assert.deepEqual(validAttempts([a,{...a,lessonId:'invalid'},{...a,id:6},{...a,at:8640000000000000}]),[a]);assert.deepEqual(validStudy([{id:0,at:8640000000000000}]),[]);assert.deepEqual(validReviews([{id:0,at:8640000000000000,grade:3}]),[]);});
test('new user can export and restore a valid backup',()=>{const b=exportBackup(store());assert.doesNotThrow(()=>parseBackup(b));const target=store();restoreBackup(target,b);assert.equal(target.getItem('em-language'),'"ar"');});
test('corrupt local data cannot be exported as a valid backup',()=>{const a=store({'em-language':'"invalid"'});assert.throws(()=>exportBackup(a));assert.equal(a.getItem('em-language'),'"invalid"');});
test('malformed scoped routes fail safely and valid lesson links round-trip',()=>{assert.equal(normalizeRoute('lesson','invalid','verbs-0-1').tab,'home');assert.equal(parseRoute('#/review?scope=invalid').tab,'home');const r=normalizeRoute('exercise','الأفعال','verbs-0-1');assert.deepEqual(parseRoute(routeHash(r)),r);});
test('review queues never duplicate IDs',()=>{assert.deepEqual(queue([0,0,1,1],new Map(),at,10).all,[0,1]);});
