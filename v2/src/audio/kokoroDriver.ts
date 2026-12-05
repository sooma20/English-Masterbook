import type {AudioDriver,SpeechEvents} from './controller';
import type {KokoroVoice} from './kokoroCatalog';
let worker:Worker|undefined,sequence=0;
let pending:{id:number;reject:(e:Error)=>void;resolve:(b:Blob)=>void}|undefined;
function reset(){worker?.terminate();worker=undefined;const p=pending;pending=undefined;p?.reject(Error('Synthesis cancelled'));}
function synthesize(text:string,voice:KokoroVoice,speed:number){
 if(pending)reset();
 if(!worker){
  worker=new Worker(new URL('./kokoro-worker.js',document.baseURI),{type:'module'});
  worker.onmessage=({data})=>{const p=pending;if(!p||data.id!==p.id)return;pending=undefined;if(data.error||!(data.blob instanceof Blob))p.reject(Error('Synthesis failed'));else p.resolve(data.blob);};
  worker.onerror=reset;
 }
 const id=++sequence;
 const promise=new Promise<Blob>((resolve,reject)=>{pending={id,resolve,reject};worker!.postMessage({id,text,voice,speed});});
 return {promise,cancel:()=>{if(pending?.id===id)reset();}};
}
export function createKokoroDriver(voice:KokoroVoice):AudioDriver{
 let generation=0,request:ReturnType<typeof synthesize>|undefined,media:HTMLAudioElement|undefined,url:string|undefined;
 let fail:(()=>void)|undefined;
 function cancel(){++generation;request?.cancel();request=undefined;fail=undefined;if(media){media.onplaying=null;media.onended=null;media.onerror=null;media.pause();media.removeAttribute('src');media.load();media=undefined;}if(url){URL.revokeObjectURL(url);url=undefined;}}
 function speak(text:string,rate:number,events:SpeechEvents){
  cancel();const run=generation;const current=()=>generation===run;
  const finish=(error:boolean)=>{if(!current())return;cancel();if(error)events.error();else events.end();};
  fail=()=>finish(true);
  try{
   request=synthesize(text,voice,rate);
   void request.promise.then(async blob=>{
    if(!current())return;request=undefined;
    const a=new Audio();media=a;url=URL.createObjectURL(blob);a.src=url;
    a.onplaying=()=>{if(current())events.start();};a.onended=()=>finish(false);a.onerror=()=>finish(true);
    await a.play();
   }).catch(()=>finish(true));
  }catch{finish(true);}
 }
 return {speak,cancel,pause:()=>media?.pause(),resume:()=>{const a=media;if(a){const run=generation;void a.play().catch(()=>{if(generation===run)fail?.();});}}};
}
