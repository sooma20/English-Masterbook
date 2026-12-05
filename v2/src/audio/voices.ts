// Historical storage key retained to migrate existing preferences.
export type DeviceVoice={voiceURI:string;name:string;lang:string;localService:boolean;default:boolean};
export const deviceVoiceKey='em-device-voice-v1';
export function validVoicePreference(v:unknown):v is string{return typeof v==='string'&&v.length<=512;}
