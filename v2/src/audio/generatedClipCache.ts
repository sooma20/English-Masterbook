import type {KokoroVoice} from './kokoroCatalog';
const MAX_ITEMS=128,MAX_BYTES=32*1024*1024,MAX_CLIP=4*1024*1024;
const memory=new Map<string,Blob>();
let bytes=0,writeQueue=Promise.resolve();
function remember(key:string,blob:Blob){
 const prior=memory.get(key);if(prior){bytes-=prior.size;memory.delete(key);}
 memory.set(key,blob);bytes+=blob.size;
 while(memory.size>MAX_ITEMS||bytes>MAX_BYTES){const oldest=memory.keys().next().value;if(oldest===undefined)break;bytes-=memory.get(oldest)!.size;memory.delete(oldest);}
}
const cacheName=()=> 'em-generated-speech-v1-'+encodeURIComponent(new URL('./',document.baseURI).pathname);
export async function clipKey(text:string,voice:KokoroVoice,speed:number){
 const input=JSON.stringify(['kokoro-82m-q8-v6',voice,speed,text]);
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input));
 return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
}
function url(key:string){return new URL('./.em-generated-audio/'+key+'.wav',document.baseURI).href;}
export async function validClip(blob:Blob){
 if(blob.size<44||blob.size>MAX_CLIP)return false;
 const h=new Uint8Array(await blob.slice(0,12).arrayBuffer());
 return String.fromCharCode(...h.slice(0,4))==='RIFF'&&String.fromCharCode(...h.slice(8,12))==='WAVE';
}
export async function readClip(key:string){
 const hit=memory.get(key);if(hit){remember(key,hit);return hit;}
 try{const cache=await caches.open(cacheName());const res=await cache.match(url(key));if(!res)return undefined;
 const blob=await res.blob();if(!await validClip(blob)){await cache.delete(url(key));return undefined;}
 remember(key,blob);return blob;}catch{return undefined;}
}
export async function saveClip(key:string,blob:Blob){
 if(!await validClip(blob))return;
 remember(key,blob);
 // Serialized writes bound persistent storage, and quota errors never block audio.
 writeQueue=writeQueue.then(async()=>{
  try{const cache=await caches.open(cacheName());const request=url(key);
   await cache.delete(request);
   await cache.put(request,new Response(blob,{headers:{'Content-Type':'audio/wav','Content-Length':String(blob.size)}}));
   const keys=await cache.keys();let total=0,count=0;
   for(const item of [...keys].reverse()){const response=await cache.match(item);const size=Number(response?.headers.get('Content-Length')??MAX_BYTES);
    if(!Number.isFinite(size)||size<=0||size>MAX_CLIP||count>=MAX_ITEMS||total+size>MAX_BYTES){await cache.delete(item);continue;}
    total+=size;count++;
   }
  }catch{/* Audio remains available in memory even if persistent cache is unavailable. */}
 });await writeQueue;
}
