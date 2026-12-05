import {test,expect} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const candidateVersion='v'+JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8')).version;
const digest=b=>createHash('sha256').update(b).digest('hex');
// Decode PNGs on a dedicated blank page (no app CSP or storage is modified).
// Only per-channel rounding of up to 2/255 is accepted, with a small total
// budget. Any larger difference or changed image size fails the test.
async function compare(decoder,baseline,candidate){
 return decoder.evaluate(async ({a,b})=>{
  async function pixels(data){
   const image=new Image();image.src='data:image/png;base64,'+data;
   await image.decode();
   const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
   const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);
   return {width:canvas.width,height:canvas.height,data:ctx.getImageData(0,0,canvas.width,canvas.height).data};
  }
  const x=await pixels(a),y=await pixels(b);
  if(x.width!==y.width||x.height!==y.height)return {sameDimensions:false,baseline:[x.width,x.height],candidate:[y.width,y.height]};
  let changed=0,significant=0,maxDelta=0;
  for(let i=0;i<x.data.length;i+=4){let d=0;for(let k=0;k<4;k++)d=Math.max(d,Math.abs(x.data[i+k]-y.data[i+k]));if(d)changed++;if(d>2)significant++;maxDelta=Math.max(maxDelta,d);}
  return {sameDimensions:true,width:x.width,height:x.height,changed,significant,maxDelta,ratio:changed/(x.width*x.height)};
 },{a:baseline.toString('base64'),b:candidate.toString('base64')});
}
async function geometry(page,selector){
 return page.locator(selector).evaluate(el=>[el,...el.querySelectorAll('button')].map(node=>{const r=node.getBoundingClientRect(),s=getComputedStyle(node);return {text:node.innerText,ariaCurrent:node.getAttribute('aria-current'),x:r.x,y:r.y,width:r.width,height:r.height,display:s.display,background:s.backgroundColor,color:s.color,font:s.fontSize};}));
}
test('classic rollback retains immutable navigation and Learning Hub geometry and pixels',async({browser},testInfo)=>{
 test.skip(!process.env.EM_VISUAL_BASELINE,'Requires separately built immutable baseline; CI supplies it');
 const decoderContext=await browser.newContext(),decoder=await decoderContext.newPage();
 try{
 for(const [lang,theme] of [['en','light'],['ar','dark']]){
  const options={...testInfo.project.use,reducedMotion:'reduce',serviceWorkers:'block'};
  const old=await browser.newContext({...options,baseURL:'http://127.0.0.1:4174'}),next=await browser.newContext({...options,baseURL:'http://127.0.0.1:4173'});
  try{
   for(const c of [old,next])await c.addInitScript(({lang,theme})=>{if(location.protocol==='http:'){localStorage.setItem('em-language',JSON.stringify(lang));localStorage.setItem('em-theme-v1',JSON.stringify(theme));localStorage.setItem('em-layout-mode-v1','classic');}},{lang,theme});
   const a=await old.newPage(),b=await next.newPage();
   await a.goto('/#/learn');await b.goto('/#/learn');
   for(const [p,version] of [[a,'v2.5.5'],[b,candidateVersion]]){
    await expect(p.locator('.ui-feature-grid')).toBeVisible();await expect(p.locator('html')).toHaveAttribute('data-theme',theme);await expect(p.locator('html')).toHaveAttribute('lang',lang);await expect(p.locator('.app-nav button[aria-current=page]')).toHaveText(lang==='ar'?'تعلّم':'Learn');await expect(p.locator('.brand-copy small')).toHaveText(version);
    await p.evaluate(async()=>{await document.fonts.ready;window.scrollTo(0,0);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
   }
   for(const selector of ['.app-nav','.ui-feature-grid']){
    const x=await geometry(a,selector),y=await geometry(b,selector);expect(y.length).toBe(x.length);
    for(let i=0;i<x.length;i++){for(const field of ['x','y','width','height'])expect(Math.abs(x[i][field]-y[i][field]),lang+' '+theme+' '+selector+' '+field).toBeLessThanOrEqual(0.25);for(const field of ['text','ariaCurrent','display','background','color','font'])expect(y[i][field]).toEqual(x[i][field]);}
   }
   // Intentional branding change: verify new artwork independently, mask only the
   // logo and version label in the strict unchanged-layout comparison.
   const oldMark=await a.locator('.brand-mark').boundingBox(),newMark=await b.locator('.brand-mark').boundingBox();
   expect(newMark).toEqual(oldMark);
   const logo=b.locator('.brand-mark img');await expect(logo).toHaveAttribute('src','./brand/masterbook-mark.png');
   await expect.poll(()=>logo.evaluate(el=>el.complete&&el.naturalWidth===192&&el.naturalHeight===192)).toBe(true);
   await testInfo.attach(lang+'-'+theme+'-approved-logo',{body:await logo.screenshot(),contentType:'image/png'});
   const capture=p=>p.screenshot({fullPage:true,animations:'disabled',caret:'hide',mask:[p.locator('.brand-copy small'),p.locator('.brand-mark')],maskColor:'#ff00ff'});
   const x=await capture(a),y=await capture(b);
   await testInfo.attach(lang+'-'+theme+'-baseline',{body:x,contentType:'image/png'});await testInfo.attach(lang+'-'+theme+'-candidate',{body:y,contentType:'image/png'});
   const diff=await compare(decoder,x,y);
   await testInfo.attach(lang+'-'+theme+'-pixel-comparison',{body:JSON.stringify({...diff,baselineSha256:digest(x),candidateSha256:digest(y)},null,2),contentType:'application/json'});
   expect(diff.sameDimensions,lang+' '+theme+' dimensions').toBe(true);
   expect(diff.significant,lang+' '+theme+' pixels with a channel difference > 2/255').toBe(0);
   expect(diff.ratio,lang+' '+theme+' minor rounding budget').toBeLessThanOrEqual(0.001);
  }finally{await old.close();await next.close();}
 }
 }finally{await decoderContext.close();}
});
