// Same-origin, versioned model assets; no synthesis API or remote script import.
const pack=new URL('./kokoro-pack/v1/',self.location.href);
const modelId='onnx-community/Kokoro-82M-v1.0-ONNX';
const upstream='https://huggingface.co/'+modelId+'/resolve/main/';
const allowed=new Set(['config.json','tokenizer.json','tokenizer_config.json','onnx/model_quantized.onnx','voices/af_heart.bin','voices/am_michael.bin','voices/bf_emma.bin','voices/bm_george.bin']);
const originalFetch=self.fetch.bind(self);
self.fetch=(input,options)=>{
 const url=new URL(typeof input==='string'||input instanceof URL?input:input.url,self.location.href);
 if(url.href.startsWith(upstream)){
  const path=url.pathname.split('/resolve/main/')[1];
  return allowed.has(path)?originalFetch(new URL('model/'+path,pack),options):Promise.resolve(new Response('',{status:404}));
 }
 if(url.origin!==self.location.origin&&url.protocol!=='data:'&&url.protocol!=='blob:')return Promise.reject(Error('Unexpected external speech asset'));
 return originalFetch(input,options);
};
const voices=new Set(['af_heart','am_michael','bf_emma','bm_george']);
let model;
self.onmessage=async ({data})=>{
 const {id,text,voice,speed}=data;
 try{
  if(typeof text!=='string'||!text.trim()||text.length>1000||!voices.has(voice)||!Number.isFinite(speed)||speed<.5||speed>1.5)throw Error('Invalid speech request');
  model??=import(new URL('kokoro.web.js',pack).href).then(({KokoroTTS,env})=>{
   env.wasmPaths=new URL('wasm/',pack).href;
   return KokoroTTS.from_pretrained(modelId,{dtype:'q8',device:'wasm'});
  });
  const tts=await model;
  const audio=await tts.generate(text,{voice,speed});
  const blob=audio.toBlob();
  if(!blob.size||blob.size>16*1024*1024)throw Error('Invalid audio');
  self.postMessage({id,blob});
 }catch{model=undefined;self.postMessage({id,error:true});}
};
