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
  class FakeAudioContext{
   constructor(){this.state='suspended';this.destination={};}
   resume(){this.state='running';return Promise.resolve();}
   suspend(){this.state='suspended';return Promise.resolve();}
   decodeAudioData(){return Promise.resolve({});}
   createBufferSource(){
    return {connect(){},disconnect(){},start(){current=this;},stop(){if(current===this){current=null;request=null;}}};
   }
  }
  window.AudioContext=FakeAudioContext;
  window.__kokoroTest={voice:()=>request?.voice??null,text:()=>request?.text??'',end(){current?.onended?.();},fail(){failNext=true;},current:()=>!!current};
 });
}
