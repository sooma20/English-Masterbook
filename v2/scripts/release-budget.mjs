import {readdir,readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
const files=await readdir('dist/assets');const assets=[];
for(const name of files.filter(f=>/\.(js|css)$/.test(f))){const b=await readFile(join('dist/assets',name));assets.push({name,bytes:b.length,gzip:gzipSync(b).length});}
const sum=assets.reduce((a,x)=>a+x.gzip,0),largest=Math.max(...assets.map(a=>a.gzip));
const budget={totalGzip:600*1024,largestGzip:350*1024};
// Manifest proves that the assistant question body is not in the static
// entry dependency graph. Total budget still includes all lazy chunks.
const manifest=JSON.parse(await readFile('dist/.vite/manifest.json','utf8'));
const initial=new Set(),visited=new Set();
function visit(key){if(visited.has(key))return;visited.add(key);const chunk=manifest[key];if(!chunk)throw Error('Missing manifest chunk '+key);initial.add(chunk.file);for(const css of chunk.css??[])initial.add(css);for(const dep of chunk.imports??[])visit(dep);}
for(const [key,chunk] of Object.entries(manifest))if(chunk.isEntry)visit(key);
const lazyAssistant=Object.entries(manifest).find(([key])=>key.endsWith('/AssistantPage.tsx'));
if(!lazyAssistant||visited.has(lazyAssistant[0])||initial.has(lazyAssistant[1].file))throw Error('Assistant question view must remain lazy');
const exampleBank=Object.entries(manifest).find(([key])=>key.endsWith('/examples-bank.json'));
if(!exampleBank||visited.has(exampleBank[0])||initial.has(exampleBank[1].file))throw Error('Curriculum example bank must remain lazy');
const initialGzip=assets.filter(x=>initial.has('assets/'+x.name)).reduce((n,x)=>n+x.gzip,0);
const result={budget,totalGzip:sum,largestGzip:largest,initialGzip,assistantViewLazy:true,examplesBankLazy:true,assets:assets.sort((a,b)=>b.gzip-a.gzip)};
console.log(JSON.stringify(result,null,2));await mkdir('release-reports',{recursive:true});await writeFile('release-reports/bundle-budget.json',JSON.stringify(result,null,2));
if(!assets.length||sum>budget.totalGzip||largest>budget.largestGzip)throw Error('Production bundle exceeds release budget');
