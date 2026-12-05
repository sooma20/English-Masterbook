import test from 'node:test';
import assert from 'node:assert/strict';
import {units} from '../src/curriculum/catalog.ts';
import {studyEntry} from '../src/curriculum/examples.ts';
import {makeExercise,correct,validAttempts} from '../src/exercises/engine.ts';
import {seededRandom} from '../src/exercises/distractors.ts';
import {makeBlank,scrambledWords,writtenKey,compareWords,targetForms} from '../src/exercises/written.ts';
test('cloze prefers the curriculum word, inflection or phrase and keeps the original sentence',()=>{
 const target={english:'check',wordType:'Verb',examples:[{en:'She checks the connection.',ar:'تفحص الاتصال.'},{en:'Please open the file.',ar:'افتح الملف.'}]};
 const q=makeBlank(target,seededRandom(4));assert.equal(q.blankFocus,'target');assert.equal(q.answer,'checks');assert.equal(q.prompt,'She ____ the connection.');
 assert.ok(targetForms('find','Verb').has('found'));
 const phrase=makeBlank({english:'root cause',wordType:'Noun phrase',examples:[{en:'Find the root cause.',ar:'حدد السبب الجذري.'}]},()=>0);
 assert.equal(phrase.answer,'root cause');assert.equal(phrase.prompt,'Find the ____.');
 const fallback=makeBlank({english:'repair',wordType:'Verb',examples:[{en:'Please fix the screen.',ar:'أصلح الشاشة.'}]},()=>0);
 assert.equal(fallback.blankFocus,'context');assert.equal(fallback.answer,'fix');
 assert.equal(makeBlank({english:'repair',wordType:'Verb',examples:[{en:'I am here.',ar:'أنا هنا.'}]},()=>0),undefined);
});
test('all active entries support cloze, dictation and order without changing their source examples',()=>{
 for(const id of new Set(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds)))){
  const e=studyEntry(id);
  for(const mode of ['blank','dictation','order']){
   const q=makeExercise([id],mode,seededRandom(id));assert.ok(q,id+' '+mode);assert.equal(q.id,id);assert.equal(q.version,3);assert.ok(correct(q,q.answer));
   if(mode==='blank'){assert.ok(e.examples.some(ex=>ex.en===q.prompt.replace('____',q.answer)));assert.equal(q.prompt.split('____').length,2);}
   if(mode==='dictation'){assert.equal(q.prompt,'');assert.equal(q.hint,undefined);assert.deepEqual(q.options,[]);assert.equal(q.audio,q.answer);}
   if(mode==='order'){assert.deepEqual([...q.options].sort(),q.answer.split(/\s+/).sort());assert.notEqual(writtenKey(q.options.join(' ')),writtenKey(q.answer));}
  }
 }
});
test('sentence scramble retains duplicate tokens and avoids an already solved sentence',()=>{
 const sentence='We know we can.';const words=scrambledWords(sentence,()=>0.9999);
 assert.deepEqual([...words].sort(),sentence.split(' ').sort());assert.notEqual(writtenKey(words.join(' ')),writtenKey(sentence));
 assert.equal(scrambledWords('Go go',()=>.5),undefined);
});
test('dictation ignores case and sentence punctuation, but not words, negation, decimals or contractions',()=>{
 const q={mode:'dictation',answer:"Don't restart the device."};
 assert.ok(correct(q,'DON’T restart the device!'));assert.ok(!correct(q,'Do restart the device'));assert.ok(!correct(q,'Do not restart the device'));
 assert.ok(!correct({mode:'dictation',answer:'It costs 1.5 dollars.'},'It costs 15 dollars'));
 assert.ok(!correct({mode:'dictation',answer:'Re-enter the code.'},'Reenter the code.'));
 assert.equal(writtenKey('check,please'),'check please');
 assert.deepEqual(compareWords('Please check the device','Please the device'),[{kind:'match',expected:'please',actual:'please'},{kind:'missing',expected:'check'},{kind:'match',expected:'the',actual:'the'},{kind:'match',expected:'device',actual:'device'}]);
 assert.ok(compareWords('Check the file','Check the wrong file').some(d=>d.kind==='extra'&&d.actual==='wrong'));
 assert.ok(compareWords('Check the file','Check the folder').some(d=>d.kind==='replace'&&d.expected==='file'&&d.actual==='folder'));
});
test('attempt version 3 is accepted without rewriting historical versions',()=>{
 const a={id:0,mode:'blank',at:1,correct:true,lessonId:'verbs-0-1'};
 const items=[a,...[1,2,3].map(version=>({...a,version}))];
 assert.deepEqual(validAttempts([...items,{...a,version:4}]),items);
});
