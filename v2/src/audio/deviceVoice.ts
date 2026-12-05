import {useEffect,useState} from 'react';
import {deviceVoiceKey,validVoicePreference} from './voices';
import {isKokoroURI} from './kokoroCatalog';
import {storageNamespace} from '../storage';
function key(){return storageNamespace(window.location.pathname,window.location.hostname)+deviceVoiceKey;}
export function useDeviceVoice(){
 const [voiceURI,V]=useState(()=>{try{const raw=window.localStorage.getItem(key());return validVoicePreference(raw)&&isKokoroURI(raw)?raw:'';}catch{return '';}});
 function setVoiceURI(v:string){if(!validVoicePreference(v)||(v&&!isKokoroURI(v)))return;V(v);try{if(v)window.localStorage.setItem(key(),v);else window.localStorage.removeItem(key());}catch{/* Device preference is optional and does not block learning. */}}
 return {voiceURI,setVoiceURI};
}
export function availableVoices():SpeechSynthesisVoice[]{try{return typeof window.speechSynthesis?.getVoices==='function'?window.speechSynthesis.getVoices():[];}catch{return [];}}
export function useDeviceVoices(){
 const [voices,S]=useState(availableVoices);
 useEffect(()=>{const synth=window.speechSynthesis;if(!synth)return;const refresh=()=>S(availableVoices());refresh();synth.addEventListener?.('voiceschanged',refresh);window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',refresh);return()=>{synth.removeEventListener?.('voiceschanged',refresh);window.removeEventListener('focus',refresh);document.removeEventListener('visibilitychange',refresh);};},[]);
 return voices;
}

export function useVoiceConnection(){
 const [online,S]=useState(()=>typeof navigator!=='undefined'&&navigator.onLine!==false);
 useEffect(()=>{const refresh=()=>S(navigator.onLine!==false);window.addEventListener('online',refresh);window.addEventListener('offline',refresh);refresh();return()=>{window.removeEventListener('online',refresh);window.removeEventListener('offline',refresh);};},[]);
 return online;
}
