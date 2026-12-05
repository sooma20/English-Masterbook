// Browser-only inference. Text never goes to a synthesis API.
const moduleURL='https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js';
const voices=new Set(['af_heart','am_michael','bf_emma','bm_george']);
let model;
self.onmessage=async ({data})=>{
 const {id,text,voice,speed}=data;
 try{
  if(typeof text!=='string'||!text.trim()||text.length>1000||!voices.has(voice)||!Number.isFinite(speed)||speed<.5||speed>1.5)throw Error('Invalid speech request');
  model??=import(moduleURL).then(({KokoroTTS})=>KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm'}));
  const tts=await model;
  const audio=await tts.generate(text,{voice,speed});
  const blob=audio.toBlob();
  if(!blob.size||blob.size>16*1024*1024)throw Error('Invalid audio');
  self.postMessage({id,blob});
 }catch{model=undefined;self.postMessage({id,error:true});}
};
