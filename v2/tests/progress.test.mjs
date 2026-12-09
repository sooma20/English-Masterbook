import test from 'node:test';
import assert from 'node:assert/strict';
import {analytics,lessonStats,validStudy,validGoals,accuracy} from '../src/curriculum/progress.ts';
const at=new Date(2026,11,1,12).getTime();
const attempt=(id,correct=true)=>({id,correct,at,mode:'choice',lessonId:''});
test('completion requires study and correct coverage of every entry',()=>{assert.equal(lessonStats([0,1],new Set([0,1]),new Set(),[attempt(0)]).complete,false);assert.equal(lessonStats([0,1],new Set([0,1]),new Set(),[attempt(0),attempt(1)]).complete,true);assert.equal(lessonStats([0,1],new Set([0]),new Set(),[attempt(0),attempt(1)]).complete,false);});
test('accuracy below 80 prevents completion',()=>{assert.equal(lessonStats([0],new Set([0]),new Set([0]),[attempt(0),attempt(0,false)]).complete,false);});
test('legacy XP preserved and repeated correct attempts earn one daily bonus',()=>{const a=analytics([],[attempt(0),attempt(0)],new Set(),new Set(),[],120,new Date(at));assert.equal(a.xp,125);assert.equal(a.today,1);assert.equal(a.week,1);assert.equal(a.level,2);assert.equal(a.days.length,28);});
test('empty history has no false accuracy or completion',()=>{const a=analytics([],[],new Set(),new Set(),[],0,new Date(at));assert.equal(a.accuracy,null);assert.equal(a.completed,0);assert.equal(a.achievements.some(x=>x.earned),false);});
test('goals and study events validate persisted data',()=>{assert.deepEqual(validGoals({daily:-1,weekly:70}),{daily:10,weekly:70});assert.deepEqual(validStudy([{id:0,at},{id:100,at},{id:0,at:-1},null]),[{id:0,at}]);});

import {units} from '../src/curriculum/catalog.ts';
import {modes} from '../src/exercises/engine.ts';
import {rewardDay,shiftDay} from '../src/calendar.ts';
const active=new Set(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds)));
function referenceAnalytics(study,attempts,reviewed,stable,activity,legacyXP,now=new Date(),zone){
 const studied=new Set([...reviewed,...study.filter(e=>e.at<=now.getTime()).map(e=>e.id)]);
 const valid=attempts.filter(a=>active.has(a.id)&&a.at<=now.getTime());
 const byEntry=new Map();for(const a of valid){const list=byEntry.get(a.id);if(list)list.push(a);else byEntry.set(a.id,[a]);}
 const lessons=units.flatMap(u=>u.lessons.map(l=>({...lessonStats(l.entryIds,studied,stable,l.entryIds.flatMap(id=>byEntry.get(id)??[])),id:l.id,category:u.category,unit:u.id,ar:u.ar,en:u.en})));
 const today=rewardDay(now,zone),byDay=new Map();const add=(e,key)=>{if(!active.has(e.id)||key>today)return;let group=byDay.get(key);if(!group){group=new Set();byDay.set(key,group);}group.add(e.id);};
 for(const e of [...study,...valid])if(e.at<=now.getTime())add(e,rewardDay(new Date(e.at),zone));for(const e of activity)if(e.legacyDay||e.at<=now.getTime())add(e,e.legacyDay??rewardDay(new Date(e.at),zone));
 const days=Array.from({length:28},(_,i)=>{const day=shiftDay(today,-27+i);return {day,count:byDay.get(day)?.size??0}});
 const week=new Set(days.slice(-7).flatMap(d=>[...(byDay.get(d.day)??[])])).size;
 const bonus=new Set(valid.filter(a=>a.correct).map(a=>a.id+':'+a.mode+':'+rewardDay(new Date(a.at),zone))).size*5;
 const completed=lessons.filter(l=>l.complete).length;
 const xp=legacyXP+bonus;
 return {lessons,completed,xp,level:1+Math.floor(xp/100),days,week,today:days[27].count,accuracy:accuracy(valid),modes:modes.map(mode=>({mode,total:valid.filter(a=>a.mode===mode).length,score:accuracy(valid.filter(a=>a.mode===mode))})),recommendations:lessons.filter(l=>!l.complete).sort((a,b)=>(a.score??101)-(b.score??101)||b.covered-a.covered).slice(0,5),achievements:[{id:'first',earned:studied.size>0},{id:'lesson',earned:completed>0},{id:'ten',earned:completed>=10},{id:'practice',earned:valid.length>=50},{id:'accuracy',earned:valid.length>=20&&valid.filter(a=>a.correct).length*5>=valid.length*4},{id:'xp',earned:xp>=500},{id:'week',earned:days.slice(-7).every(d=>d.count>0)}]};
}

test('single-pass analytics exactly preserves released results for mixed histories and reward zones',()=>{
 const n=Date.UTC(2026,10,1,9,30),day=86400000,ids=[...active],attempts=Array.from({length:1800},(_,i)=>({id:i%17===0?100:ids[i%ids.length],at:n-(i%40)*day+(i%5)*3600000,correct:i%7!==0,mode:modes[i%7],lessonId:''}));
 const study=ids.slice(0,90).map((id,i)=>({id,at:n-(i%31)*day}));
 const activity=[{id:0,at:n+1},{id:1,at:n+1,legacyDay:'2026-10-30'},{id:2,at:n-2*day}];
 const reviewed=new Set(ids.slice(0,40)),stable=new Set(ids.slice(5,20));
 for(const zone of [undefined,'Asia/Riyadh','America/Los_Angeles','Europe/London']){
  const args=[study,attempts,reviewed,stable,activity,120,new Date(n),zone];
  assert.deepEqual(analytics(...args),referenceAnalytics(...args));
 }
});
