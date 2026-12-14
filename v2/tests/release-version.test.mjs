import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {entries} from '../src/data.ts';
import {units} from '../src/curriculum/catalog.ts';
import {examples} from '../src/curriculum/examples.ts';
test('release version and lockfile agree; documented curriculum totals match the runtime',async()=>{
 const pkg=JSON.parse(await readFile(new URL('../package.json',import.meta.url),'utf8')),lock=JSON.parse(await readFile(new URL('../package-lock.json',import.meta.url),'utf8'));
 assert.equal(pkg.version,'3.2.0-alpha.2');assert.equal(lock.version,pkg.version);assert.equal(lock.packages[''].version,pkg.version);
 assert.equal(entries.length,708);assert.equal(new Set(units.map(u=>u.category)).size,13);
 assert.equal(units.flatMap(u=>u.lessons).length,118);assert.equal(Object.keys(examples).length,628);assert.equal(Object.values(examples).flat().length,1370);
 const readme=await readFile(new URL('../../README.md',import.meta.url),'utf8'),change=await readFile(new URL('../../CHANGELOG.md',import.meta.url),'utf8');
 assert.match(readme,/Design preview/);assert.match(readme,/العربية/);assert.match(change,/2\.9\.0.*Release candidate/);
});
