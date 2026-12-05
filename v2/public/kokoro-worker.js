// Use the upstream Kokoro bundle with its own matched ONNX runtime.
const pack=new URL('./kokoro-pack/v5/',self.location.href);
const cacheName='em-kokoro-pack-v5-'+encodeURIComponent(new URL('./',self.location.href).pathname);
const modelId='onnx-community/Kokoro-82M-v1.0-ONNX';
const upstream='https://huggingface.co/'+modelId+'/resolve/main/';
const allowed=new Set(['config.json','tokenizer.json','tokenizer_config.json','onnx/model_quantized.onnx','onnx/model_uint8.onnx','voices/af_heart.bin','voices/am_michael.bin','voices/bf_emma.bin','voices/bm_george.bin']);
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
    progress('kokoro-import');
    // Safari/WebKit uses the CPU-only bundle. Chromium retains its proven bundle.
    const webkit=/AppleWebKit/i.test(navigator.userAgent)&&!/Chrome|Chromium|Edg\//i.test(navigator.userAgent);
    const filename=webkit?'kokoro.cpu.js':'kokoro.web.js';
    const {KokoroTTS,env,transformersEnv}=await import(new URL(filename,pack).href);
    env.wasmPaths=new URL('wasm/',pack).href;
    if(transformersEnv){
     transformersEnv.backends.onnx.wasm.numThreads=1;
     transformersEnv.backends.onnx.wasm.proxy=false;
     transformersEnv.useBrowserCache=false;
    }
    progress(webkit?'cpu-runtime-uint8':'upstream-runtime-q8');
    progress('model-load');
    return KokoroTTS.from_pretrained(modelId,{dtype:webkit?'uint8':'q8',device:'wasm',progress_callback:info=>{
     if(info?.status==='initiate'||info?.status==='done'||info?.status==='ready')self.postMessage({id,stage:'model-'+info.status,asset:typeof info.file==='string'?info.file.split('/').at(-1).slice(0,100):undefined});
    }});
   })();
  }
  const tts=await model;
  progress('generate');
  // Measure phonemization/tokenization separately from the expensive ONNX call.
  const generateIds=tts.generate_from_ids;
  let audio;
  if(typeof generateIds==='function'){
   tts.generate_from_ids=function(...args){progress('inference');return generateIds.apply(this,args);};
   try{audio=await tts.generate(text,{voice,speed});}finally{tts.generate_from_ids=generateIds;}
  }else audio=await tts.generate(text,{voice,speed});
  const blob=audio.toBlob();
  if(!blob.size||blob.size>16*1024*1024)throw Error('Invalid audio');
  self.postMessage({id,blob,stage:'generated'});
 }catch(e){
  model=undefined;
  const detail=(stage==='generate'||stage==='inference')?'Inference failed':String(e?.message??e).slice(0,500);
  self.postMessage({id,error:true,stage,detail});
 }
 finally{busy=false;}
};
