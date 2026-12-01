const PREFIX='english-masterbook-pwa-';
const CACHE=PREFIX+'__BUILD_ID__';
const FILES=__PRECACHE__;
const scope=self.registration.scope;
const urls=FILES.map(p=>new URL(p,scope).href);
const shell=new URL('index.html',scope).href;
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));})());});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')event.waitUntil(self.skipWaiting());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{await self.clients.claim();const names=await caches.keys();await Promise.all(names.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).map(n=>caches.delete(n)));})());});
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||!url.href.startsWith(scope))return;
if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(shell))||fetch(req);})());return;}
if(urls.includes(url.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());}
});
