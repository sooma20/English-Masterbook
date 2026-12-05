import test from 'node:test';
import assert from 'node:assert/strict';
import {entries} from '../src/data.ts';
import {units,levels,unitsFor,coverage} from '../src/curriculum/catalog.ts';
const active=entries.filter(e=>!['الطابعات','البوابات'].includes(e.category));
test('all active entries assigned exactly once',()=>{const ids=units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds));assert.equal(new Set(ids).size,ids.length);assert.deepEqual([...ids].sort((a,b)=>a-b),active.map(e=>e.id).sort((a,b)=>a-b));});
test('unit and lesson IDs unique and levels valid',()=>{assert.equal(new Set(units.map(u=>u.id)).size,units.length);const lessons=units.flatMap(u=>u.lessons);assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length);for(const u of units){assert.ok(levels.includes(u.level));for(const l of u.lessons){assert.ok(l.entryIds.length>0&&l.entryIds.length<=6);for(const id of l.entryIds)assert.equal(entries.find(e=>e.id===id)?.category,u.category);}}});
test('thirteen paths and filtered levels',()=>{assert.equal(new Set(units.map(u=>u.category)).size,13);assert.ok(unitsFor('الأفعال','A1').length>0);assert.equal(unitsFor('الطابعات').length,0);});
test('coverage reflects reviewed IDs only',()=>{assert.equal(coverage([1,2,3],new Set([1,9])),33);assert.equal(coverage([],new Set()),0);});
