import test from 'node:test';
import assert from 'node:assert/strict';
import {parseBackup} from '../src/backup.ts';
import {makeExercise,normalize} from '../src/exercises/engine.ts';
import {units} from '../src/curriculum/catalog.ts';
test('prototype keys and unknown storage fields are rejected',()=>{for(const k of ['__proto__','constructor','prototype','unknown'])assert.throws(()=>parseBackup(JSON.parse('{"format":"english-masterbook","schema":1,"createdAt":"2025-01-01","data":{"'+k+'":{}}}')));assert.equal({}.polluted,undefined);});
test('choice distractors are unique after normalization across every lesson',()=>{for(const u of units)for(const l of u.lessons)for(const mode of ['choice','listening','situation']){const q=makeExercise(l.entryIds,mode,()=>.4);assert.ok(q);assert.equal(new Set(q.options.map(normalize)).size,q.options.length);}});
