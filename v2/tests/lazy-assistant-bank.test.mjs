import test from 'node:test';
import assert from 'node:assert/strict';
import data from '../src/assistant/questions.json' with {type:'json'};
import {practiceV1} from '../src/assistant/bank-v1.ts';
import {practiceV2} from '../src/assistant/bank-v2.ts';
import {practiceById as full,practiceQuestions} from '../src/assistant/practice.ts';
import {practiceById as metadata,currentPractice} from '../src/assistant/practice-index.ts';
import {readFile} from 'node:fs/promises';
test('deduplicated JSON preserves every released question and metadata used by scoring',()=>{
 assert.equal(practiceV1.length,536);assert.equal(practiceV2.length,596);
 assert.equal(data.bodies.length,620);assert.equal(data.editions.flat().length,1132);
 assert.equal(metadata.size,full.size);assert.equal(practiceQuestions.length,1728);
 for(const q of practiceQuestions){
  const m=metadata.get(q.id);assert.ok(m,q.id);
  assert.equal(m.answer,q.answer);assert.equal(m.optionCount,q.options.length);
  for(const key of ['skill','level','entryId','topicId'])assert.equal(m[key],q[key],q.id+' '+key);
  assert.equal('prompt' in m,false);assert.equal('options' in m,false);
 }
 assert.ok(currentPractice.every(q=>q.id.startsWith('v3-')));
});
test('startup scoring uses only the metadata index, not the full question text',async()=>{
 for(const path of ['../src/assistant/engine.ts','../src/integration/evidence.ts']){
  const source=await readFile(new URL(path,import.meta.url),'utf8');
  assert.match(source,/practice-index\.ts/);
  assert.doesNotMatch(source,/from ['"].*\/practice\.ts['"]/);
 }
});
