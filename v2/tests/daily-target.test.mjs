import test from 'node:test';
import assert from 'node:assert/strict';
import {dailyPracticeTarget} from '../src/adaptive/daily-target.ts';
const day=86400000,now=10*day,from=now-day/2,a=(id,mode,at,correct=false)=>({id,mode,at,correct,lessonId:''});
test('repeated unresolved mistakes select exact word and mode; future and expired attempts ignored',()=>{
 const raw=[a(0,'translation',now-100),a(0,'translation',now-50),a(1,'translation',now+1),a(1,'translation',now+2),a(2,'choice',now-8*day),a(2,'choice',now-8*day),a(100,'choice',now),a(100,'choice',now)];
 assert.deepEqual(dailyPracticeTarget(raw,now,from,null,'A1'),{id:0,mode:'translation',lesson:'verbs-0-1'});
 assert.equal(dailyPracticeTarget(raw,now,from,'listening','A1'),null);
 assert.equal(dailyPracticeTarget(raw,now,from,'reading','A1'),null);
});
test('single errors, latest correct and any correct answer today do not trigger repeated-target assignment',()=>{
 const x=[a(0,'dictation',now-100),a(0,'dictation',now-50)];
 assert.equal(dailyPracticeTarget(x.slice(0,1),now,from,null,'A1'),null);
 assert.equal(dailyPracticeTarget([...x,a(0,'dictation',now,true)],now,from,null,'A1'),null);
 assert.equal(dailyPracticeTarget([a(0,'dictation',now-200,true),...x],now,from,null,'A1'),null);
 assert.equal(dailyPracticeTarget(x,now,from,'listening','A1').mode,'dictation');
});
