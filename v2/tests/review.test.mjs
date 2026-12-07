import test from 'node:test';
import assert from 'node:assert/strict';
import {Rating,validReviews,cardsFrom,queue,localDay,streak,metrics,level} from '../src/review.ts';
const at=Date.UTC(2026,10,1,12);
test('new and due queues are disjoint and due comes first',()=>{const cards=cardsFrom([{id:1,at,grade:Rating.Good}]);const q=queue([0,1,2],cards,cards.get(1).due.getTime(),1);assert.deepEqual(q.all,[1,0]);assert.deepEqual(q.due,[1])});
test('four grades generate finite future schedules',()=>{for(const grade of [Rating.Again,Rating.Hard,Rating.Good,Rating.Easy]){const c=cardsFrom([{id:0,at,grade}]).get(0);assert.ok(c.due.getTime()>at);assert.equal(c.reps,1)}});
test('invalid reviews are ignored and order normalized',()=>{assert.deepEqual(validReviews([{id:0,at:at+1,grade:3},{id:0,at,grade:1},{id:1,at,grade:9}]).map(x=>x.at),[at,at+1])});
test('replay deterministic',()=>{const a=[{id:1,at,grade:Rating.Good},{id:1,at:at+86400000*10,grade:Rating.Hard}];assert.deepEqual(cardsFrom(a),cardsFrom(a))});
test('old flags do not count as mastery',()=>assert.equal(level(undefined),'new'));
test('XP deduplicates card practice across old and new history',()=>{const d=new Date(at);const old=[{id:0,day:localDay(d),correct:true,kind:'card'},{id:0,day:localDay(d),correct:true,kind:'quiz'}];const review=[{id:0,at,grade:Rating.Good},{id:0,at,grade:Rating.Easy}];assert.deepEqual(metrics(old,review,d),{xp:15,accuracy:100,today:1,streak:1})});
test('streak allows yesterday and breaks on missing day',()=>{const d=new Date(2026,10,3,12);assert.equal(streak(['2026-11-01','2026-11-02'],d),2);assert.equal(streak(['2026-11-01'],d),0)});
test('empty metrics do not invent accuracy',()=>assert.equal(metrics([],[]).accuracy,null));

test('metrics retain historical XP, local reward day and future exclusion at midnight',()=>{
 const now=new Date('2026-12-06T21:00:00Z'),zone='Asia/Riyadh',stamp=now.getTime();
 const old=[{id:0,day:'2026-12-06',kind:'card',correct:true},{id:0,day:'2026-12-07',kind:'quiz',correct:true},{id:2,day:'2026-12-08',kind:'quiz',correct:true}];
 const log=[{id:0,at:stamp-1,grade:Rating.Good},{id:0,at:stamp,grade:Rating.Good},{id:1,at:stamp,grade:Rating.Again},{id:2,at:stamp+1,grade:Rating.Good}];
 assert.deepEqual(metrics(old,log,now,zone),{xp:20,accuracy:100,today:2,streak:2});
});
