// Server-only Azure Neural Speech adapter. Never import into the Vite client.
export const NEURAL_VOICES=Object.freeze({
 'us-1':Object.freeze({name:'en-US-JennyNeural',locale:'en-US'}),
 'gb-1':Object.freeze({name:'en-GB-SoniaNeural',locale:'en-GB'}),
 'online-extra':Object.freeze({name:'en-US-ChristopherNeural',locale:'en-US'})
});
const MAX_TEXT=500;
const escapeXml=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
export function validateSpeech(input){
 if(!input||typeof input!=='object'||Array.isArray(input))return null;
 const {text,voice,rate=1}=input;
 if(typeof text!=='string'||!text.trim()||text.length>MAX_TEXT||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/.test(text))return null;
 if(typeof voice!=='string'||!Object.hasOwn(NEURAL_VOICES,voice)||typeof rate!=='number'||!Number.isFinite(rate)||rate<0.5||rate>1.5)return null;
 return {text:text.trim(),voice,rate};
}
export function speechSsml(input){
 const valid=validateSpeech(input);
 if(!valid)throw new TypeError('Invalid speech input');
 const {name,locale}=NEURAL_VOICES[valid.voice];
 const rate=Math.round((valid.rate-1)*100);
 return '<speak version="1.0" xml:lang="'+locale+'" xmlns="http://www.w3.org/2001/10/synthesis"><voice name="'+name+'"><prosody rate="'+rate+'%">'+escapeXml(valid.text)+'</prosody></voice></speak>';
}
export function createSpeechService({key,region,authorize,reserveQuota,fetchImpl=globalThis.fetch}={}){
 if(typeof key!=='string'||!key.trim()||typeof region!=='string'||!/^[a-z0-9]+$/.test(region)||typeof authorize!=='function'||typeof reserveQuota!=='function'||typeof fetchImpl!=='function')throw new TypeError('Speech service requires server credentials, authentication and quota enforcement');
 const url='https://'+region+'.tts.speech.microsoft.com/cognitiveservices/v1';
 const json=(status,code)=>new Response(JSON.stringify({error:code}),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
 return async function handle(request){
  if(request.method!=='POST')return json(405,'method_not_allowed');
  let identity;try{identity=await authorize(request);}catch{return json(503,'authorization_unavailable');}
  if(typeof identity!=='string'||!identity)return json(401,'unauthorized');
  if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type')??''))return json(415,'unsupported_content_type');
  let input;try{
   const reader=request.body?.getReader();if(!reader)return json(400,'invalid_request');
   const decoder=new TextDecoder('utf-8',{fatal:true});let bytes=0,raw='';
   try{while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>8192){await reader.cancel();return json(413,'request_too_large');}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();}finally{reader.releaseLock();}
   input=validateSpeech(JSON.parse(raw));
  }catch{return json(400,'invalid_request');}
  if(!input)return json(400,'invalid_request');
  try{if(await reserveQuota(identity,input.text.length)!==true)return json(429,'quota_exceeded');}catch{return json(503,'quota_unavailable');}
  try{
   const result=await fetchImpl(url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),headers:{'Ocp-Apim-Subscription-Key':key,'Content-Type':'application/ssml+xml','X-Microsoft-OutputFormat':'audio-24khz-48kbitrate-mono-mp3','User-Agent':'English-Masterbook'},body:speechSsml(input)});
   if(!result.ok||!result.body||!/^audio\//i.test(result.headers.get('content-type')??''))return json(502,'speech_unavailable');
   return new Response(result.body,{headers:{'Content-Type':'audio/mpeg','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
  }catch{return json(502,'speech_unavailable');}
 };
}
