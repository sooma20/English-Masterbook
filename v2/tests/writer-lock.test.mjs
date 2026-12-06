import test from 'node:test';
import assert from 'node:assert/strict';
import {acquireWriter,writerLock} from '../src/storage.ts';

test('a briefly busy native lock can be acquired before mounting the writer',async()=>{
 let grant,options;const calls=[];
 const locks={request(name,opts,callback){assert.equal(name,writerLock);options=opts;grant=callback;return new Promise(()=>{});}};
 const acquired=new Promise(resolve=>acquireWriter(locks,writerLock,w=>{calls.push(w);resolve(w);},1000));
 assert.equal(options.mode,'exclusive');assert.equal(options.ifAvailable,undefined);assert.equal(options.steal,undefined);assert.deepEqual(calls,[]);
 grant({name:writerLock,mode:'exclusive'});
 assert.equal(await acquired,true);assert.deepEqual(calls,[true]);assert.equal(options.signal.aborted,false);
});
test('a persistently held lock cancels its pending request and mounts read-only once',async()=>{
 let callback,signal;const calls=[];
 const locks={request(name,opts,fn){callback=fn;signal=opts.signal;return new Promise((resolve,reject)=>signal.addEventListener('abort',()=>reject(signal.reason),{once:true}));}};
 const acquired=new Promise(resolve=>acquireWriter(locks,writerLock,w=>{calls.push(w);resolve(w);},15));
 assert.equal(await acquired,false);assert.equal(signal.aborted,true);
 // Even a late callback cannot turn an existing read-only snapshot into a writer.
 callback({name:writerLock,mode:'exclusive'});await Promise.resolve();assert.deepEqual(calls,[false]);
});
test('unsupported, rejected and synchronous failure cases fail closed',async()=>{
 for(const locks of [undefined,{request(){return Promise.reject(Error('unavailable'));}},{request(){throw Error('unavailable');}}]){
  const calls=[];const value=await new Promise(resolve=>acquireWriter(locks,writerLock,w=>{calls.push(w);resolve(w);},1000));assert.equal(value,false);assert.deepEqual(calls,[false]);
 }
});
