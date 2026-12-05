import {readdir,readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {deflateSync,inflateSync} from 'node:zlib';
// Derive deployment icons from the approved, optimized Concept 2 raster asset.
// No image library, network dependency, or old graduation-cap generator.
const signature=Buffer.from([137,80,78,71,13,10,26,10]);
function crc32(b){let c=0xffffffff;for(const v of b){c^=v;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function chunk(type,data){const t=Buffer.from(type),length=Buffer.alloc(4),crc=Buffer.alloc(4);length.writeUInt32BE(data.length);crc.writeUInt32BE(crc32(Buffer.concat([t,data])));return Buffer.concat([length,t,data,crc]);}
function decodeBrand(b){
 if(!b.subarray(0,8).equals(signature)||b.readUInt32BE(16)!==192||b.readUInt32BE(20)!==192||b[24]!==8||b[25]!==3||b[28]!==0)throw Error('Invalid approved brand PNG');
 let palette=null,parts=[];
 for(let p=8;p+12<=b.length;){const n=b.readUInt32BE(p),kind=b.toString('ascii',p+4,p+8),data=b.subarray(p+8,p+8+n);if(p+n+12>b.length)throw Error('Invalid brand PNG chunk');if(kind==='PLTE')palette=data;if(kind==='IDAT')parts.push(data);p+=n+12;}
 const size=192,raw=inflateSync(Buffer.concat(parts)),indices=Buffer.alloc(size*size);if(!palette||raw.length!==size*(size+1))throw Error('Invalid brand PNG pixels');
 function paeth(a,b,c){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;}
 for(let y=0;y<size;y++){const filter=raw[y*(size+1)];if(filter>4)throw Error('Unsupported brand PNG filter');for(let x=0;x<size;x++){const i=y*size+x,a=x?indices[i-1]:0,b=y?indices[i-size]:0,c=x&&y?indices[i-size-1]:0,predict=filter===1?a:filter===2?b:filter===3?Math.floor((a+b)/2):filter===4?paeth(a,b,c):0;indices[i]=(raw[y*(size+1)+1+x]+predict)&255;}}
 const rgb=Buffer.alloc(size*size*3);for(let i=0;i<indices.length;i++){const p=indices[i]*3;if(p+2>=palette.length)throw Error('Invalid palette index');rgb.set(palette.subarray(p,p+3),i*3);}return rgb;
}
function icon(n,rgb,maskable=false){
 const raw=Buffer.alloc((n*3+1)*n),size=192,extent=maskable?Math.floor(n*.68):n,offset=(n-extent)/2;
 const sample=(x,y,k)=>rgb[(Math.max(0,Math.min(size-1,y))*size+Math.max(0,Math.min(size-1,x)))*3+k];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const u=(x-offset+.5)/extent,v=(y-offset+.5)/extent,inside=u>=0&&u<=1&&v>=0&&v<=1;
  const sx=u*size-.5,sy=v*size-.5,ix=Math.floor(sx),iy=Math.floor(sy),fx=sx-ix,fy=sy-iy;
  const edge=maskable?Math.max(0,Math.min(1,Math.min(u,v,1-u,1-v)*25)):1;
  for(let k=0;k<3;k++){
   const bg=(1-x/(n-1))*(1-y/(n-1))*sample(0,0,k)+(x/(n-1))*(1-y/(n-1))*sample(size-1,0,k)+(1-x/(n-1))*(y/(n-1))*sample(0,size-1,k)+(x/(n-1))*(y/(n-1))*sample(size-1,size-1,k);
   const color=inside?((1-fy)*((1-fx)*sample(ix,iy,k)+fx*sample(ix+1,iy,k))+fy*((1-fx)*sample(ix,iy+1,k)+fx*sample(ix+1,iy+1,k))):bg;
   raw[y*(n*3+1)+1+x*3+k]=Math.round(maskable?color*edge+bg*(1-edge):color);
  }
 }
 const h=Buffer.alloc(13);h.writeUInt32BE(n,0);h.writeUInt32BE(n,4);h[8]=8;h[9]=2;return Buffer.concat([signature,chunk('IHDR',h),chunk('IDAT',deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
const root='dist',source=await readFile(join(root,'brand','masterbook-mark.png'));
if(createHash('sha256').update(source).digest('hex')!=='14d99c4f509795b3c5c4c7ed6cbbb36fb31d992067ec5538cd05709982984caf')throw Error('Approved logo source changed');
const pixels=decodeBrand(source);await mkdir(join(root,'icons'),{recursive:true});
for(const n of [32,180,192,512])await writeFile(join(root,'icons','icon-'+n+'.png'),n===192?source:icon(n,pixels));
await writeFile(join(root,'icons','maskable-512.png'),icon(512,pixels,true));
async function walk(dir,prefix=''){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=prefix+e.name;if(e.isDirectory()){if(p!=='kokoro-pack')out.push(...await walk(join(dir,e.name),p+'/'));}else if(p!=='sw.js'&&!p.endsWith('.map'))out.push(p);}return out;}
const files=(await walk(root)).sort(),digests={};const hash=createHash('sha256');for(const f of files){const bytes=await readFile(join(root,f));hash.update(f);hash.update(bytes);digests[f]=createHash('sha256').update(bytes).digest('hex');}const template=await readFile('scripts/sw.template.js','utf8');hash.update(template);const version=hash.digest('hex').slice(0,16);await writeFile(join(root,'sw.js'),template.replace('__BUILD_ID__',version).replace('__PRECACHE__',JSON.stringify(files)).replace('__DIGESTS__',JSON.stringify(digests)));console.log('PWA build '+version+': '+files.length+' cached assets');
