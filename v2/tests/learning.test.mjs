import test from 'node:test';
import assert from 'node:assert/strict';
import {entries} from '../src/data.ts';
import {examples,studyEntry,resumeIndex} from '../src/curriculum/examples.ts';
test('curated examples cover nine active paths',()=>{const ids=Object.keys(examples).map(Number);assert.equal(new Set(ids.map(id=>entries.find(e=>e.id===id)?.category)).size,9);for(const id of ids){assert.ok(studyEntry(id));assert.equal(examples[id].length,2);for(const e of examples[id])assert.ok(e.en.trim()&&e.ar.trim());}});
test('original entry retained and unknown IDs rejected',()=>{assert.equal(studyEntry(0).english,entries[0].english);assert.equal(studyEntry(-1),undefined);});
test('resume index rejects invalid positions',()=>{for(const v of [-1,3,1.5,'1',null])assert.equal(resumeIndex([0,1,2],v),0);assert.equal(resumeIndex([0,1,2],2),2);});
