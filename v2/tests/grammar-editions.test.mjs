import test from 'node:test';
import assert from 'node:assert/strict';
import {grammarTopics,grammarTopicsV1,grammarQuestions} from '../src/grammar/content.ts';
import {grammarExtraQuestions} from '../src/grammar/extra-questions.ts';
import {grammarAttemptBank,grammarBestTotal,grammarStats,validGrammar,changeGrammar,grammarKey} from '../src/grammar/progress.ts';
import {parseBackup} from '../src/backup.ts';
import {optionKey} from '../src/exercises/distractors.ts';
const now=Date.now(),id='be';
test('240 total questions, 100 prior added, immutable prefix, unique prompts and normalized answer options',()=>{
 assert.equal(grammarTopics.reduce((n,t)=>n+t.questions.length,0),240);
 assert.equal(Object.values(grammarExtraQuestions).flat().length,100);
 for(const t of grammarTopics){
  const old=grammarTopicsV1.find(x=>x.id===t.id);
  if(old)assert.deepEqual(t.questions.slice(0,3),old.questions);else assert.deepEqual(grammarQuestions(t.id,1),t.questions);
  assert.equal(new Set(t.questions.map(q=>optionKey(q.prompt))).size,8);
  for(const q of t.questions){assert.equal(q.prompt.split('___').length,2);assert.equal(q.options.length,3);assert.equal(new Set(q.options.map(optionKey)).size,3);assert.equal(q.options.filter(o=>optionKey(o)===optionKey(q.options[q.answer])).length,1);}
 }
});
function legacy(answers,best=0,attempts=0,completedAt){return {[id]:{studied:true,answers,best,attempts,updatedAt:now,...(completedAt===undefined?{}:{completedAt})}};}
function finish(p,bank,perfect=true){const qs=grammarQuestions(id,bank);for(let i=p[id].answers.length;i<qs.length;i++)p=changeGrammar(p,id,{type:'answer',index:i,choice:perfect?qs[i].answer:(qs[i].answer+1)%3},now);return p;}
test('old partial attempts retain their original questions, answers and completion rules',()=>{
 let p=legacy([0,2]);assert.ok(validGrammar(p));assert.equal(grammarAttemptBank(p[id]),1);
 p=finish(p,1);assert.equal(p[id].answers.length,3);assert.equal(p[id].best,3);assert.equal(grammarBestTotal(id,p[id]),3);assert.equal(grammarStats(p).completed,1);assert.equal(p[id].completedAt,now);assert.ok(validGrammar(p));
});
test('legacy perfect result survives expanded retry, lower score and backup validation',()=>{
 let p=legacy([0,2,1],3,1,now-1);assert.ok(validGrammar(p));assert.equal(grammarStats(p).rows[0].best,100);
 assert.doesNotThrow(()=>parseBackup({format:'english-masterbook',schema:1,createdAt:new Date(now).toISOString(),data:{[grammarKey]:p}}));
 p=changeGrammar(p,id,{type:'retry'},now);assert.equal(grammarAttemptBank(p[id]),2);assert.equal(p[id].best,3);assert.equal(grammarBestTotal(id,p[id]),3);
 p=finish(p,2,false);assert.equal(p[id].best,3);assert.equal(grammarStats(p).completed,1);assert.equal(p[id].completedAt,now-1);assert.ok(validGrammar(p));
 p=changeGrammar(p,id,{type:'retry'},now);p=finish(p,2);assert.equal(p[id].best,8);assert.equal(grammarBestTotal(id,p[id]),8);assert.equal(p[id].attempts,3);assert.equal(p[id].completedAt,now-1);assert.ok(validGrammar(p));
});
test('no retroactive timestamp is fabricated for legacy perfect record',()=>{
 let p=legacy([0,2,1],3,1);p=changeGrammar(p,id,{type:'retry'},now);p=finish(p,2);
 assert.equal(p[id].completedAt,undefined);assert.equal(grammarStats(p).completed,1);assert.ok(validGrammar(p));
});
test('new records require all eight answers and reject unknown editions',()=>{
 let p=changeGrammar({},id,{type:'study'},now);assert.equal(grammarAttemptBank(p[id]),2);
 for(let i=0;i<3;i++)p=changeGrammar(p,id,{type:'answer',index:i,choice:grammarQuestions(id)[i].answer},now);
 assert.equal(p[id].attempts,0);assert.equal(grammarStats(p).completed,0);assert.ok(validGrammar(p));
 p=finish(p,2);assert.equal(p[id].best,8);assert.equal(grammarStats(p).completed,1);assert.ok(validGrammar(p));
 assert.ok(!validGrammar({[id]:{...p[id],bank:99}}));assert.ok(!validGrammar({[id]:{...p[id],bestBank:99}}));
});

test('batch 10 preserves all preceding general grammar question bodies and answer indices',()=>{const original=grammarTopics.filter(t=>['general-there-is','general-quantifiers','general-gerunds','general-past-habits','general-concessive'].includes(t.id));let h=2166136261;for(const c of JSON.stringify(original))h=Math.imul(h^c.charCodeAt(0),16777619);assert.equal((h>>>0).toString(16),'28dc4997');});
