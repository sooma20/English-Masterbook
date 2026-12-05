import type {AudioDriver,SpeechEvents} from './controller';
import type {KokoroVoice} from './kokoroCatalog';
import {clipKey,readClip,saveClip} from './generatedClipCache';
class SynthesisFailure extends Error{constructor(readonly stage:string){super('Synthesis failed at '+stage);}}
let worker:Worker|undefined,sequence=0;
let pending:{id:number;reject:(e:Error)=>void;resolve:(b:Blob)=>void}|undefined;
type Preparation={id:number;resolve:()=>void;reject:(e:Error)=>void;promise:Promise<void>};
let preparation:Preparation|undefined;
function reset(){
 worker?.terminate();worker=undefined;
 const p=pending;pending=undefined;p?.reject(Error('Synthesis cancelled'));
 const warm=preparation;preparation=undefined;warm?.reject(Error('Preparation cancelled'));
}
if(typeof window!=='undefined')window.addEventListener('pagehide',reset);
function ensureWorker(){
 if(worker)return worker;
 worker=new Worker(new URL('./kokoro-worker.js',document.baseURI),{type:'module'});
 worker.onmessage=({data})=>{
  const warm=preparation;
  if(warm&&data.id===warm.id){
   if(data.stage)console.debug('[Kokoro] preparation '+data.stage);
   if(data.error){preparation=undefined;reset();warm.reject(new SynthesisFailure(data.stage??'unknown'));}
   else if(data.prepared===true){preparation=undefined;warm.resolve();}
   return;
  }
  const p=pending;if(!p||data.id!==p.id)return;
  if(data.stage)console.debug('[Kokoro] worker '+data.stage+(data.asset?' '+data.asset:''));
  if(!data.error&&!(data.blob instanceof Blob))return;
  pending=undefined;
  if(data.error){console.debug('[Kokoro] worker error '+(data.stage??'unknown')+': '+(data.detail??'No detail'));reset();p.reject(new SynthesisFailure(data.stage??'unknown'));}else p.resolve(data.blob);
 };
 worker.onerror=reset;
 return worker;
}
export function prepareKokoro(){
 if(pending)return {promise:Promise.reject(Error('Audio is busy')),cancel:()=>{}};
 if(preparation){const {id,promise}=preparation;return {promise,cancel:()=>{if(preparation?.id===id)reset();}};}
 const id=++sequence;
 let resolve!:()=>void,reject!:(e:Error)=>void;
 const promise=new Promise<void>((a,b)=>{resolve=a;reject=b;});
 preparation={id,resolve,reject,promise};
 try{ensureWorker().postMessage({id,prepare:true});}
 catch(e){preparation=undefined;reset();reject(e instanceof Error?e:Error('Preparation failed'));}
 return {promise,cancel:()=>{if(preparation?.id===id)reset();}};
}
function synthesize(text:string,voice:KokoroVoice,speed:number){
 // Foreground playback wins if optional preparation is still running.
 // Once preparation completes, reuse its initialized worker.
 if(pending||preparation)reset();
 const id=++sequence;
 const promise=new Promise<Blob>((resolve,reject)=>{
  try{const w=ensureWorker();pending={id,resolve,reject};w.postMessage({id,text,voice,speed});}
  catch(e){pending=undefined;reset();reject(e);}
 });
 return {promise,cancel:()=>{if(pending?.id===id)reset();}};
}
// Resume Web Audio synchronously from the user gesture before model inference starts.
// Reuse one context; only the active driver owns a source.
let audioContext:AudioContext|undefined;
function getContext(){
 if(!audioContext||audioContext.state==='closed'){
  const Ctor=window.AudioContext??(window as Window&{webkitAudioContext?:typeof AudioContext}).webkitAudioContext;
  if(!Ctor)throw Error('Web Audio unavailable');
  audioContext=new Ctor();
 }
 return audioContext;
}
export function createKokoroDriver(voice:KokoroVoice):AudioDriver{
 let generation=0,request:ReturnType<typeof synthesize>|undefined,source:AudioBufferSourceNode|undefined,context:AudioContext|undefined;
 let fail:(()=>void)|undefined;
 function cancel(){
  ++generation;request?.cancel();request=undefined;fail=undefined;
  if(source){source.onended=null;try{source.stop();}catch{}source.disconnect();source=undefined;}
  context=undefined;
 }
 function speak(text:string,rate:number,events:SpeechEvents){
  cancel();const run=generation;const current=()=>generation===run;
  const finish=(error:boolean)=>{if(!current())return;cancel();if(error)events.error();else events.end();};
  fail=()=>finish(true);
  try{
   const ctx=getContext();context=ctx;
   // Call resume in the original click stack, not after awaiting download.
   const ready=ctx.resume();
   // Start a silent frame in the initiating gesture to unlock Web Audio on mobile.
   if(typeof ctx.createBuffer==='function'){
    const unlock=ctx.createBufferSource();unlock.buffer=ctx.createBuffer(1,1,ctx.sampleRate);
    unlock.connect(ctx.destination);unlock.onended=()=>unlock.disconnect();unlock.start();
   }
   void ready.then(()=>console.debug('[Kokoro] audio-unlocked'),()=>{});
   void (async()=>{
    let key:string|undefined;
    try{key=await clipKey(text,voice,rate);}catch{/* Storage is optional. */}
    if(!current())return;
    let blob=key?await readClip(key):undefined;
    if(!current())return;
    if(blob){console.debug('[Kokoro] clip-cache-hit');}
    else{
     // Recover once from a transient inference failure with the same exact
     // voice and text. Cancellation or any other error must not retry.
     try{request=synthesize(text,voice,rate);blob=await request.promise;}
     catch(e){
      if(!current()||!(e instanceof SynthesisFailure)||e.stage!=='inference')throw e;
      console.debug('[Kokoro] inference-retry');
      request=synthesize(text,voice,rate);blob=await request.promise;
     }
     if(!current())return;
     if(key)void saveClip(key,blob).catch(()=>{});
    }
    if(!current())return;request=undefined;
    console.debug('[Kokoro] decoding');
    const buffer=await ctx.decodeAudioData(await blob.arrayBuffer());
    if(!current())return;
    // Do not block decoding on a resume promise which Firefox can leave pending.
    if(ctx.state!=='running'){
     console.debug('[Kokoro] awaiting audio output');
     await Promise.race([Promise.all([ready,ctx.resume()]),new Promise((_,reject)=>setTimeout(()=>reject(Error('Audio output unavailable')),10000))]);
    }
    if(!current())return;
    if(ctx.state!=='running')throw Error('Audio context suspended');
    const node=ctx.createBufferSource();source=node;node.buffer=buffer;node.connect(ctx.destination);
    node.onended=()=>finish(false);node.start();console.debug('[Kokoro] playing');events.start();
   })().catch(e=>{console.debug('[Kokoro] playback-error: '+String(e?.message??e));finish(true);});
  }catch{finish(true);}
 }
 return {speak,cancel,pause:()=>{if(context&&source){const run=generation;void context.suspend().catch(()=>{if(run===generation)fail?.();});}},resume:()=>{if(context&&source){const run=generation;void context.resume().catch(()=>{if(run===generation)fail?.();});}}};
}
