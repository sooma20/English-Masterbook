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
