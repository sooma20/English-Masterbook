import test from 'node:test';
import assert from 'node:assert/strict';
import {exportBackup,parseBackup,restoreBackup} from '../src/backup.ts';
function store(initial={}){const m=new Map(Object.entries(initial));return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}}
const wrap=data=>({format:'english-masterbook',schema:1,createdAt:new Date().toISOString(),data});
test('round trip preserves progress and unrelated browser data',()=>{const a=store({'masterbook-known':'{"0":true}','em-goals-v1':'{"daily":20,"weekly":70}','em-reviews-v1':'[{"id":0,"at":1700000000000,"grade":3}]'});const b=store({'other':'keep','em-study-v1':'[]'});restoreBackup(b,JSON.parse(JSON.stringify(exportBackup(a))));assert.deepEqual(exportBackup(b).data,exportBackup(a).data);assert.equal(b.getItem('other'),'keep');assert.equal(b.getItem('em-study-v1'),null);});
test('reject unknown schema, keys and invalid records',()=>{for(const v of [{...wrap({'em-language':'ar'}),schema:2},wrap({'unknown':true}),wrap({'em-goals-v1':{daily:0,weekly:50}}),wrap({'masterbook-known':{'999':true}}),wrap({'em-reviews-v1':[{id:0,at:1,grade:9}]}),wrap({'em-lesson-positions-v1':{'verbs-0-1':99}}),wrap({})])assert.throws(()=>parseBackup(v));});
test('invalid restore does not mutate storage',()=>{const a=store({'em-language':'"ar"'});assert.throws(()=>restoreBackup(a,wrap({'em-language':'bad'})));assert.equal(a.getItem('em-language'),'"ar"');});
test('write failure rolls back previous data',()=>{const a=store({'em-language':'"ar"','masterbook-known':'{"0":true}'});const set=a.setItem;let fail=true;a.setItem=(k,v)=>{if(k==='em-language'&&fail){fail=false;throw Error('quota');}set(k,v)};assert.throws(()=>restoreBackup(a,wrap({'em-language':'en','masterbook-known':{'1':true}})));assert.equal(a.getItem('masterbook-known'),'{"0":true}');assert.equal(a.getItem('em-language'),'"ar"');});
test('archived vocabulary favorites remain portable',()=>{assert.doesNotThrow(()=>parseBackup(wrap({'masterbook-known':{'100':true}})));});

test('theme preference is validated and portable',()=>{const a=store({'em-theme-v1':'"dark"'});const b=store();restoreBackup(b,exportBackup(a));assert.equal(b.getItem('em-theme-v1'),'"dark"');assert.throws(()=>parseBackup(wrap({'em-theme-v1':'invalid'})));});
