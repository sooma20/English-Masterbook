import {createContext,useContext,useEffect,useId,useRef,useState,type ReactNode} from 'react';
import {Pause,Play,Square,Volume2,RotateCcw} from 'lucide-react';
import type {AudioState} from './controller';
import type {AudioPlayer} from '../conversations/usePlayback';
type Translate=(ar:string,en:string)=>string;
const AudioContext=createContext<{player:AudioPlayer;activeId:string|null;claim:(id:string)=>void;release:(id:string)=>void}|null>(null);
export function InlineAudioProvider({player,children}:{player:AudioPlayer;children:ReactNode}){
 const [activeId,A]=useState<string|null>(null),owner=useRef<string|null>(null),stop=player.stop;
 function claim(id:string){owner.current=id;A(id);}
 function release(id:string){if(owner.current===id){owner.current=null;A(null);stop();}}
 return <AudioContext.Provider value={{player,activeId,claim,release}}>{children}</AudioContext.Provider>;
}
export function SpokenText({text,state}:{text:string;state:AudioState}){
 if(state.text!==text||(state.phase!=='playing'&&state.phase!=='paused'))return <>{text}</>;
 const a=state.wordStart,b=state.wordEnd;
 return <>{a!==null&&b!==null&&a>=0&&b<=text.length?<>{text.slice(0,a)}<mark className="live-word">{text.slice(a,b)}</mark>{text.slice(b)}</>:<span className="live-sentence">{text}</span>}</>;
}
export function InlineSpokenText({text}:{text:string}){
 const ctx=useContext(AudioContext);return ctx?<SpokenText text={text} state={ctx.player.state}/>:<>{text}</>;
}
type Props={text:string;t:Translate;label?:string;ariaLabel?:string;className?:string;size?:number;iconOnly?:boolean;player?:AudioPlayer;active?:boolean;onPlay?:()=>void;playIcon?:boolean};
export function InlineAudioButton({text,t,label,ariaLabel,className='audio',size=20,iconOnly=false,player:local,active=true,onPlay,playIcon=false}:Props){
 const ctx=useContext(AudioContext),id=useId(),player=local??ctx?.player;
 // A stable cleanup ref avoids cancelling playback just because the context re-rendered.
 const release=useRef(ctx?.release);release.current=ctx?.release;
 const stop=local?.stop;
 useEffect(()=>()=>{if(!local)release.current?.(id);},[id,local===undefined]);
 // A reused button must never continue speaking its old content.
 const previous=useRef(text);
 useEffect(()=>{if(previous.current!==text){if(!local)release.current?.(id);else if(active&&player?.state.phase!=='idle')stop?.();previous.current=text;}},[text,id,local===undefined,active,stop]);
 const phase=player&&(local?active:ctx?.activeId===id)?player.state.phase:'idle';
 const busy=phase==='playing'||phase==='paused'||phase==='loading';
 const idleLabel=label??t('استمع','Listen');
 const status=phase==='playing'?t('جارٍ الاستماع','Playing'):phase==='paused'?t('استئناف','Resume'):phase==='loading'?t('جارٍ تجهيز الصوت…','Preparing audio…'):phase==='error'?t('تعذر الصوت، أعد المحاولة','Audio unavailable, retry'):idleLabel;
 const accessible=phase==='playing'?t('إيقاف مؤقت','Pause'):phase==='paused'?t('استئناف','Resume'):phase==='loading'?t('إيقاف','Stop'):phase==='error'?status:ariaLabel??idleLabel;
 function click(){if(!player)return;if(phase==='playing'){player.pause();return;}if(phase==='paused'){player.resume();return;}if(phase==='loading'){player.stop();return;}if(local){if(onPlay)onPlay();else player.play([text]);}else{ctx?.claim(id);player.play([text]);}}
 const Icon=phase==='paused'?Play:phase==='loading'?Square:phase==='error'?RotateCcw:playIcon?Play:Volume2;
 return <button type="button" className={className+(busy?' inline-audio-active':'')} data-audio-phase={phase} data-audio-source={busy&&player?.fallback?'local-fallback':undefined} title={busy&&player?.fallback?t('الصوت المحلي الاحتياطي','Local fallback voice'):undefined} aria-label={accessible} onClick={click}>
 {phase==='playing'?<span className="inline-wave" aria-hidden="true" style={{width:size,height:size}}>{Array.from({length:5},(_,i)=><i key={i}/>)}</span>:<Icon size={size} aria-hidden="true"/>}
 {!iconOnly&&<span>{status}{busy&&player?.fallback?' · '+t('محلي','Local'):''}</span>}
 </button>;
}
