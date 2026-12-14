import test from 'node:test';
import assert from 'node:assert/strict';
import {pathCollections,skillDestinations,practiceDestinations,libraryDestinations} from '../src/design/learning-structure.ts';
import {units} from '../src/curriculum/catalog.ts';
import {normalizeRoute,parseRoute,routeHash} from '../src/design/navigation.ts';
test('four presentation collections cover each of the thirteen curriculum paths exactly once',()=>{
 const categories=pathCollections.flatMap(g=>g.categories);
 assert.equal(categories.length,13);assert.equal(new Set(categories).size,13);
 assert.deepEqual([...categories].sort(),[...new Set(units.map(u=>u.category))].sort());
});
test('skill, assessment and library destinations are valid, bilingual and preserve direct mode routes',()=>{
 const destinations=[...skillDestinations,...practiceDestinations,...libraryDestinations];
 assert.equal(destinations.length,16);
 assert.equal(new Set(destinations.map(d=>d.id)).size,16);
 const independent=practiceDestinations.find(d=>d.id==='independent');
 assert.ok(independent);assert.equal(independent.tab,'assistant');assert.equal(independent.lesson,'skills-practice');
 assert.equal(normalizeRoute(independent.tab,'',independent.lesson).lessonId,'skills-practice');
 for(const d of destinations){assert.ok(d.ar&&d.en&&d.descriptionAr&&d.descriptionEn);const r=normalizeRoute(d.tab,'',d.lesson??'',d.mode);assert.equal(r.tab,d.tab);assert.deepEqual(parseRoute(routeHash(r)),r);if(d.mode)assert.equal(r.mode,d.mode);}
 assert.equal(skillDestinations.find(d=>d.id==='listening').mode,'listening');
});
