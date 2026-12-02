export type AudioPhase='idle'|'loading'|'playing'|'paused'|'completed'|'error';
export type AudioState={phase:AudioPhase;playing:boolean;index:number;total:number;text:string;wordStart:number|null;wordEnd:number|null;completed:boolean;error:boolean;rate:number};
export type SpeechEvents={start:()=>void;boundary:(index:number,length?:number)=>void;end:()=>void;error:()=>void};
export type AudioDriver={speak:(text:string,rate:number,events:SpeechEvents)=>void;cancel:()=>void;pause:()=>void;resume:()=>void};
export const idleAudio=(rate=1):AudioState=>({phase:'idle',playing:false,index:-1,total:0,text:'',wordStart:null,wordEnd:null,completed:false,error:false,rate});
export function wordRange(text:string,index:number,length?:number):[number,number]|null{
 if(!Number.isInteger(index)||index<0||index>=text.length||/\s/.test(text[index]))return null;
 const end=length&&Number.isInteger(length)&&length>0?Math.min(text.length,index+length):index+(text.slice(index).match(/^\S+/)?.[0].length??1);
 return [index,end];
}
export function createAudioController(driver:AudioDriver,notify:(state:AudioState)=>void,initialRate=1,timeoutMs=60000){
 let state=idleAudio(initialRate),lines:readonly string[]=[],token=0,timer:ReturnType<typeof setTimeout>|undefined;
 let failCurrent:(()=>void)|null=null;
 const publish=(next:AudioState)=>{state=next;notify(next);};
 const patch=(next:Partial<AudioState>)=>publish({...state,...next});
 const clear=()=>{if(timer!==undefined){clearTimeout(timer);timer=undefined;}};
 const arm=()=>{clear();if(timeoutMs>0&&failCurrent)timer=setTimeout(failCurrent,timeoutMs);};
 function stop(){++token;clear();failCurrent=null;lines=[];try{driver.cancel();}catch{}publish(idleAudio(state.rate));}
 function play(input:readonly string[],rate=state.rate){
  const run=++token;clear();failCurrent=null;try{driver.cancel();}catch{}
  lines=input.filter(text=>typeof text==='string'&&text.trim().length>0);
  if(!lines.length){publish(idleAudio(rate));return;}
  const chosen=Number.isFinite(rate)?Math.max(.5,Math.min(1.5,rate)):1;
  function advance(index:number){
   if(run!==token)return;
   if(index>=lines.length){clear();failCurrent=null;patch({phase:'completed',playing:false,completed:true,error:false,wordStart:null,wordEnd:null});return;}
   const text=lines[index];let settled=false;
   publish({...idleAudio(chosen),phase:'loading',playing:true,index,total:lines.length,text});
   const current=()=>run===token&&!settled;
   const fail=()=>{if(!current())return;settled=true;++token;clear();failCurrent=null;try{driver.cancel();}catch{}patch({phase:'error',playing:false,completed:false,error:true,wordStart:null,wordEnd:null});};
   failCurrent=fail;arm();
   try{driver.speak(text,chosen,{
    start:()=>{if(current()&&state.phase==='loading')patch({phase:'playing'});},
    boundary:(at,length)=>{if(!current()||state.phase!=='playing')return;const range=wordRange(text,at,length);if(range&&range[0]>=(state.wordStart??-1))patch({wordStart:range[0],wordEnd:range[1]});},
    end:()=>{if(!current()||state.phase==='paused')return;settled=true;clear();failCurrent=null;advance(index+1);},
    error:fail
   });}catch{fail();}
  }
  advance(0);
 }
 function pause(){if(state.phase!=='playing')return;try{driver.pause();clear();patch({phase:'paused',playing:false});}catch{failCurrent?.();}}
 function resume(){if(state.phase!=='paused')return;try{patch({phase:'playing',playing:true});arm();driver.resume();}catch{failCurrent?.();}}
 function replay(rate=state.rate){const prior=lines;play(prior,rate);}
 return {play,stop,pause,resume,replay,getState:()=>state};
}
