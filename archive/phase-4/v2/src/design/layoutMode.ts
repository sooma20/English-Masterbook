import {useState} from 'react';
import {storageNamespace} from '../storage';
export type LayoutMode='modern'|'classic';
export const layoutPreferenceKey='em-layout-mode-v1';
export function parseLayoutMode(value:unknown):LayoutMode{return value==='classic'?'classic':'modern';}
export function useLayoutMode(){
 const key=()=>storageNamespace(window.location.pathname,window.location.hostname)+layoutPreferenceKey;
 const [mode,M]=useState<LayoutMode>(()=>{try{return parseLayoutMode(window.localStorage.getItem(key()));}catch{return 'modern';}});
 function setMode(next:LayoutMode){try{window.localStorage.setItem(key(),next);}catch{/* Optional presentation preference, not learning data. */}M(next);}
 return {mode,setMode};
}
