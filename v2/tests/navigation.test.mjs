import test from 'node:test';
import assert from 'node:assert/strict';
import {navigation,activeNav,titles} from '../src/design/navigation.ts';
test('all main destinations are unique and selected correctly',()=>{assert.equal(navigation.length,5);assert.equal(new Set(navigation.map(n=>n[0])).size,5);for(const [id,ar,en] of navigation){assert.equal(activeNav(id),id);assert.ok(ar&&en);}});
test('nested pages highlight their parent destination',()=>{assert.equal(activeNav('path'),'home');assert.equal(activeNav('lesson'),'home');assert.equal(activeNav('exercise'),'quiz');assert.equal(activeNav('backup'),undefined);assert.equal(activeNav('settings'),undefined);});
test('all routes have bilingual page titles and valid navigation parents',()=>{assert.equal(Object.keys(titles).length,10);for(const [id,pair] of Object.entries(titles)){assert.equal(pair.length,2);assert.ok(pair.every(s=>s.trim()));assert.ok(['settings','backup'].includes(id)?activeNav(id)===undefined:navigation.some(n=>n[0]===activeNav(id)));}});
