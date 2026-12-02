import {resolveVoice} from '../audio/voices';
import {useEffect,useRef,useState,useCallback} from 'react';
import {createAudioController,idleAudio,type AudioState} from '../audio/controller';
type Controller=ReturnType<typeof createAudioController>;
let owner:Controller|null=null;
export function usePlayback(accent:string,rate:number,voiceURI=''){
 const [state,S]=useState<AudioState>(()=>idleAudio(rate));
 const ref=useRef<Controller|null>(null);
 useEffect(()=>{
  let live=true,utterance:SpeechSynthesisUtterance|null=null;
  const supported=typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
  const controller:Controller=createAudioController({
   cancel:()=>{if(supported&&owner===controller)window.speechSynthesis.cancel();utterance=null;},
   pause:()=>{if(supported&&owner===controller)window.speechSynthesis.pause();},
   resume:()=>{if(supported&&owner===controller)window.speechSynthesis.resume();},
   speak:(text,speed,events)=>{if(!supported||owner!==controller){events.error();return;}
    const u=new SpeechSynthesisUtterance(text);utterance=u;u.lang=accent;u.rate=speed;
    // Resolve on every utterance: late-loaded or removed voices must not break existing offline playback.
    let voices:SpeechSynthesisVoice[]=[];try{voices=window.speechSynthesis.getVoices?.()??[];}catch{}
    const voice=resolveVoice(voices,voiceURI,accent);if(voice){u.voice=voice;u.lang=voice.lang;}
    u.onstart=events.start;u.onboundary=e=>{if(e.name!=='sentence')events.boundary(e.charIndex,e.charLength);};
    u.onend=()=>{if(utterance===u)utterance=null;events.end();};u.onerror=()=>{if(utterance===u)utterance=null;events.error();};
    window.speechSynthesis.speak(u);
   }
  },s=>{if(live)S(s);},rate);
  ref.current=controller;S(idleAudio(rate));
  const stop=()=>{if(owner===controller){controller.stop();owner=null;}};
  const hide=()=>{if(document.hidden)stop();};
  document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',stop);
  return ()=>{live=false;document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',stop);stop();if(ref.current===controller)ref.current=null;};
 },[accent,rate,voiceURI]);
 const claim=useCallback(()=>{const c=ref.current;if(c&&owner!==c){owner?.stop();owner=c;}return c;},[]);
 const play=useCallback((lines:readonly string[])=>claim()?.play(lines),[claim]);
 const replay=useCallback((speed?:number)=>claim()?.replay(speed),[claim]);
 const stop=useCallback(()=>{const c=ref.current;if(c){c.stop();if(owner===c)owner=null;}},[]);
 return {state,play,replay,stop,pause:()=>ref.current?.pause(),resume:()=>ref.current?.resume()};
}
export type AudioPlayer=ReturnType<typeof usePlayback>;
