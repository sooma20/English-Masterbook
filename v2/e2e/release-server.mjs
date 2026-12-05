import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
const root=resolve('dist'),prefix='/English-Masterbook/';
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png','.json':'application/json','.mjs':'text/javascript; charset=utf-8','.wasm':'application/wasm'};
export async function releaseServer(){
 let revision=1,stopped=false;
 const server=createServer(async(req,res)=>{
  try{
   const pathname=new URL(req.url,'http://localhost').pathname;
   if(!['GET','HEAD'].includes(req.method)||!pathname.startsWith(prefix)){res.writeHead(404);res.end();return;}
   const relative=decodeURIComponent(pathname.slice(prefix.length))||'index.html',file=resolve(root,relative);
   if(!file.startsWith(root+sep)){res.writeHead(404);res.end();return;}
   let bytes=await readFile(file);
   if(relative==='sw.js'&&revision===2){const text=bytes.toString('utf8').replace(/const CACHE=PREFIX\+'([a-f0-9]+)';/,"const CACHE=PREFIX+'$1-test-upgrade';");bytes=Buffer.from(text);}
   res.writeHead(200,{'Content-Type':mime[extname(file)]??'application/octet-stream','Cache-Control':'no-store','Content-Length':bytes.length});res.end(req.method==='HEAD'?undefined:bytes);
  }catch{res.writeHead(404);res.end();}
 });
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 const origin='http://127.0.0.1:'+server.address().port;
 return {origin,base:origin+prefix,upgrade(){revision=2;},async stop(){if(stopped)return;stopped=true;await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});}};
}
