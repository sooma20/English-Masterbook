import {readdir,readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {deflateSync} from 'node:zlib';
// Generate deterministic PNG icons without external tools.
function crc32(b){let c=0xffffffff;for(const v of b){c^=v;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function chunk(type,data){const t=Buffer.from(type),length=Buffer.alloc(4),crc=Buffer.alloc(4);length.writeUInt32BE(data.length);crc.writeUInt32BE(crc32(Buffer.concat([t,data])));return Buffer.concat([length,t,data,crc]);}
function icon(n){const raw=Buffer.alloc((n*3+1)*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=x/n,b=y/n;const cap=Math.abs(a-.5)/.27+Math.abs(b-.39)/.115<=1;const book=b>=.50&&b<=.69&&Math.abs(a-.5)<=.19&&b<=.69-Math.abs(a-.5)*.20;const tassel=a>=.73&&a<=.76&&b>=.39&&b<=.63;const color=cap||book||tassel?[255,255,255]:[89,67,198];const i=y*(n*3+1)+1+x*3;raw.set(color,i);}const h=Buffer.alloc(13);h.writeUInt32BE(n,0);h.writeUInt32BE(n,4);h[8]=8;h[9]=2;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',h),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);}
const root='dist';await mkdir(join(root,'icons'),{recursive:true});for(const n of [180,192,512])await writeFile(join(root,'icons','icon-'+n+'.png'),icon(n));
async function walk(dir,prefix=''){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=prefix+e.name;if(e.isDirectory())out.push(...await walk(join(dir,e.name),p+'/'));else if(p!=='sw.js'&&!p.endsWith('.map'))out.push(p);}return out;}
const files=(await walk(root)).sort();const hash=createHash('sha256');for(const f of files){hash.update(f);hash.update(await readFile(join(root,f)));}const template=await readFile('scripts/sw.template.js','utf8');hash.update(template);const version=hash.digest('hex').slice(0,16);await writeFile(join(root,'sw.js'),template.replace('__BUILD_ID__',version).replace('__PRECACHE__',JSON.stringify(files)));console.log('PWA build '+version+': '+files.length+' cached assets');
