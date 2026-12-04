export type DeviceVoice={voiceURI:string;name:string;lang:string;localService:boolean;default:boolean};
const locale=(v:DeviceVoice)=>v.lang.replace(/_/g,'-').toLowerCase();
const quality=(v:DeviceVoice)=>/premium|enhanced|natural|neural/i.test(v.name+' '+v.voiceURI)?2:0;
// Only actual local English voices, never duplicate identities or synthetic pitch variants.
export function localEnglishVoices<T extends DeviceVoice>(voices:readonly T[]):T[]{
 const sorted=voices.filter(v=>v.localService===true&&/^en(?:-|$)/i.test(locale(v))&&v.voiceURI.trim()).slice().sort((a,b)=>quality(b)-quality(a)||Number(b.default)-Number(a.default)||a.name.localeCompare(b.name)||a.voiceURI.localeCompare(b.voiceURI));
 const seen=new Set<string>();return sorted.filter(v=>{if(seen.has(v.voiceURI))return false;seen.add(v.voiceURI);return true;});
}
export function recommendedVoices<T extends DeviceVoice>(voices:readonly T[],selected=''):T[]{
 const pool=localEnglishVoices(voices),out:T[]=[];
 const add=(v:T|undefined)=>{if(v&&!out.some(x=>x.voiceURI===v.voiceURI)&&out.length<4)out.push(v);};
 for(const lang of ['en-us','en-gb'])for(const v of pool.filter(v=>locale(v)===lang).slice(0,2))add(v);
 for(const v of pool)add(v);
 const saved=pool.find(v=>v.voiceURI===selected);
 if(saved&&!out.some(v=>v.voiceURI===selected)){if(out.length===4)out[3]=saved;else add(saved);}
 return out;
}
export function resolveVoice<T extends DeviceVoice>(voices:readonly T[],selected:string,accent:string):T|undefined{
 const pool=localEnglishVoices(voices);
 return pool.find(v=>v.voiceURI===selected)||pool.find(v=>locale(v)===accent.toLowerCase())||pool[0];
}
export const deviceVoiceKey='em-device-voice-v1';
export function validVoicePreference(v:unknown):v is string{return typeof v==='string'&&v.length<=512;}

export type VoiceSlot<T extends DeviceVoice=DeviceVoice>={id:'offline'|'us-1'|'gb-1'|'online-extra';locale:string;online:boolean;voice?:T;available:boolean};
export function remoteEnglishVoices<T extends DeviceVoice>(voices:readonly T[]):T[]{
 const sorted=voices.filter(v=>v.localService===false&&['en-us','en-gb'].includes(locale(v))&&v.voiceURI.trim()).slice().sort((a,b)=>quality(b)-quality(a)||Number(b.default)-Number(a.default)||a.name.localeCompare(b.name)||a.voiceURI.localeCompare(b.voiceURI));
 const seen=new Set<string>();return sorted.filter(v=>{if(seen.has(v.voiceURI))return false;seen.add(v.voiceURI);return true;});
}
export function hybridVoiceOptions<T extends DeviceVoice>(voices:readonly T[],selected:string,accent:string,connected:boolean):VoiceSlot<T>[]{
 const local=resolveVoice(voices,selected,accent),pool=remoteEnglishVoices(voices);
 let us=pool.find(v=>locale(v)==='en-us'),gb=pool.find(v=>locale(v)==='en-gb');
 let extra=pool.find(v=>v.voiceURI!==us?.voiceURI&&v.voiceURI!==gb?.voiceURI&&locale(v)==='en-us')??pool.find(v=>v.voiceURI!==us?.voiceURI&&v.voiceURI!==gb?.voiceURI);
 const preferred=pool.find(v=>v.voiceURI===selected);
 // Keep labels stable when switching between the visible choices.
 if(preferred&&![us?.voiceURI,gb?.voiceURI,extra?.voiceURI].includes(preferred.voiceURI)){
  if(locale(preferred)==='en-us')us=preferred;else gb=preferred;
 }

 return [
  {id:'offline',locale:local?.lang??accent,online:false,voice:local,available:!!local},
  {id:'us-1',locale:'en-US',online:true,voice:us,available:connected&&!!us},
  {id:'gb-1',locale:'en-GB',online:true,voice:gb,available:connected&&!!gb},
  {id:'online-extra',locale:extra?.lang??'en-US',online:true,voice:extra,available:connected&&!!extra}
 ];
}
export function resolveHybridVoice<T extends DeviceVoice>(voices:readonly T[],selected:string,accent:string,connected:boolean,previewOnly=false):T|undefined{
 const remote=remoteEnglishVoices(voices).find(v=>v.voiceURI===selected);
 if(remote&&connected)return remote;
 if(previewOnly&&selected&&!localEnglishVoices(voices).some(v=>v.voiceURI===selected))return undefined;
 return resolveVoice(voices,selected,accent);
}
