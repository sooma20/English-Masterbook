import {kokoroVoices,kokoroURI,kokoroVoice} from './kokoroCatalog.ts';
import type {DeviceVoice} from './voices.ts';
export type KokoroSlot={id:string;locale:string;online:boolean;voice:DeviceVoice;available:boolean};
export function pronunciationOptions(_voices:readonly DeviceVoice[],_selected:string,_accent:string,_connected:boolean):KokoroSlot[]{
 return kokoroVoices.map(v=>({id:v.id,locale:v.lang,online:false,voice:{voiceURI:kokoroURI(v.id),name:v.label,lang:v.lang,localService:true,default:v.id==='af_heart'},available:typeof Worker!=='undefined'}));
}
export function effectivePronunciation(voices:readonly DeviceVoice[],selected:string,accent:string,connected:boolean):DeviceVoice|undefined{
 const uri=kokoroURI(kokoroVoice(selected,accent));
 return pronunciationOptions(voices,selected,accent,connected).find(slot=>slot.voice.voiceURI===uri)?.voice;
}
