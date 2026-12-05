import {mkdtemp,mkdir,readFile,writeFile,copyFile,readdir,rm,stat} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root='dist/kokoro-pack/v1';
const revision='1939ad2a8e416c0acfeecc08a694d14ef25f2231';
const model='onnx-community/Kokoro-82M-v1.0-ONNX';
const ort='1.22.0-dev.20250409-89f8206ba4'; // Upstream kokoro-js 1.2.1 lockfile.
const temp=await mkdtemp(join(tmpdir(),'em-kokoro-'));
const npm=process.platform==='win32'?'npm.cmd':'npm';
async function unpack(spec,name){
 const dest=join(temp,name);await mkdir(dest);
 const result=JSON.parse(execFileSync(npm,['pack',spec,'--json','--ignore-scripts','--pack-destination',dest],{encoding:'utf8',shell:process.platform==='win32'}));
 execFileSync('tar',['-xzf',join(dest,result[0].filename),'-C',dest]);
 return join(dest,'package');
}
const entries=[];
async function add(path,bytes){
 if(!bytes.length)throw Error('Empty asset '+path);
 await mkdir(dirname(join(root,path)),{recursive:true});await writeFile(join(root,path),bytes);
 entries.push({path,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});
}
async function download(path){
 const url='https://huggingface.co/'+model+'/resolve/'+revision+'/'+path;
 const response=await fetch(url,{signal:AbortSignal.timeout(180000)});
 if(!response.ok)throw Error('Kokoro asset download '+path+' '+response.status);
 const data=Buffer.from(await response.arrayBuffer());
 if(path.endsWith('.onnx')&&data.length<50_000_000)throw Error('Unexpected model file');
 await add('model/'+path,data);
}
try{
 await mkdir(root,{recursive:true});
 const kokoro=await unpack('kokoro-js@1.2.1','kokoro');
 const runtime=await unpack('onnxruntime-web@'+ort,'ort');
 await add('kokoro.web.js',await readFile(join(kokoro,'dist/kokoro.web.js')));
 await add('KOKORO-LICENSE.txt',await readFile(join(kokoro,'LICENSE')));
 await add('ORT-LICENSE.txt',await readFile(join(runtime,'LICENSE')));
 const files=(await readdir(join(runtime,'dist'))).filter(name=>/^ort-wasm-simd-threaded.*\.(mjs|wasm)$/.test(name));
 if(!files.some(x=>x.endsWith('.wasm'))||!files.some(x=>x.endsWith('.mjs')))throw Error('Matching ORT assets missing');
 for(const file of files)await add('wasm/'+file,await readFile(join(runtime,'dist',file)));
 for(const path of ['config.json','tokenizer.json','tokenizer_config.json','onnx/model_quantized.onnx','voices/af_heart.bin','voices/am_michael.bin','voices/bf_emma.bin','voices/bm_george.bin'])await download(path);
 await writeFile(join(root,'manifest.json'),JSON.stringify({version:1,revision,runtime:'kokoro-js@1.2.1',files:entries},null,2));
 console.log('Kokoro optional asset pack:',entries.length,'files',entries.reduce((a,x)=>a+x.bytes,0),'bytes');
}finally{await rm(temp,{recursive:true,force:true});}
