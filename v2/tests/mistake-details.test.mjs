import test from 'node:test';
import assert from 'node:assert/strict';
import {makeExercise,modes,recordedAttempt,appendAttempt,validAttempts,mistakeDetailLimit} from '../src/exercises/engine.ts';
import {exportBackup,parseBackup,restoreBackup} from '../src/backup.ts';
const now=Date.now(),legacy={id:0,mode:'choice',at:1,correct:false,lessonId:''};
function store(initial={}){const m=new Map(Object.entries(initial));return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};}
test('all seven modes capture only genuine failed submissions, preserving model and prompt',()=>{
 for(const mode of modes){const q=makeExercise([0],mode,()=>.4);assert.ok(q);const a=recordedAttempt(q,'xyz incorrect answer','',now);assert.equal(a.correct,false);assert.equal(a.detail.input,'xyz incorrect answer');assert.equal(a.detail.model,q.answer);assert.equal(a.detail.prompt,q.prompt);assert.equal(a.detail.audio,q.audio);assert.deepEqual(validAttempts([a]),[a]);assert.equal(recordedAttempt(q,q.answer,'',now).detail,undefined);}
});
test('append keeps every outcome but bounds text details without mutating older records',()=>{
 const q=makeExercise([0],'translation',()=>.4),a=recordedAttempt(q,'wrong','',now);const history=[legacy,...Array.from({length:mistakeDetailLimit},(_,i)=>({...a,at:i+2}))];const next=appendAttempt(history,a);assert.equal(next.length,history.length+1);assert.equal(next.filter(x=>x.detail).length,mistakeDetailLimit);assert.equal(next[1].detail,undefined);assert.ok(history[1].detail);assert.deepEqual(next[0],legacy);assert.equal(recordedAttempt(q,'x'.repeat(501),'',now).detail,undefined);
});
test('optional details round trip with legacy records, reject invalid fields and preserve data on invalid restore',()=>{
 const q=makeExercise([0],'translation',()=>.4),a=recordedAttempt(q,'wrong','',now),data={'em-exercises-v1':[legacy,a]},src=store({'em-exercises-v1':JSON.stringify(data['em-exercises-v1'])}),dst=store();const backup=exportBackup(src);restoreBackup(dst,backup);assert.deepEqual(exportBackup(dst).data,backup.data);
 for(const bad of [{...a,correct:true},{...a,detail:{...a.detail,schema:2}},{...a,detail:{...a.detail,input:'x'.repeat(501)}},{...a,detail:{...a.detail,extra:'x'}},{...a,detail:{...a.detail,audio:'unexpected'}}]){const broken={...backup,data:{'em-exercises-v1':[legacy,bad]}};assert.throws(()=>parseBackup(broken));assert.throws(()=>restoreBackup(dst,broken));assert.deepEqual(exportBackup(dst).data,backup.data);}
});
