import {mkdtemp,mkdir,readFile,writeFile,readdir,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
const root='dist/kokoro-pack/v6';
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
 // Build a real CPU-only browser bundle from the pinned upstream packages.
 // Avoid the JSEP runtime and its costly WebKit compilation; do not override
 // global runtime symbols or mix tensor constructors across bundles.
 const deps=join(temp,'browser-deps');
 await mkdir(deps);
 execFileSync(npm,['install','--prefix',deps,'--ignore-scripts','--no-audit','--no-fund','--omit=optional','--save-exact','kokoro-js@1.2.1','@huggingface/transformers@3.5.1','phonemizer@1.2.1','onnxruntime-web@'+ort],{stdio:'inherit',shell:process.platform==='win32'});
 const modules=join(deps,'node_modules');
 const cpu=join(modules,'onnxruntime-web','dist','ort.wasm.min.mjs');
 const transformers=join(modules,'@huggingface','transformers','src','transformers.js');
 const built=await build({
  stdin:{contents:"export {KokoroTTS,env} from 'kokoro-js'; export {env as transformersEnv} from '@huggingface/transformers'; export {phonemize as probePhonemizer} from 'phonemizer';",resolveDir:deps,sourcefile:'kokoro-cpu-entry.js'},
  bundle:true,platform:'browser',format:'esm',target:'es2022',minify:true,write:false,legalComments:'inline',
  plugins:[{name:'pinned-cpu-runtime',setup(b){
   b.onResolve({filter:/^@huggingface\/transformers$/},()=>({path:transformers}));
   b.onResolve({filter:/^onnxruntime-web$/},()=>({path:cpu}));
   b.onResolve({filter:/^onnxruntime-common$/},()=>({path:cpu}));
   b.onResolve({filter:/^onnxruntime-node$/},()=>({path:'empty-node',namespace:'em-empty'}));
   b.onLoad({filter:/.*/,namespace:'em-empty'},()=>({contents:'export default {};',loader:'js'}));
  }}]
 });
 await add('kokoro.cpu.js',built.outputFiles[0].contents);
 await add('TRANSFORMERS-LICENSE.txt',await readFile(join(modules,'@huggingface','transformers','LICENSE')));
 await add('KOKORO-LICENSE.txt',await readFile(join(kokoro,'LICENSE')));
 // Some onnxruntime-web npm distributions omit the root LICENSE file.
 // Preserve the upstream MIT license even when it is absent from the tarball.
 // Source: https://github.com/microsoft/onnxruntime/blob/main/LICENSE
 const ortPackage=JSON.parse(await readFile(join(runtime,'package.json'),'utf8'));
 if(ortPackage.name!=='onnxruntime-web'||ortPackage.version!==ort||ortPackage.license!=='MIT')throw Error('Unexpected ONNX runtime identity or license');
 const ortRoot=await readdir(runtime);
 const ortLicense=ortRoot.find(name=>/^licen[cs]e(?:\.(?:txt|md))?$/i.test(name));
 const license=ortLicense?await readFile(join(runtime,ortLicense)):Buffer.from("MIT License\n\nCopyright (c) Microsoft Corporation\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n",'utf8');
 await add('ORT-LICENSE.txt',license);
 console.log('ONNX license:',ortLicense??'bundled upstream MIT license');
 for(const notice of ortRoot.filter(name=>/^(?:third[-_ ]?party[-_ ]?notices?|notices?)(?:\.(?:txt|md))?$/i.test(name)))await add('ORT-'+notice,await readFile(join(runtime,notice)));
 // Preserve all WASM files required by the original bundled ONNX runtime.
 const files=(await readdir(join(runtime,'dist'))).filter(name=>/^ort-wasm-simd-threaded.*\.(mjs|wasm)$/.test(name));
 if(!files.some(x=>x.endsWith('.wasm'))||!files.some(x=>x.endsWith('.mjs')))throw Error('Matching ORT assets missing');
 for(const file of files)await add('wasm/'+file,await readFile(join(runtime,'dist',file)));
 for(const path of ['config.json','tokenizer.json','tokenizer_config.json','onnx/model_quantized.onnx','voices/af_heart.bin','voices/am_michael.bin','voices/bf_emma.bin','voices/bm_george.bin'])await download(path);
 await writeFile(join(root,'manifest.json'),JSON.stringify({version:6,revision,runtime:'kokoro-js@1.2.1',files:entries},null,2));
 console.log('Kokoro optional asset pack:',entries.length,'files',entries.reduce((a,x)=>a+x.bytes,0),'bytes');
}finally{await rm(temp,{recursive:true,force:true});}
