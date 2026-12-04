import {resolveVoice,resolveHybridVoice} from '../audio/voices';
import {useEffect,useRef,useState,useCallback} from 'react';
import {createAudioController,idleAudio,type AudioState} from '../audio/controller';
type Controller=ReturnType<typeof createAudioController>;
let owner:Controller|null=null;
export function usePlayback(accent:string,rate:number,voiceURI='',previewOnly=false){
 const [state,S]=useState<AudioState>(()=>idleAudio(rate));
 const ref=useRef<Controller|null>(null);
 const [fallback,F]=useState(false);
 useEffect(()=>{
  let live=true,utterance:SpeechSynthesisUtterance|null=null;
  const supported=typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
  const controller:Controller=createAudioController({
   cancel:()=>{utterance=null;if(supported&&owner===controller)window.speechSynthesis.cancel();},
   pause:()=>{if(supported&&owner===controller)window.speechSynthesis.pause();},
   resume:()=>{if(supported&&owner===controller)window.speechSynthesis.resume();},
   speak:(text,speed,events)=>{if(!supported||owner!==controller){events.error();return;}
    let voices:SpeechSynthesisVoice[]=[];try{voices=window.speechSynthesis.getVoices?.()??[];}catch{}
    const voice=resolveHybridVoice(voices,voiceURI,accent,navigator.onLine!==false,previewOnly);
    if(!voice){F(false);events.error();return;}
    const local=resolveVoice(voices,'',accent),isFallback=!!voiceURI&&voice.voiceURI!==voiceURI;
    F(isFallback);
    function speakWith(chosen:SpeechSynthesisVoice,allowFallback:boolean){
     if(!live||owner!==controller)return;
     const u=new SpeechSynthesisUtterance(text);utterance=u;u.voice=chosen;u.lang=chosen.lang;u.rate=speed;
     let started=false;
     u.onstart=()=>{if(utterance===u){started=true;events.start();}};
     u.onboundary=e=>{if(utterance===u&&e.name!=='sentence')events.boundary(e.charIndex,e.charLength);};
     u.onend=()=>{if(utterance!==u)return;utterance=null;events.end();};
     u.onerror=e=>{if(utterance!==u)return;utterance=null;if(allowFallback&&!started&&local&&e.error!=='canceled'&&e.error!=='interrupted'){F(true);speakWith(local,false);}else events.error();};
     try{window.speechSynthesis.speak(u);}catch{if(utterance!==u)return;utterance=null;if(allowFallback&&local){F(true);speakWith(local,false);}else events.error();}
    }
    speakWith(voice,!previewOnly&&!voice.localService);
   }
  },s=>{if(live)S(s);},rate);
  ref.current=controller;S(idleAudio(rate));F(false);
  const stop=()=>{if(owner===controller){controller.stop();owner=null;}};
  const hide=()=>{if(document.hidden)stop();};
  document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',stop);
  return ()=>{live=false;document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',stop);stop();if(ref.current===controller)ref.current=null;};
 },[accent,rate,voiceURI,previewOnly]);
 const claim=useCallback(()=>{const c=ref.current;if(c&&owner!==c){owner?.stop();owner=c;}return c;},[]);
 const play=useCallback((lines:readonly string[])=>claim()?.play(lines),[claim]);
 const replay=useCallback((speed?:number)=>claim()?.replay(speed),[claim]);
 const stop=useCallback(()=>{const c=ref.current;if(c){c.stop();if(owner===c)owner=null;}},[]);
 return {state,fallback,play,replay,stop,pause:()=>ref.current?.pause(),resume:()=>ref.current?.resume()};
}
export type AudioPlayer=ReturnType<typeof usePlayback>;
