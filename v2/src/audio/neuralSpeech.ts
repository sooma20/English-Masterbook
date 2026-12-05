import type {AudioDriver,SpeechEvents} from './controller';

export const neuralSlots=['us-1','gb-1','online-extra'] as const;
export type NeuralSlot=typeof neuralSlots[number];
export const neuralURI=(slot:NeuralSlot)=>'em-neural:'+slot;
export function neuralSlot(uri:string):NeuralSlot|undefined{return neuralSlots.find(slot=>neuralURI(slot)===uri);}
export type NeuralConfig={endpoint:string;getSessionToken:(signal:AbortSignal)=>Promise<string>;cache?:boolean};
let config:Readonly<NeuralConfig>|undefined;
// Called only by a future authenticated bootstrap, never from query parameters or saved preferences.
export function configureNeuralSpeech(next?:NeuralConfig){
 if(!next){config=undefined;return;}
 const url=new URL(next.endpoint);
 if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash||typeof next.getSessionToken!=='function')throw new TypeError('Invalid neural speech configuration');
 config=Object.freeze({...next,endpoint:url.href});
}
export const neuralConfig=()=>config;

const MAX_BYTES=2*1024*1024;
export function createMemoryAudioCache(maxEntries=24,maxBytes=8*1024*1024){
 const entries=new Map<string,Blob>();let bytes=0;
 return {
  get(key:string){const blob=entries.get(key);if(blob){entries.delete(key);entries.set(key,blob);}return blob;},
  put(key:string,blob:Blob){if(blob.size>maxBytes||maxEntries<1)return;const old=entries.get(key);if(old){bytes-=old.size;entries.delete(key);}entries.set(key,blob);bytes+=blob.size;while(entries.size>maxEntries||bytes>maxBytes){const first=entries.keys().next().value;if(first===undefined)break;bytes-=entries.get(first)!.size;entries.delete(first);}},
  clear(){entries.clear();bytes=0;}
 };
}
type Dependencies={fetcher:typeof fetch;media:()=>HTMLAudioElement;makeURL:(blob:Blob)=>string;dropURL:(url:string)=>void;timeoutMs:number};
const defaults=():Dependencies=>({fetcher:globalThis.fetch.bind(globalThis),media:()=>new Audio(),makeURL:blob=>URL.createObjectURL(blob),dropURL:url=>URL.revokeObjectURL(url),timeoutMs:20000});
async function readAudio(response:Response){
 if(!response.ok||!response.body||!/^audio\/mpeg(?:\s*;|$)/i.test(response.headers.get('content-type')??''))throw Error('Audio unavailable');
 const reader=response.body.getReader();const chunks:Uint8Array<ArrayBuffer>[]=[];let bytes=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>MAX_BYTES){await reader.cancel();throw Error('Audio too large');}chunks.push(new Uint8Array(value));}}finally{reader.releaseLock();}
 if(!bytes)throw Error('Empty audio');
 return new Blob(chunks,{type:'audio/mpeg'});
}
export function createNeuralDriver(settings:Readonly<NeuralConfig>,slot:NeuralSlot,overrides:Partial<Dependencies>={}):AudioDriver&{clearCache:()=>void}{
 const d={...defaults(),...overrides},cache=createMemoryAudioCache();
 let sequence=0,abort:AbortController|undefined,media:HTMLAudioElement|undefined,url:string|undefined,timer:ReturnType<typeof setTimeout>|undefined,fail:(()=>void)|undefined;
 function clearTimer(){if(timer!==undefined){clearTimeout(timer);timer=undefined;}}
 function cancel(){++sequence;clearTimer();abort?.abort();abort=undefined;fail=undefined;if(media){media.onplaying=null;media.onended=null;media.onerror=null;media.pause();media.removeAttribute('src');media.load();media=undefined;}if(url){d.dropURL(url);url=undefined;}}
 function speak(text:string,rate:number,events:SpeechEvents){
  cancel();const run=sequence;const current=()=>sequence===run;const controller=new AbortController();abort=controller;
  const finish=(error:boolean)=>{if(!current())return;cancel();if(error)events.error();else events.end();};
  fail=()=>finish(true);timer=setTimeout(fail,d.timeoutMs);
  const key=JSON.stringify([settings.endpoint,'azure-v1',slot,text,rate]);
  async function start(){
   if(!text.trim()||text.length>500||!Number.isFinite(rate)||rate<.5||rate>1.5)throw Error('Invalid speech input');
   let blob=settings.cache?cache.get(key):undefined;
   if(!blob){
    const token=await settings.getSessionToken(controller.signal);
    if(!current())return;
    if(typeof token!=='string'||!token.trim())throw Error('Session unavailable');
    const response=await d.fetcher(settings.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({text,voice:slot,rate}),signal:controller.signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});
    if(!current())return;
    blob=await readAudio(response);
    if(!current())return;
    if(settings.cache)cache.put(key,blob);
   }
   if(!current())return;
   const a=d.media();media=a;url=d.makeURL(blob);a.src=url;a.preload='auto';
   a.onplaying=()=>{if(current()){clearTimer();events.start();}};
   a.onended=()=>finish(false);a.onerror=()=>finish(true);
   await a.play();
  }
  void start().catch(()=>finish(true));
 }
 return {speak,cancel,pause:()=>media?.pause(),resume:()=>{const a=media;if(a){const run=sequence;void a.play().catch(()=>{if(sequence===run)fail?.();});}},clearCache:()=>cache.clear()};
}
