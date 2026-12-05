import {hybridVoiceOptions,resolveHybridVoice,resolveVoice,type DeviceVoice,type VoiceSlot} from './voices.ts';
import {neuralConfig,neuralURI,neuralSlot} from './neuralSpeech.ts';
const catalog:readonly DeviceVoice[]=[
 {voiceURI:neuralURI('us-1'),name:'Jenny Neural',lang:'en-US',localService:false,default:false},
 {voiceURI:neuralURI('gb-1'),name:'Sonia Neural',lang:'en-GB',localService:false,default:false},
 {voiceURI:neuralURI('online-extra'),name:'Christopher Neural',lang:'en-US',localService:false,default:false}
];
// These are catalog descriptors for the UI, never passed to SpeechSynthesisUtterance.
export function pronunciationOptions(voices:readonly DeviceVoice[],selected:string,accent:string,connected:boolean):VoiceSlot[]{
 if(!neuralConfig())return hybridVoiceOptions(voices,selected,accent,connected);
 const local=resolveVoice(voices,selected,accent);
 return [
  {id:'offline',locale:local?.lang??accent,online:false,voice:local,available:!!local},
  ...catalog.map((voice):VoiceSlot=>({id:neuralSlot(voice.voiceURI)!,locale:voice.lang,online:true,voice,available:connected}))
 ];
}
export function effectivePronunciation(voices:readonly DeviceVoice[],selected:string,accent:string,connected:boolean):DeviceVoice|undefined{
 if(!neuralConfig())return resolveHybridVoice(voices,selected,accent,connected);
 return (connected?catalog.find(voice=>voice.voiceURI===selected):undefined)??resolveVoice(voices,selected,accent);
}
