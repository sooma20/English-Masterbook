import test from 'node:test';
import assert from 'node:assert/strict';
import {DataStore,transactionKey} from '../src/storage.ts';
import {keys,parseBackup} from '../src/backup.ts';
import {metrics,cardsFrom,queue,newReviewsToday,Rating} from '../src/review.ts';
import {analytics} from '../src/curriculum/progress.ts';
const make=(initial={})=>{const data=new Map(Object.entries(initial));return {data,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};};
const initial={'em-language':'"en"','em-rate':'1','masterbook-known':'{"0":true}',other:'keep'};
const code=c=>e=>e.code===c;
test('stale reader cannot export a misleading snapshot',()=>{const s=make(initial),a=new DataStore(s,true),b=new DataStore(s,false);a.write('em-rate',.7);assert.throws(()=>b.export(),code('conflict'));assert.equal(new DataStore(s,false).export().data['em-rate'],.7);});
test('batch fault at every changed key restores old values and never touches unrelated keys',()=>{for(const target of ['em-language','em-rate','masterbook-known']){const s=make(initial),d=new DataStore(s,true),set=s.setItem;let fail=true;s.setItem=(k,v)=>{if(k===target&&fail){fail=false;throw Error('full');}set(k,v);};assert.throws(()=>d.writeBatch({'em-language':'ar','em-rate':.7,'masterbook-known':{'1':true}}));assert.deepEqual(Object.fromEntries(s.data),initial);assert.equal(s.getItem(transactionKey),null);}});
test('persistent write failure leaves durable recovery journal; reader refuses export and writer rolls back after restart',()=>{const s=make(initial),d=new DataStore(s,true),set=s.setItem;let broken=false;s.setItem=(k,v)=>{if(k==='em-rate')broken=true;if(broken)throw Error('full');set(k,v);};assert.throws(()=>d.writeBatch({'em-language':'ar','em-rate':.7}),code('pending'));assert.ok(s.getItem(transactionKey));assert.throws(()=>d.write('em-rate',.7),code('pending'));const reader=new DataStore(s,false);assert.equal(reader.read('em-language','?'),'en');assert.throws(()=>reader.export(),code('pending'));s.setItem=set;const recovered=new DataStore(s,true);assert.equal(recovered.read('em-language','?'),'en');assert.deepEqual(Object.fromEntries(s.data),initial);});
test('interrupted restore with missing prior key rolls back without exposing partial data',()=>{const s=make(initial);s.setItem(transactionKey,JSON.stringify({version:1,before:{'em-theme-v1':null,'em-rate':'1'},after:{'em-theme-v1':'"dark"','em-rate':'0.7'}}));s.setItem('em-theme-v1','"dark"');const r=new DataStore(s,false);assert.equal(r.read('em-theme-v1','system'),'system');assert.throws(()=>r.export(),code('pending'));new DataStore(s,true);assert.deepEqual(Object.fromEntries(s.data),initial);});
test('clock rollback preserves structurally valid timestamps but future review is not scheduled',()=>{const at=Date.now()+2*86400000,e={id:0,at,grade:Rating.Good};const s=make({'em-reviews-v1':JSON.stringify([e])});assert.deepEqual(new DataStore(s,true).read('em-reviews-v1',[]),[e]);assert.equal(cardsFrom([e],at-1).size,0);assert.equal(cardsFrom([e],at).size,1);});
test('reward calendar stays stable across host time zones',()=>{const at=Date.UTC(2026,10,30,20,50),later=at+20*60000,events=[{id:0,at,grade:3},{id:0,at:later,grade:3}],attempts=events.map(e=>({id:e.id,at:e.at,mode:'choice',correct:true,lessonId:''})),now=new Date(later+1),old=process.env.TZ;try{for(const tz of ['UTC','Asia/Riyadh','America/New_York','Pacific/Auckland']){process.env.TZ=tz;assert.equal(metrics([],events,now,'Asia/Riyadh').xp,10);assert.equal(analytics([],attempts,new Set(),new Set(),[],0,now,'Asia/Riyadh').xp,10);}}finally{if(old===undefined)delete process.env.TZ;else process.env.TZ=old;}});
test('schema one backups preserve reward calendar and reject invalid zones',()=>{const b={format:'english-masterbook',schema:1,createdAt:new Date().toISOString(),data:{'em-calendar-zone-v1':'Asia/Riyadh'}};assert.equal(parseBackup(b).data['em-calendar-zone-v1'],'Asia/Riyadh');assert.throws(()=>parseBackup({...b,data:{'em-calendar-zone-v1':'bad zone'}}));});
test('50 isolated backup and restore cycles preserve keys and data',()=>{const s=make(initial),d=new DataStore(s,true),b=d.export();for(let i=0;i<50;i++){d.write('em-rate',.7);d.restore(b);assert.deepEqual(d.export().data,b.data);assert.equal(s.getItem(transactionKey),null);assert.equal(s.getItem('other'),'keep');}});

test('backup consistency warning preserves historical award without pretending source exists',async()=>{const {backupConsistencyWarnings}=await import('../src/backup.ts'),b=parseBackup({format:'english-masterbook',schema:1,createdAt:new Date().toISOString(),data:{'em-learning-activity-v1':{events:[{kind:'grammar',id:'be',day:'2026-01-01',done:true}],reading:[]}}});assert.deepEqual(backupConsistencyWarnings(b),['grammar:be']);assert.equal(b.data['em-learning-activity-v1'].events[0].done,true);});

test('future same-day reviews do not consume the new-card allowance or affect mastery and XP',()=>{
 const now=Date.UTC(2026,11,2,9),zone='Asia/Riyadh',past=now-60000,future=now+60000;
 const event=(id,at)=>({id,at,grade:Rating.Good});
 const log=[event(0,past),event(0,future),event(1,future),event(2,past-86400000),event(2,past)];
 const s=make({'em-reviews-v1':JSON.stringify(log)}),stored=new DataStore(s,true).read('em-reviews-v1',[]);
 assert.deepEqual(stored,log);assert.equal(newReviewsToday(stored,now,zone),1);
 assert.equal(cardsFrom(stored,now).has(1),false);
 assert.equal(queue(Array.from({length:20},(_,i)=>i),cardsFrom(stored,now),now,10-newReviewsToday(stored,now,zone)).fresh.length,9);
 assert.equal(metrics([],stored,new Date(now),zone).xp,15);
 assert.equal(newReviewsToday(stored,future,zone),2);
 assert.equal(cardsFrom(stored,future).has(1),true);
 assert.deepEqual(JSON.parse(s.getItem('em-reviews-v1')),log);
});
test('stored review and study data survive plus/minus 48h and DST with unchanged raw values',()=>{
 const at=Date.UTC(2026,10,1,5,30),events=[{id:0,at,grade:Rating.Good},{id:0,at:at+3600000,grade:Rating.Good}],study=[{id:0,at}];
 const initial={'em-reviews-v1':JSON.stringify(events),'em-study-v1':JSON.stringify(study),'em-calendar-zone-v1':'"America/New_York"'};
 const s=make(initial);
 for(const now of [at-172800000,at,at+172800000]){
  const d=new DataStore(s,true);assert.deepEqual(d.read('em-reviews-v1',[]),events);assert.deepEqual(d.read('em-study-v1',[]),study);assert.equal(cardsFrom(events,now).size,now<at?0:1);assert.equal(metrics([],events,new Date(now),'America/New_York').xp,now<at?0:5);
 }
 assert.deepEqual(Object.fromEntries(s.data),initial);
});
test('zone-aware backups preserve reward days across DST and restore to a different host timezone',()=>{
 const zone='America/New_York',at=Date.UTC(2026,10,1,5,30),events=[{id:0,at,grade:Rating.Good},{id:0,at:at+3600000,grade:Rating.Good}],now=at+86400000;
 const source=new DataStore(make({'em-reviews-v1':JSON.stringify(events),'em-calendar-zone-v1':JSON.stringify(zone)}),true),backup=source.export(),old=process.env.TZ;
 try{for(const tz of ['Asia/Riyadh','Pacific/Auckland','UTC']){process.env.TZ=tz;const dest=new DataStore(make(),true);dest.restore(backup);const restored=dest.export().data;assert.equal(restored['em-calendar-zone-v1'],zone);assert.deepEqual(restored['em-reviews-v1'],events);assert.equal(metrics([],restored['em-reviews-v1'],new Date(now),restored['em-calendar-zone-v1']).xp,5);}}finally{if(old===undefined)delete process.env.TZ;else process.env.TZ=old;}
});

test('legacy zone-less restore preserves an established reward calendar and explicit backup zones take precedence',()=>{
 const zone='America/New_York',at=Date.UTC(2026,10,1,5,30),events=[{id:0,at,grade:Rating.Good}],s=make({'em-calendar-zone-v1':JSON.stringify(zone)}),d=new DataStore(s,true);
 const legacy={format:'english-masterbook',schema:1,createdAt:new Date(at).toISOString(),data:{'em-reviews-v1':events}};
 d.restore(legacy);assert.equal(d.export().data['em-calendar-zone-v1'],zone);assert.deepEqual(d.export().data['em-reviews-v1'],events);assert.equal(legacy.data['em-calendar-zone-v1'],undefined);
 d.restore({...legacy,data:{...legacy.data,'em-calendar-zone-v1':'Asia/Riyadh'}});assert.equal(d.export().data['em-calendar-zone-v1'],'Asia/Riyadh');
});
