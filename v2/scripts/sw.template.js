const PREFIX='english-masterbook-pwa-';
const CACHE=PREFIX+'__BUILD_ID__';
const FILES=__PRECACHE__;
const scope=self.registration.scope;
const urls=FILES.map(p=>new URL(p,scope).href);
const shell=new URL('index.html',scope).href;
const previous=async()=> (await caches.keys()).filter(n=>n.startsWith(PREFIX)&&n!==CACHE).slice(-1);
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));})());});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')event.waitUntil(self.skipWaiting());else if(event.data?.type==='CHECK_CACHE'&&event.ports?.[0]){const port=event.ports[0];event.waitUntil((async()=>{try{const cache=await caches.open(CACHE);const present=await Promise.all(urls.map(url=>cache.match(url)));port.postMessage({ready:present.every(Boolean)});}catch{port.postMessage({ready:false});}})());}});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keep=new Set([CACHE,...await previous()]);const names=await caches.keys();await Promise.all(names.filter(n=>n.startsWith(PREFIX)&&!keep.has(n)).map(n=>caches.delete(n)));await self.clients.claim();})());});
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||!url.href.startsWith(scope))return;
if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(shell))||fetch(req);})());return;}
if(urls.includes(url.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());return;}
// A previous open tab may request an old content-hashed lazy chunk after update.
if(url.href.startsWith(new URL('assets/',scope).href)&&/\.(js|css)$/.test(url.pathname)){event.respondWith((async()=>{for(const n of await previous()){const cached=await (await caches.open(n)).match(req);if(cached)return cached;}return fetch(req);})());}
});
