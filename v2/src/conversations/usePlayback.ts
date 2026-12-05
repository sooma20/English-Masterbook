import {kokoroVoice} from '../audio/kokoroCatalog';
import {createKokoroDriver} from '../audio/kokoroDriver';
import {useEffect,useRef,useState,useCallback} from 'react';
import {createAudioController,idleAudio,type AudioState} from '../audio/controller';
type Controller=ReturnType<typeof createAudioController>;
let owner:Controller|null=null;
export function usePlayback(accent:string,rate:number,voiceURI='',previewOnly=false){
 const [state,S]=useState<AudioState>(()=>idleAudio(rate));
 const ref=useRef<Controller|null>(null);
 const fallback=false;
 useEffect(()=>{
  let live=true;
  const driver=createKokoroDriver(kokoroVoice(voiceURI,accent));
  const controller:Controller=createAudioController({
   cancel:driver.cancel,pause:driver.pause,resume:driver.resume,
   speak:(text,speed,events)=>{if(owner!==controller){events.error();return;}driver.speak(text,speed,events);}
  },s=>{if(live)S(s);},rate,180000);
  ref.current=controller;S(idleAudio(rate));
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
