import test from 'node:test';
import assert from 'node:assert/strict';
import {independentKey,validIndependent,addIndependent,independentEvidence,latestIndependent} from '../src/skills/progress.ts';
import {independentReading,independentListening,independentWriting} from '../src/skills/independent-content.ts';
import {DataStore} from '../src/storage.ts';
import {parseBackup} from '../src/backup.ts';
const at=Date.now(),r=independentReading[0],l=independentListening[0];
const wrap=data=>({format:'english-masterbook',schema:1,createdAt:new Date(at).toISOString(),data});
test('independent comprehension attempts preserve genuine choices and evidence without writing scores',()=>{
 let p=[];
 for(const q of [...independentReading,...independentListening])p=addIndependent(p,{id:q.id,choice:q.answer,at});
 assert.equal(p.length,40);assert.ok(validIndependent(p));assert.equal(independentEvidence(p,at).filter(x=>x.correct).length,40);
 const wrong={id:r.id,choice:(r.answer+1)%3,at:at+1};const next=addIndependent(p,wrong);
 assert.equal(p.length,40);assert.equal(next.length,41);assert.equal(latestIndependent(next,r.id).choice,wrong.choice);
 assert.equal(independentEvidence(next,at+1).at(-1).correct,false);assert.equal(independentEvidence(next,at).length,40);
 assert.equal(addIndependent(next,wrong),next);
 for(const a of [{id:independentWriting[0].id,choice:0,at},{id:l.id,choice:3,at},{id:r.id,choice:0,at:-1},{id:'v5-word-594',choice:0,at},{id:r.id,choice:0,at,correct:true}]){assert.equal(validIndependent([a]),false);assert.equal(addIndependent(next,a),next);}
 assert.equal(validIndependent([wrong,wrong]),false);
});
test('new storage key survives export, reload, restore and read-only protection; legacy backups remain accepted',()=>{
 const map=new Map([['em-language','"en"']]);const store={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
 const d=new DataStore(store,true),p=[{id:r.id,choice:r.answer,at},{id:l.id,choice:l.answer,at}];
 assert.deepEqual(d.read(independentKey,[]),[]);d.write(independentKey,p);
 const exported=d.export();assert.deepEqual(exported.data[independentKey],p);
 assert.deepEqual(new DataStore(store,true).read(independentKey,[]),p);
 assert.throws(()=>new DataStore(store,false).write(independentKey,[]));
 assert.throws(()=>d.restore(wrap({[independentKey]:[{id:r.id,choice:9,at}]})));
 assert.deepEqual(d.read(independentKey,[]),p);
 const old=parseBackup(wrap({'em-language':'ar'}));assert.equal(old.data[independentKey],undefined);
 d.restore(old);assert.deepEqual(d.read(independentKey,[]),[]);d.restore(exported);assert.deepEqual(d.read(independentKey,[]),p);
});
