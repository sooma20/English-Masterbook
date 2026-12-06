import {downloadAsset,discardParts,checkpointSize,verifyAsset,type Asset as Entry} from './resumablePack.ts';
type Manifest={version:6;revision:string;runtime:string;files:Entry[]};
const revision='1939ad2a8e416c0acfeecc08a694d14ef25f2231';
const base=()=>new URL('./kokoro-pack/v6/',document.baseURI);
const cacheName=()=> 'em-kokoro-pack-v6-'+encodeURIComponent(new URL('./',document.baseURI).pathname);
const manifestURL=()=>new URL('manifest.json',base()).href;
const partialName=()=>cacheName()+'-partial';
const manifestPreview=()=>manifestURL()+'?em-preview=1';
function parse(raw:unknown):Manifest{
 const m=raw as Manifest;
 if(!m||m.version!==6||m.revision!==revision||m.runtime!=='kokoro-js@1.2.1'||!Array.isArray(m.files)||m.files.length<10||m.files.length>30)throw Error('Invalid voice pack manifest');
 const seen=new Set<string>();let total=0;
 for(const f of m.files){
  if(!f||typeof f.path!=='string'||!/^[-\w.]+(?:\/[-\w.]+)*$/.test(f.path)||f.path.split('/').some(p=>p==='..'||p==='.')||seen.has(f.path)||!Number.isSafeInteger(f.bytes)||f.bytes<=0||f.bytes>150_000_000||!/^[a-f0-9]{64}$/.test(f.sha256))throw Error('Invalid voice pack file');
  seen.add(f.path);total+=f.bytes;
 }
 if(total>250_000_000||!['kokoro.web.js','kokoro.cpu.js','wasm/ort-wasm-simd-threaded.mjs','wasm/ort-wasm-simd-threaded.wasm','wasm/ort-wasm-simd-threaded.jsep.mjs','wasm/ort-wasm-simd-threaded.jsep.wasm','model/onnx/model_quantized.onnx','model/voices/af_heart.bin','model/voices/am_michael.bin','model/voices/bf_emma.bin','model/voices/bm_george.bin'].every(f=>seen.has(f)))throw Error('Incomplete voice pack');
 return m;
}
function selectedFiles(m:Manifest){
 const webkit=/AppleWebKit/i.test(navigator.userAgent)&&!/Chrome|Chromium|Edg\//i.test(navigator.userAgent);
 const excluded=webkit?['kokoro.web.js','wasm/ort-wasm-simd-threaded.jsep.mjs','wasm/ort-wasm-simd-threaded.jsep.wasm']:['kokoro.cpu.js'];
 return m.files.filter(f=>!excluded.includes(f.path));
}
async function readManifest(response:Response|undefined){
 if(!response?.ok)throw Error('Voice pack unavailable');
 return parse(await response.json());
}
export async function speechPackReady(){
 try{const cache=await caches.open(cacheName());const m=await readManifest(await cache.match(manifestURL()));for(const f of selectedFiles(m))if(!await cache.match(new URL(f.path,base()).href))return false;return true;}catch{return false;}
}
async function manifestForDownload(cache:Cache,partial:Cache,signal?:AbortSignal){
 try{
  const m=await readManifest(await fetch(manifestURL()+'?em-download=1',{cache:'no-store',signal}));
  await partial.put(manifestPreview(),new Response(JSON.stringify(m)));return m;
 }catch(error){if(signal?.aborted)throw error;return readManifest(await partial.match(manifestPreview())??await cache.match(manifestURL()));}
}
export async function speechPackInfo(signal?:AbortSignal){
 const cache=await caches.open(cacheName()),partial=await caches.open(partialName());
 let m:Manifest;
 try{m=await readManifest(await cache.match(manifestURL()));}catch{m=await manifestForDownload(cache,partial,signal);}
 const files=selectedFiles(m);let received=0;
 for(const f of files){signal?.throwIfAborted();const url=new URL(f.path,base()).href;
  const existing=await cache.match(url);
  received+=existing?f.bytes:await checkpointSize(partial,url,f);
 }
 return {received,total:files.reduce((n,f)=>n+f.bytes,0)};
}
let installing=false;
export async function installSpeechPack(progress:(received:number,total:number)=>void,signal:AbortSignal){
 if(installing)throw Error('Download already active');installing=true;
 try{
  const cache=await caches.open(cacheName()),partial=await caches.open(partialName());
  const m=await manifestForDownload(cache,partial,signal);
  const files=selectedFiles(m),total=files.reduce((n,f)=>n+f.bytes,0);let received=0;
  // Remove checkpoints from obsolete hashes, never remove completed voice files.
  const prefixes=files.map(f=>new URL(f.path,base()).href+'?em-part='+f.sha256+'&offset=');
  for(const req of await partial.keys())if(req.url!==manifestPreview()&&!prefixes.some(p=>req.url.startsWith(p)))await partial.delete(req);
  const sizes=await Promise.all(files.map(async f=>{const url=new URL(f.path,base()).href;return await cache.match(url)?f.bytes:await checkpointSize(partial,url,f);}));
  let remainingSaved=sizes.reduce((a,b)=>a+b,0);progress(remainingSaved,total);
  for(const [index,f] of files.entries()){
   signal.throwIfAborted();const url=new URL(f.path,base()).href;remainingSaved-=sizes[index];
   const existing=await cache.match(url);
   let blob:Blob|undefined,contentType='application/octet-stream';
   if(existing){const candidate=await existing.blob();if(await verifyAsset(candidate,f)){blob=candidate;contentType=existing.headers.get('Content-Type')||contentType;}else await cache.delete(url);}
   if(!blob){const result=await downloadAsset(partial,url,f,signal,n=>progress(received+remainingSaved+n,total));blob=result.blob;contentType=result.contentType;}
   signal.throwIfAborted();
   const headers=new Headers({'Content-Type':/\.(m?js)$/.test(f.path)?'text/javascript':f.path.endsWith('.wasm')?'application/wasm':contentType,'Content-Length':String(f.bytes)});
   // Avoid rewriting verified, already cached assets or exposing unverified parts.
   if(!await cache.match(url))await cache.put(url,new Response(blob,{headers}));
   await discardParts(partial,url,f);received+=f.bytes;progress(received+remainingSaved,total);
  }
  signal.throwIfAborted();await cache.put(manifestURL(),new Response(JSON.stringify(m),{headers:{'Content-Type':'application/json'}}));
  if(!await speechPackReady())throw Error('Voice pack not saved');
 }finally{installing=false;}
}
