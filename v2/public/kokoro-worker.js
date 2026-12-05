// Same-origin, CPU-only runtime. No text or speech is sent to a service.
const pack=new URL('./kokoro-pack/v2/',self.location.href);
const cacheName='em-kokoro-pack-v2-'+encodeURIComponent(new URL('./',self.location.href).pathname);
const modelId='onnx-community/Kokoro-82M-v1.0-ONNX';
const upstream='https://huggingface.co/'+modelId+'/resolve/main/';
const allowed=new Set(['config.json','tokenizer.json','tokenizer_config.json','onnx/model_quantized.onnx','voices/af_heart.bin','voices/am_michael.bin','voices/bf_emma.bin','voices/bm_george.bin']);
const originalFetch=self.fetch.bind(self);
self.fetch=async(input,options)=>{
 let url=new URL(typeof input==='string'||input instanceof URL?input:input.url,self.location.href);
 if(url.href.startsWith(upstream)){
  const path=url.pathname.split('/resolve/main/')[1];
  if(!allowed.has(path))return new Response('',{status:404});
  url=new URL('model/'+path,pack);input=url;
 }
 if(url.origin!==self.location.origin&&url.protocol!=='data:'&&url.protocol!=='blob:')throw Error('Unexpected external speech asset');
 // Read verified pack files directly in the worker as well as via the SW.
 if(url.href.startsWith(pack.href)&&!url.search&&typeof caches!=='undefined'){
  try{const cached=await (await caches.open(cacheName)).match(url.href);if(cached)return cached;}catch{}
 }
 return originalFetch(input,options);
};
const voices=new Set(['af_heart','am_michael','bf_emma','bm_george']);
let model;
let busy=false;
self.onmessage=async ({data})=>{
 const {id,text,voice,speed}=data;
 if(busy){self.postMessage({id,error:true,stage:'busy'});return;}
 busy=true;
 let stage='validate';
 const progress=name=>{stage=name;self.postMessage({id,stage:name});};
 try{
  if(typeof text!=='string'||!text.trim()||text.length>1000||!voices.has(voice)||!Number.isFinite(speed)||speed<.5||speed>1.5)throw Error('Invalid speech request');
  if(!model){
   model=(async()=>{
    progress('runtime-import');
    const ort=await import(new URL('wasm/ort.wasm.min.mjs',pack).href);
    const runtime=ort.default??ort;
    runtime.env.wasm.wasmPaths=new URL('wasm/',pack).href;
    runtime.env.wasm.numThreads=1;
    runtime.env.wasm.proxy=false;
    // Transformers 3.5.1 supports the ONNX runtime override through this symbol.
    // Normalize feeds crossing the two copies of onnxruntime-common.
    const InferenceSession={create:async(...args)=>{
     const session=await runtime.InferenceSession.create(...args);
     const run=session.run.bind(session);
     session.run=(feeds,...rest)=>run(Object.fromEntries(Object.entries(feeds).map(([key,t])=>[key,t instanceof runtime.Tensor?t:new runtime.Tensor(t.type,t.data,t.dims)])),...rest);
     return session;
    }};
    globalThis[Symbol.for('onnxruntime')]={...runtime,InferenceSession};
    progress('kokoro-import');
    const {KokoroTTS,env}=await import(new URL('kokoro.web.js',pack).href);
    env.wasmPaths=new URL('wasm/',pack).href;
    progress('model-load');
    return KokoroTTS.from_pretrained(modelId,{dtype:'q8',device:'wasm'});
   })();
  }
  const tts=await model;
  progress('generate');
  const audio=await tts.generate(text,{voice,speed});
  const blob=audio.toBlob();
  if(!blob.size||blob.size>16*1024*1024)throw Error('Invalid audio');
  self.postMessage({id,blob,stage:'generated'});
 }catch{model=undefined;self.postMessage({id,error:true,stage});}
 finally{busy=false;}
};
