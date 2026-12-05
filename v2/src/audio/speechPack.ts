type Entry={path:string;bytes:number;sha256:string};
type Manifest={version:5;revision:string;runtime:string;files:Entry[]};
const revision='1939ad2a8e416c0acfeecc08a694d14ef25f2231';
const base=()=>new URL('./kokoro-pack/v5/',document.baseURI);
const cacheName=()=> 'em-kokoro-pack-v5-'+encodeURIComponent(new URL('./',document.baseURI).pathname);
const manifestURL=()=>new URL('manifest.json',base()).href;
function parse(raw:unknown):Manifest{
 const m=raw as Manifest;
 if(!m||m.version!==5||m.revision!==revision||m.runtime!=='kokoro-js@1.2.1'||!Array.isArray(m.files)||m.files.length<10||m.files.length>30)throw Error('Invalid voice pack manifest');
 const seen=new Set<string>();let total=0;
 for(const f of m.files){
  if(!f||typeof f.path!=='string'||!/^[-\w.]+(?:\/[-\w.]+)*$/.test(f.path)||f.path.split('/').some(p=>p==='..'||p==='.')||seen.has(f.path)||!Number.isSafeInteger(f.bytes)||f.bytes<=0||f.bytes>200_000_000||!/^[a-f0-9]{64}$/.test(f.sha256))throw Error('Invalid voice pack file');
  seen.add(f.path);total+=f.bytes;
 }
 if(total>400_000_000||!['kokoro.web.js','kokoro.cpu.js','wasm/ort-wasm-simd-threaded.mjs','wasm/ort-wasm-simd-threaded.wasm','wasm/ort-wasm-simd-threaded.jsep.mjs','wasm/ort-wasm-simd-threaded.jsep.wasm','model/onnx/model_quantized.onnx','model/onnx/model_uint8.onnx','model/voices/af_heart.bin','model/voices/am_michael.bin','model/voices/bf_emma.bin','model/voices/bm_george.bin'].every(f=>seen.has(f)))throw Error('Incomplete voice pack');
 return m;
}
// Both models are published, but download only the files used by this engine.
// Keep the manifest intact so integrity and version checks are identical.
function selectedFiles(m:Manifest){
 const webkit=/AppleWebKit/i.test(navigator.userAgent)&&!/Chrome|Chromium|Edg\//i.test(navigator.userAgent);
 const excluded=webkit?['kokoro.web.js','model/onnx/model_quantized.onnx','wasm/ort-wasm-simd-threaded.jsep.mjs','wasm/ort-wasm-simd-threaded.jsep.wasm']:['kokoro.cpu.js','model/onnx/model_uint8.onnx'];
 const files=m.files.filter(f=>!excluded.includes(f.path));
 if(files.reduce((n,f)=>n+f.bytes,0)>250_000_000)throw Error('Selected voice pack exceeds limit');
 return files;
}
async function readManifest(response:Response|undefined){
 if(!response?.ok)throw Error('Voice pack unavailable');
 return parse(await response.json());
}
export async function speechPackReady(){
 try{const cache=await caches.open(cacheName());const m=await readManifest(await cache.match(manifestURL()));for(const f of selectedFiles(m))if(!await cache.match(new URL(f.path,base()).href))return false;return true;}catch{return false;}
}
export async function installSpeechPack(progress:(received:number,total:number)=>void,signal:AbortSignal){
 const cache=await caches.open(cacheName());
 const response=await fetch(manifestURL(),{cache:'no-store',signal});const m=await readManifest(response);
 const files=selectedFiles(m);const total=files.reduce((n,f)=>n+f.bytes,0);let received=0;progress(0,total);
 for(const f of files){
  signal.throwIfAborted();
  const url=new URL(f.path,base()).href;
  let res=await cache.match(url);
  if(!res)res=await fetch(url,{cache:'no-store',signal});
  if(!res.ok||res.redirected)throw Error('Voice asset unavailable');
  const headers=res.headers;const data=await res.arrayBuffer();
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('');
  if(data.byteLength!==f.bytes||hash!==f.sha256){await cache.delete(url);throw Error('Voice asset integrity mismatch');}
  const h=new Headers();h.set('Content-Type',/\.(m?js)$/.test(f.path)?'text/javascript':f.path.endsWith('.wasm')?'application/wasm':headers.get('Content-Type')||'application/octet-stream');h.set('Content-Length',String(f.bytes));
  await cache.put(url,new Response(data,{headers:h}));received+=f.bytes;progress(received,total);
 }
 signal.throwIfAborted();
 await cache.put(manifestURL(),new Response(JSON.stringify(m),{headers:{'Content-Type':'application/json'}}));
 if(!await speechPackReady())throw Error('Voice pack not saved');
}
