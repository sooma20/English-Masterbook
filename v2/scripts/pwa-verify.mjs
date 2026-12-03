import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {Script} from 'node:vm';
const read=p=>readFile('dist/'+p,'utf8');
const manifest=JSON.parse(await read('manifest.webmanifest')),html=await read('index.html'),worker=await read('sw.js');
assert.equal(manifest.scope,'./');assert.equal(manifest.display,'standalone');assert.equal(manifest.start_url,'./#/home');
assert.match(html,/viewport-fit=cover/);assert.match(html,/manifest\.webmanifest/);assert.match(html,/apple-touch-icon/);
const match=worker.match(/const FILES=(\[[^\n]+\]);/);assert.ok(match,'precache list missing');const files=JSON.parse(match[1]);
assert.ok(files.includes('index.html'));assert.ok(files.includes('manifest.webmanifest'));assert.ok(files.some(f=>f.startsWith('assets/')&&f.endsWith('.js')));assert.ok(files.some(f=>f.startsWith('assets/')&&f.endsWith('.css')));
for(const f of files)assert.ok((await stat('dist/'+f)).size>0,f);
for(const n of [32,180,192,512]){const p='icons/icon-'+n+'.png',b=await readFile('dist/'+p);assert.ok(files.includes(p));assert.equal(b.readUInt32BE(16),n);assert.equal(b.readUInt32BE(20),n);}
assert.ok(files.includes('brand/masterbook-mark.png'));const brand=await readFile('dist/brand/masterbook-mark.png');assert.equal(createHash('sha256').update(brand).digest('hex'),'14d99c4f509795b3c5c4c7ed6cbbb36fb31d992067ec5538cd05709982984caf');
assert.ok(brand.equals(await readFile('dist/icons/icon-192.png')));
const maskable=await readFile('dist/icons/maskable-512.png');assert.equal(maskable.readUInt32BE(16),512);assert.equal(maskable.readUInt32BE(20),512);assert.notDeepEqual(maskable,await readFile('dist/icons/icon-512.png'));
assert.ok(manifest.icons.some(i=>i.purpose==='maskable'&&i.src==='./icons/maskable-512.png'));
for(const i of manifest.icons)assert.ok(files.includes(i.src.replace(/^\.\//,'')));
const digestMatch=worker.match(/const DIGESTS=(\{[^\n]+\});/);assert.ok(digestMatch);const digests=JSON.parse(digestMatch[1]);assert.deepEqual(Object.keys(digests).sort(),files.slice().sort());for(const f of files)assert.equal(digests[f],createHash('sha256').update(await readFile('dist/'+f)).digest('hex'));assert.doesNotMatch(worker,/__BUILD_ID__|__PRECACHE__|__DIGESTS__/);new Script(worker);console.log('PWA production validation passed');
