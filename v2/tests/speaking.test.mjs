import test from 'node:test';
import assert from 'node:assert/strict';
import {createCapture,MAX_RECORDING_BYTES} from '../src/speaking/capture.ts';
import {prepareLocalRecognition,textMatch} from '../src/speaking/recognition.ts';
function fixture(){
 let stopped=0;const track={stop(){stopped++}},stream={getTracks:()=>[track]};
 const rec={state:'inactive',mimeType:'audio/webm',start(){this.state='recording'},stop(){this.state='inactive';this.onstop?.()}};
 const phases=[],blobs=[],errors=[];
 const events={phase:p=>phases.push(p),ready:b=>blobs.push(b),error:e=>errors.push(e)};
 return {stream,rec,phases,blobs,errors,events,stopped:()=>stopped,deps:{getStream:async()=>stream,makeRecorder:()=>rec}};
}
test('capture records locally, releases tracks, and returns only one ephemeral blob',async()=>{
 const f=fixture(),c=createCapture(f.events,f.deps);await c.start();f.rec.ondataavailable({data:new Blob(['sample'])});c.stop();c.stop();
 assert.deepEqual(f.phases,['requesting','recording','stopping','ready']);assert.equal(f.stopped(),1);assert.equal(await f.blobs[0].text(),'sample');assert.equal(f.blobs.length,1);c.dispose();
});
test('late permission grants after cancellation release the microphone and never record',async()=>{
 const f=fixture();let resolve;const c=createCapture(f.events,{...f.deps,getStream:()=>new Promise(r=>resolve=r)});const p=c.start();c.dispose();resolve(f.stream);await p;assert.equal(f.stopped(),1);assert.equal(f.rec.state,'inactive');assert.equal(f.blobs.length,0);
});
test('empty, oversized and denied captures fail safely',async()=>{
 for(const kind of ['empty','large','denied']){
  const f=fixture(),c=createCapture(f.events,kind==='denied'?{...f.deps,getStream:async()=>{throw Error('denied')}}:f.deps);await c.start();
  if(kind==='large')f.rec.ondataavailable({data:new Blob([new Uint8Array(MAX_RECORDING_BYTES+1)])});else if(kind==='empty')c.stop();
  assert.equal(f.errors.length,1);assert.equal(f.blobs.length,0);assert.equal(f.phases.at(-1),'error');c.dispose();
 }
});
test('local recognition requires explicit support and an installed language pack; no cloud fallback',async()=>{
 let calls=0;class Cloud{start(){calls++}}
 assert.equal(await prepareLocalRecognition('en-US',Cloud),undefined);
 class Local{static async available(o){assert.deepEqual(o,{langs:['en-GB'],processLocally:true});return 'available'}processLocally=false;start(){calls++}}
 const r=await prepareLocalRecognition('en-GB',Local);assert.equal(r.processLocally,true);assert.equal(r.lang,'en-GB');
 class Missing extends Local{static async available(){return 'downloadable'}}
 assert.equal(await prepareLocalRecognition('en-GB',Missing),undefined);
 class NoLocalFlag{static async available(){return 'available'}}
 assert.equal(await prepareLocalRecognition('en-US',NoLocalFlag),undefined);assert.equal(calls,0);
});
test('text similarity scores words, not pronunciation, and penalizes missing and extra words',()=>{
 assert.equal(textMatch('Please check the file.','PLEASE check the file'),100);
 assert.equal(textMatch('Please check the file','Please the file'),75);
 assert.equal(textMatch('Do not restart','Do restart'),67);
 assert.equal(textMatch('Hi','other extra words'),0);
 assert.equal(textMatch('',''),0);
});
