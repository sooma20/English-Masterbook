const scope=self.registration.scope;
const scopePath=new URL(scope).pathname;
// Keep the original canonical prefix for compatibility, but never share new caches with another scope.
const PREFIX=scopePath==='/English-Masterbook/'?'english-masterbook-pwa-':'english-masterbook-scope-'+encodeURIComponent(scopePath)+'-';
const CACHE=PREFIX+'__BUILD_ID__';
const speechPack=new URL('kokoro-pack/v2/',scope).href;
const speechCache='em-kokoro-pack-v2-'+encodeURIComponent(scopePath);
const FILES=__PRECACHE__;
const DIGESTS=__DIGESTS__;
const urls=FILES.map(p=>new URL(p,scope).href),shell=new URL('index.html',scope).href,marker=new URL('.em-cache-manifest',scope).href;
const ready=async(cache,list=urls)=>(await Promise.all(list.map(url=>cache.match(url)))).every(Boolean);
async function owns(cache){return !!await cache.match(marker)||!!await cache.match(shell);}
async function complete(cache){const m=await cache.match(marker);if(!m)return false; // A legacy shell alone cannot prove complete precaching.
 try{const list=await m.json();return Array.isArray(list)&&list.length>0&&list.includes(shell)&&list.every(u=>typeof u==='string'&&u.startsWith(scope))&&await ready(cache,list);}catch{return false;}}
// Prefer a manifest-verified generation. Retain at most one unverified legacy generation for exact old hashed assets, without counting it as complete.
const previous=async()=>{const names=(await caches.keys()).filter(n=>n.startsWith(PREFIX)&&n!==CACHE),verified=[],legacy=[];for(const n of names){const cache=await caches.open(n);if(await complete(cache))verified.push(n);else if(!await cache.match(marker)&&await cache.match(shell))legacy.push(n);}return [...verified.slice(-1),...legacy.slice(-1)];};
self.addEventListener('install',event=>{event.waitUntil((async()=>{try{const cache=await caches.open(CACHE);await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));await cache.put(marker,new Response(JSON.stringify(urls),{headers:{'Content-Type':'application/json'}}));}catch(e){await caches.delete(CACHE);throw e;}})());});
async function repair(cache){for(const [i,url] of urls.entries()){if(await cache.match(url))continue;const res=await fetch(new Request(url,{cache:'no-store'}));if(!res.ok)throw Error('Missing production asset');const bytes=await res.clone().arrayBuffer(),hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');if(hash!==DIGESTS[FILES[i]])throw Error('Asset belongs to a different build');await cache.put(url,res);}if(await ready(cache)){await cache.put(marker,new Response(JSON.stringify(urls)));return true;}return false;}
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')event.waitUntil(self.skipWaiting());else if(['CHECK_CACHE','REPAIR_CACHE'].includes(event.data?.type)&&event.ports?.[0]){const port=event.ports[0];event.waitUntil((async()=>{try{const cache=await caches.open(CACHE);port.postMessage({ready:event.data.type==='REPAIR_CACHE'?await repair(cache):await ready(cache)});}catch{port.postMessage({ready:false});}})());}});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keep=new Set([CACHE,...await previous()]);for(const n of await caches.keys())if(n.startsWith(PREFIX)&&!keep.has(n)&&await owns(await caches.open(n)))await caches.delete(n);await self.clients.claim();})());});
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||!url.href.startsWith(scope))return;
if(url.href.startsWith(speechPack)&&!url.search&&!req.headers.has('range')){event.respondWith((async()=>{const cache=await caches.open(speechCache);const saved=await cache.match(req);if(saved)return saved;return fetch(req);})());return;}
if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(shell))||fetch(req);})());return;}
if(urls.includes(url.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());return;}
if(url.href.startsWith(new URL('assets/',scope).href)&&/\.(js|css)$/.test(url.pathname)){event.respondWith((async()=>{for(const n of await previous()){const cached=await (await caches.open(n)).match(req);if(cached)return cached;}return fetch(req);})());}
});
