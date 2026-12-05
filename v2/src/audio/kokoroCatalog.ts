export const kokoroVoices=[
 {id:'af_heart',label:'American Female',lang:'en-US'},
 {id:'am_michael',label:'American Male',lang:'en-US'},
 {id:'bf_emma',label:'British Female',lang:'en-GB'},
 {id:'bm_george',label:'British Male',lang:'en-GB'}
] as const;
export type KokoroVoice=typeof kokoroVoices[number]['id'];
export const kokoroURI=(id:KokoroVoice)=>'em-kokoro:'+id;
export function kokoroVoice(uri:string,accent='en-US'):KokoroVoice{
 return kokoroVoices.find(v=>kokoroURI(v.id)===uri)?.id??(accent==='en-GB'?'bf_emma':'af_heart');
}
export function isKokoroURI(uri:string){return kokoroVoices.some(v=>kokoroURI(v.id)===uri);}

// A saved voice is authoritative; preserve its gender when changing accent.
export type VoiceAccent='en-US'|'en-GB';
export function voiceForAccent(uri:string,fallback:string,accent:VoiceAccent):string{
 const male=kokoroVoice(uri,fallback).startsWith('am_')||kokoroVoice(uri,fallback).startsWith('bm_');
 return kokoroURI(accent==='en-GB'?(male?'bm_george':'bf_emma'):(male?'am_michael':'af_heart'));
}
