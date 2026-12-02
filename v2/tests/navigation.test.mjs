import test from 'node:test';
import assert from 'node:assert/strict';
import {navigation,activeNav,titles,normalizeRoute,routeHash,parseRoute} from '../src/design/navigation.ts';
test('all main destinations are unique and selected correctly',()=>{assert.equal(navigation.length,5);assert.equal(new Set(navigation.map(n=>n[0])).size,5);for(const [id,ar,en] of navigation){assert.equal(activeNav(id),id);assert.ok(ar&&en);}});
test('nested pages highlight their parent destination',()=>{assert.equal(activeNav('path'),'learn');assert.equal(activeNav('lesson'),'learn');assert.equal(activeNav('exercise'),'learn');assert.equal(activeNav('backup'),undefined);assert.equal(activeNav('settings'),undefined);});
test('all routes have bilingual page titles and valid navigation parents',()=>{assert.equal(Object.keys(titles).length,19);for(const [id,pair] of Object.entries(titles)){assert.equal(pair.length,2);assert.ok(pair.every(s=>s.trim()));assert.ok(['settings','backup'].includes(id)?activeNav(id)===undefined:navigation.some(n=>n[0]===activeNav(id)));}});

test('direct lesson links infer correct path and round-trip',()=>{const route=normalizeRoute('lesson','','verbs-0-1');assert.equal(route.scope,'الأفعال');assert.deepEqual(parseRoute(routeHash(route)),route);assert.equal(parseRoute('#/lesson?lesson=unknown').tab,'home');});
test('search and favorites highlight the learning hub',()=>{for(const tab of ['search','favorites']){assert.equal(activeNav(tab),'learn');assert.equal(parseRoute('#/'+tab).tab,tab);}});
test('invalid routes safely fall back without creating invalid lessons',()=>{for(const h of ['#/unknown','#/path','#/lesson','#/exercise?lesson=bad'])assert.equal(parseRoute(h).tab,'home');assert.equal(parseRoute('#/review').tab,'review');});
