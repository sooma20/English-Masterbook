import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {CHECKPOINT_BYTES,downloadAsset,checkpointSize,discardParts,verifyAsset} from '../src/audio/resumablePack.ts';
const bytes=new Uint8Array(CHECKPOINT_BYTES+17);bytes.fill(17);bytes[bytes.length-1]=23;
const asset={path:'model.onnx',bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')};
const url='https://example.test/kokoro/model.onnx';
function cache(){const m=new Map();return {async match(k){return m.get(k)?.clone()},async put(k,v){m.set(k,v.clone())},async delete(k){return m.delete(typeof k==='string'?k:k.url)},async keys(){return [...m.keys()].map(x=>new Request(x))}};}
async function interrupt(c){
 const controller=new AbortController();
 await assert.rejects(downloadAsset(c,url,asset,controller.signal,n=>{if(n===CHECKPOINT_BYTES)controller.abort();},async()=>new Response(new ReadableStream({start(s){s.enqueue(bytes.slice(0,CHECKPOINT_BYTES));s.close();}}))));
 assert.equal(await checkpointSize(c,url,asset),CHECKPOINT_BYTES);
}
test('partial model download resumes at the exact saved offset and verifies the entire asset',async()=>{
 const c=cache();await interrupt(c);
 const result=await downloadAsset(c,url,asset,new AbortController().signal,()=>{},async(u,o)=>{
  assert.equal(o.headers.get('Range'),'bytes='+CHECKPOINT_BYTES+'-');
  return new Response(bytes.slice(CHECKPOINT_BYTES),{status:206,headers:{'Content-Range':'bytes '+CHECKPOINT_BYTES+'-'+(bytes.length-1)+'/'+bytes.length}});
 });
 assert.ok(await verifyAsset(result.blob,asset));await discardParts(c,url,asset);assert.equal(await checkpointSize(c,url,asset),0);
});
test('servers ignoring range restart only the incomplete file; no unverified file is returned',async()=>{
 const c=cache();await interrupt(c);const p=[];
 const result=await downloadAsset(c,url,asset,new AbortController().signal,n=>p.push(n),async()=>new Response(bytes));
 assert.ok(p.includes(0));assert.ok(await verifyAsset(result.blob,asset));
});
test('bad ranges are rejected and corrupt final files discard checkpoints',async()=>{
 const c=cache();await interrupt(c);
 await assert.rejects(downloadAsset(c,url,asset,new AbortController().signal,()=>{},async()=>new Response(bytes.slice(CHECKPOINT_BYTES),{status:206,headers:{'Content-Range':'bytes 0-16/17'}})),/Invalid voice asset range/);
 assert.equal(await checkpointSize(c,url,asset),CHECKPOINT_BYTES);
 await assert.rejects(downloadAsset(c,url,asset,new AbortController().signal,()=>{},async()=>new Response(new Uint8Array(bytes.length))),/integrity mismatch/);
 assert.equal(await checkpointSize(c,url,asset),0);
});
