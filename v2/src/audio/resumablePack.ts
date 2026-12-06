// Checkpoints are isolated from the playable cache and bound to the manifest hash.
export const CHECKPOINT_BYTES=4*1024*1024;
export type Asset={path:string;bytes:number;sha256:string};
type PartialCache=Pick<Cache,'match'|'put'|'delete'|'keys'>;
type Fetcher=(url:string,options:RequestInit)=>Promise<Response>;
function prefix(url:string,f:Asset){return url+'?em-part='+f.sha256+'&offset=';}
function partURL(url:string,f:Asset,offset:number){return prefix(url,f)+offset;}
export async function discardParts(cache:PartialCache,url:string,f:Asset){
 for(const request of await cache.keys())if(request.url.startsWith(prefix(url,f)))await cache.delete(request);
}
async function parts(cache:PartialCache,url:string,f:Asset){
 const chunks:Blob[]=[];let offset=0;
 while(offset<f.bytes){
  const res=await cache.match(partURL(url,f,offset));if(!res)break;
  const blob=await res.blob(),size=Math.min(CHECKPOINT_BYTES,f.bytes-offset);
  if(blob.size!==size)break;
  chunks.push(blob);offset+=size;
 }
 return {chunks,offset};
}
export async function checkpointSize(cache:PartialCache,url:string,f:Asset){return (await parts(cache,url,f)).offset;}
export async function verifyAsset(blob:Blob,f:Asset){
 if(blob.size!==f.bytes)return false;
 const digest=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')===f.sha256;
}
export async function downloadAsset(cache:PartialCache,url:string,f:Asset,signal:AbortSignal,progress:(bytes:number)=>void,request:Fetcher=fetch):Promise<{blob:Blob;contentType:string}>{
 let {chunks,offset}=await parts(cache,url,f);signal.throwIfAborted();progress(offset);
 let contentType='application/octet-stream';
 if(offset<f.bytes){
  const headers=new Headers();if(offset)headers.set('Range','bytes='+offset+'-');
  // Query bypasses the service worker's completed-file cache, never a third party.
  const response=await request(url+'?em-download=1',{cache:'no-store',signal,headers});
  if(!response.ok||response.redirected)throw Error('Voice asset unavailable');
  contentType=response.headers.get('Content-Type')||contentType;
  if(offset&&response.status===200){await discardParts(cache,url,f);chunks=[];offset=0;progress(0);}
  else if(offset&&response.status===206){
   if(response.headers.get('Content-Range')!=='bytes '+offset+'-'+(f.bytes-1)+'/'+f.bytes)throw Error('Invalid voice asset range');
  }else if(response.status!==200)throw Error('Unexpected voice asset response');
  if(!response.body)throw Error('Voice asset stream unavailable');
  const reader=response.body.getReader();let buffer=new Uint8Array(Math.min(CHECKPOINT_BYTES,f.bytes-offset)),used=0;
  try{
   while(true){
    signal.throwIfAborted();const {value,done}=await reader.read();if(done)break;
    let cursor=0;
    while(cursor<value.length){
     if(offset+used>=f.bytes)throw Error('Voice asset too large');
     const n=Math.min(buffer.length-used,value.length-cursor);
     buffer.set(value.subarray(cursor,cursor+n),used);used+=n;cursor+=n;
     if(used===buffer.length){
      const blob=new Blob([buffer]);await cache.put(partURL(url,f,offset),new Response(blob));
      chunks.push(blob);offset+=used;used=0;buffer=new Uint8Array(Math.min(CHECKPOINT_BYTES,f.bytes-offset));
     }
     progress(offset+used);
    }
   }
   if(offset!==f.bytes||used)throw Error('Incomplete voice asset');
  }finally{try{await reader.cancel();}catch{}reader.releaseLock();}
 }
 signal.throwIfAborted();const blob=new Blob(chunks,{type:contentType});
 if(!await verifyAsset(blob,f)){await discardParts(cache,url,f);throw Error('Voice asset integrity mismatch');}
 return {blob,contentType};
}
