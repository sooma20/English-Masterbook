import {readdir,readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
const files=await readdir('dist/assets');const assets=[];
for(const name of files.filter(f=>/\.(js|css)$/.test(f))){const b=await readFile(join('dist/assets',name));assets.push({name,bytes:b.length,gzip:gzipSync(b).length});}
const sum=assets.reduce((a,x)=>a+x.gzip,0),largest=Math.max(...assets.map(a=>a.gzip));
const budget={totalGzip:600*1024,largestGzip:350*1024};
const result={budget,totalGzip:sum,largestGzip:largest,assets:assets.sort((a,b)=>b.gzip-a.gzip)};
console.log(JSON.stringify(result,null,2));await mkdir('release-reports',{recursive:true});await writeFile('release-reports/bundle-budget.json',JSON.stringify(result,null,2));
if(!assets.length||sum>budget.totalGzip||largest>budget.largestGzip)throw Error('Production bundle exceeds release budget');
