// An ephemeral, bounded MediaRecorder session. No persistence, network or export.
export const MAX_RECORDING_MS=30000,MAX_RECORDING_BYTES=8*1024*1024;
export type CapturePhase='requesting'|'recording'|'stopping'|'ready'|'error';
type Events={phase:(p:CapturePhase)=>void;ready:(b:Blob)=>void;error:(e:unknown)=>void;stream?:(s:MediaStream)=>void;ending?:()=>void};
type Dependencies={getStream:()=>Promise<MediaStream>;makeRecorder:(s:MediaStream)=>MediaRecorder};
const defaultDeps:Dependencies={
 getStream:()=>navigator.mediaDevices.getUserMedia({audio:true,video:false}),
 makeRecorder:s=>new MediaRecorder(s)
};
export function recordingSupported(){return typeof MediaRecorder!=='undefined'&&typeof navigator!=='undefined'&&!!navigator.mediaDevices?.getUserMedia&&globalThis.isSecureContext===true;}
export function createCapture(events:Events,deps:Dependencies=defaultDeps){
 let live=true,stream:MediaStream|undefined,rec:MediaRecorder|undefined,timer:ReturnType<typeof setTimeout>|undefined;
 let chunks:Blob[]=[],bytes=0,started=false,ending=false,finished=false;
 const release=()=>{clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());stream=undefined;};
 const end=()=>{if(!ending){ending=true;events.ending?.();}};
 function fail(e:unknown){if(!live||finished)return;finished=true;end();release();chunks=[];try{if(rec&&rec.state!=='inactive')rec.stop();}catch{}events.phase('error');events.error(e);}
 function stop(){if(!live||finished||ending)return;if(!rec||rec.state==='inactive'){dispose();return;}end();clearTimeout(timer);events.phase('stopping');try{rec.stop();if(!finished)timer=setTimeout(()=>fail(new Error('recording-stop-timeout')),5000);}catch(e){fail(e);}}
 function dispose(){if(!live)return;live=false;clearTimeout(timer);try{if(rec&&rec.state!=='inactive')rec.stop();}catch{}release();chunks=[];}
 async function start(){
  if(!live||started)return;started=true;events.phase('requesting');
  try{
   const s=await deps.getStream();if(!live){s.getTracks().forEach(t=>t.stop());return;}stream=s;
   rec=deps.makeRecorder(s);
   rec.ondataavailable=e=>{if(!live||finished||!e.data.size)return;bytes+=e.data.size;if(bytes>MAX_RECORDING_BYTES){fail(new Error('recording-too-large'));return;}chunks.push(e.data);};
   rec.onerror=e=>fail(e);
   rec.onstop=()=>{if(!live||finished)return;finished=true;end();release();const blob=new Blob(chunks,{type:rec?.mimeType||chunks[0]?.type||''});chunks=[];if(!blob.size){events.phase('error');events.error(new Error('empty-recording'));return;}events.ready(blob);events.phase('ready');};
   rec.start(250);events.phase('recording');events.stream?.(s);timer=setTimeout(stop,MAX_RECORDING_MS);
  }catch(e){fail(e);}
 }
 return {start,stop,dispose};
}
