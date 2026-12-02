import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
const source=(await readFile(new URL('../scripts/sw.template.js',import.meta.url),'utf8')).replace('__BUILD_ID__','test').replace('__PRECACHE__',JSON.stringify(['index.html','assets/app.js']));
const scope='https://example.test/English-Masterbook/';
function worker(){const handlers={},deleted=[],stored=new Map(),added=[];let skipped=0,claimed=0;
const oldCache={match:async r=>(typeof r==='string'?r:r.url)===scope+'assets/old.js'?'previous chunk':undefined};
const cache={addAll:async requests=>{for(const r of requests){added.push(r.url);stored.set(r.url,'cached:'+r.url)}},match:async r=>stored.get(typeof r==='string'?r:r.url)};
const self={registration:{scope},addEventListener:(n,f)=>handlers[n]=f,skipWaiting:async()=>{skipped++},clients:{claim:async()=>{claimed++}}};
runInNewContext(source,{self,URL,Request,caches:{open:async n=>n==='english-masterbook-pwa-old'?oldCache:cache,keys:async()=>['english-masterbook-pwa-older','english-masterbook-pwa-old','english-masterbook-pwa-test','other-app'],delete:async n=>deleted.push(n)},fetch:async()=>{throw Error('offline')}});
async function event(name,extra={}){let promise;handlers[name]({...extra,waitUntil:p=>{promise=p},respondWith:p=>{promise=p}});return promise;}
return {event,deleted,added,stored,skipped:()=>skipped,claimed:()=>claimed};}
test('install precaches exact deployed URLs and waits for user activation',async()=>{const w=worker();await w.event('install');assert.deepEqual(w.added,[scope+'index.html',scope+'assets/app.js']);assert.equal(w.skipped(),0);await w.event('message',{data:{type:'SKIP_WAITING'}});assert.equal(w.skipped(),1);});
test('offline navigation and assets resolve from cache; unrelated requests pass through',async()=>{const w=worker();await w.event('install');assert.equal(await w.event('fetch',{request:{method:'GET',mode:'navigate',url:scope+'?test=1'}}),'cached:'+scope+'index.html');assert.equal(await w.event('fetch',{request:{method:'GET',url:scope+'assets/app.js'}}),'cached:'+scope+'assets/app.js');assert.equal(await w.event('fetch',{request:{method:'POST',url:scope+'index.html'}}),undefined);assert.equal(await w.event('fetch',{request:{method:'GET',url:'https://example.test/another/'}}),undefined);});
test('activation retains previous app cache, deletes older cache and claims clients',async()=>{const w=worker();await w.event('activate');assert.deepEqual(w.deleted,['english-masterbook-pwa-older']);assert.equal(w.claimed(),1);});

test('previous hashed lazy chunk is available during an upgrade',async()=>{const w=worker();await w.event('activate');assert.equal(await w.event('fetch',{request:{method:'GET',url:scope+'assets/old.js'}}),'previous chunk');});

test('offline readiness checks actual precached files and detects missing assets',async()=>{const w=worker();let response;const check=()=>w.event('message',{data:{type:'CHECK_CACHE'},ports:[{postMessage:v=>{response=v.ready}}]});await check();assert.equal(response,false);await w.event('install');await check();assert.equal(response,true);w.stored.delete(scope+'assets/app.js');await check();assert.equal(response,false);});
