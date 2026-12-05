// UI regression fixture only: real Kokoro synthesis is a separate release gate.
export async function installKokoroFixture(context){
 await context.addInitScript(()=>{
  if(location.protocol!=='http:')return;
  localStorage.setItem('em-language','"en"');
  const NativeWorker=window.Worker;
  let current=null,request=null,failNext=false;
  class FakeWorker{
   postMessage(data){
    request=data;
    queueMicrotask(()=>{if(!this.dead){if(failNext){failNext=false;request=null;this.onmessage?.({data:{id:data.id,error:true}});}else this.onmessage?.({data:{id:data.id,blob:new Blob(['fixture'],{type:'audio/wav'})}});}});
   }
   terminate(){this.dead=true;request=null;}
  }
  window.Worker=function(url,options){return String(url).includes('kokoro-worker.js')?new FakeWorker():new NativeWorker(url,options);};
  class FakeAudio{
   play(){current=this;this.onplaying?.();return Promise.resolve();}
   pause(){}
   removeAttribute(){if(current===this){current=null;request=null;}}
   load(){}
  }
  window.Audio=FakeAudio;
  window.__kokoroTest={voice:()=>request?.voice??null,text:()=>request?.text??'',end(){current?.onended?.();},fail(){failNext=true;},current:()=>!!current};
 });
}
