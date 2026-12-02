import {useEffect,useRef,useState} from 'react';
import {createPlayback,type PlaybackState} from './playback';
export function usePlayback(accent:string,rate:number){
 const [state,S]=useState<PlaybackState>({playing:false,index:-1,error:false});
 const ref=useRef<ReturnType<typeof createPlayback>|null>(null);
 useEffect(()=>{
  let live=true;
  const supported=typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
  const controller=createPlayback({
   cancel:()=>{if(supported)window.speechSynthesis.cancel();},
   speak:(text,end,error)=>{if(!supported){error();return;}const u=new SpeechSynthesisUtterance(text);u.lang=accent;u.rate=rate;u.onend=end;u.onerror=error;window.speechSynthesis.speak(u);}
  },s=>{if(live)S(s);},60000);
  ref.current=controller;
  const hide=()=>{if(document.hidden)controller.stop();};
  document.addEventListener('visibilitychange',hide);
  return ()=>{live=false;document.removeEventListener('visibilitychange',hide);controller.stop();if(ref.current===controller)ref.current=null;};
 },[accent,rate]);
 return {state,play:(lines:readonly string[])=>ref.current?.play(lines),stop:()=>ref.current?.stop()};
}
