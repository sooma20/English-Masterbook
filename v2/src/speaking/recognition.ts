import {compareWords,writtenKey} from '../exercises/written.ts';
type ResultEvent={results:ArrayLike<{isFinal:boolean;0:{transcript:string}}>};
export type LocalRecognizer={processLocally:boolean;lang:string;continuous:boolean;interimResults:boolean;onresult:((e:ResultEvent)=>void)|null;onerror:((e:unknown)=>void)|null;onend:(()=>void)|null;start:(track?:MediaStreamTrack)=>void;stop:()=>void;abort:()=>void};
export type RecognitionConstructor={new():LocalRecognizer;available?:(o:{langs:string[];processLocally:true})=>Promise<string>};
export function browserRecognizer():RecognitionConstructor|undefined{
 const w=globalThis as unknown as {SpeechRecognition?:RecognitionConstructor;webkitSpeechRecognition?:RecognitionConstructor};
 return w.SpeechRecognition??w.webkitSpeechRecognition;
}
export async function prepareLocalRecognition(lang:string,Ctor=browserRecognizer()):Promise<LocalRecognizer|undefined>{
 // Never invoke a cloud-only API, even when the prefixed constructor exists.
 if(!Ctor||typeof Ctor.available!=='function')return;
 try{
  const r=new Ctor();if(!('processLocally' in r))return;
  if(await Ctor.available({langs:[lang],processLocally:true})!=='available')return;
  r.processLocally=true;if(r.processLocally!==true)return;
  r.lang=lang;r.continuous=true;r.interimResults=false;return r;
 }catch{return;}
}
export function textMatch(expected:string,actual:string){
 const n=writtenKey(expected).split(' ').filter(Boolean).slice(0,100).length;if(!n)return 0;
 const edits=compareWords(expected,actual).filter(x=>x.kind!=='match').length;
 return Math.max(0,Math.round(100*(1-edits/n)));
}
