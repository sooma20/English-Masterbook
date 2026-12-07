import {test,expect} from '@playwright/test';
import {releaseServer} from './release-server.mjs';

test('real Kokoro generates all four voices and regenerates offline after reload',async({page,context,browserName})=>{
 test.setTimeout(900000);
 const server=await releaseServer();
 const diagnostics=[];
 page.on('console',m=>{if(m.text().startsWith('[Kokoro]')){diagnostics.push(m.text());console.log(m.text());}});
 page.on('pageerror',e=>diagnostics.push('Page error: '+e.message));
 await context.addInitScript(()=>{
  if(location.protocol!=='http:')return;
  localStorage.setItem('em-language','"en"');
  // Observe real native Worker traffic without replacing or mocking synthesis.
  const NativeWorker=window.Worker;
  window.__realKokoro=[];
  window.Worker=class extends NativeWorker{
   constructor(url,options){
    super(url,options);
    if(!String(url).includes('kokoro-worker.js'))return;
    this.__voices=new Map();
    this.addEventListener('message',async({data})=>{
     if(!data?.blob)return;
     const bytes=new Uint8Array(await data.blob.arrayBuffer());
     const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
     window.__realKokoro.push({voice:this.__voices.get(data.id),size:bytes.length,magic:String.fromCharCode(...bytes.slice(0,4)),hash,nonzero:bytes.slice(44).some(x=>x!==0)});
    });
   }
   postMessage(data,...rest){if(this.__voices&&data?.voice)this.__voices.set(data.id,data.voice);return super.postMessage(data,...rest);}
  };
 });
 try{
  await page.goto(server.base+'#/settings');
  await expect(page.locator('#page-title')).toHaveText('Settings');
  await expect(page.getByText('App files are ready for offline use.',{exact:true})).toBeVisible({timeout:60000});
  await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller),{timeout:30000}).toBe(true);
  const panel=page.getByTestId('speech-pack');
  await panel.getByRole('button',{name:'Download voices for offline use'}).click();
  await expect(panel.getByRole('status')).toHaveText('Voice pack saved',{timeout:240000});
  const preparationStarted=Date.now();
  await panel.getByRole('button',{name:'Prepare voice engine',exact:true}).click();
  await expect(panel.getByTestId('voice-preparation-state')).toHaveText('Voice engine prepared for this session.',{timeout:185000});
  console.log('Voice engine preparation ms:',Date.now()-preparationStarted);
  expect(await page.evaluate(()=>window.__realKokoro.length)).toBe(0);
  const ids=['af_heart','am_michael','bf_emma','bm_george'];
  async function generateAll(label){
   const group=page.getByRole('group',{name:'Choose pronunciation voice'});
   const preview=page.locator('.quick-action[data-audio-phase]');
   for(let i=0;i<ids.length;i++){
    const voice=ids[i];
    console.log('Real inline synthesis: '+voice);
    await page.getByRole('group',{name:'Choose accent'}).locator('[data-voice-accent='+ (voice.startsWith('b')?'en-GB':'en-US') +']').click();
    await expect(group.getByRole('button')).toHaveCount(2);
    await group.locator('[data-voice-slot='+voice+']').click();
    await expect(preview).toBeVisible();
    // Record transitions so a short clip cannot finish between polling intervals.
    await preview.evaluate(el=>{
     window.__audioPhases=[];
     const observer=new MutationObserver(()=>window.__audioPhases.push(el.dataset.audioPhase));
     observer.observe(el,{attributes:true,attributeFilter:['data-audio-phase']});
     window.__stopAudioObserver=()=>observer.disconnect();
    });
    const synthesisStarted=Date.now();
    await preview.click();
    await expect.poll(()=>page.evaluate(()=>window.__audioPhases.includes('playing')||window.__audioPhases.includes('error')),{timeout:185000}).toBe(true);
    expect(await page.evaluate(()=>window.__audioPhases.includes('playing')),'Actual playback for '+voice).toBe(true);
    if(i===0)console.log('First speech startup '+label+' ms:',Date.now()-synthesisStarted);
    await expect(preview).toHaveAttribute('data-audio-phase','completed',{timeout:30000});
    await expect.poll(()=>page.evaluate(()=>window.__realKokoro.length),{timeout:15000}).toBe(i+1);
    await page.evaluate(()=>window.__stopAudioObserver());
   }
   const results=await page.evaluate(()=>window.__realKokoro);
   expect(results.map(x=>x.voice)).toEqual(ids);
   for(const result of results){expect(result.magic).toBe('RIFF');expect(result.size).toBeGreaterThan(4800);expect(result.nonzero).toBe(true);}
   expect(new Set(results.map(x=>x.hash)).size).toBe(4);
   await expect(page.locator('.live-audio-dock,.live-audio-player')).toHaveCount(0);
  }
  await generateAll('prepared-online');
  // Repeated preview must play from the generated WAV, not run the model again.
  const preview=page.locator('.quick-action[data-audio-phase]');
  const before=diagnostics.filter(s=>s.includes('clip-cache-hit')).length;
  const started=Date.now();
  await preview.click();
  await expect(preview).toHaveAttribute('data-audio-phase','playing',{timeout:2000});
  console.log('Cached speech startup ms:',Date.now()-started);
  await expect(preview).toHaveAttribute('data-audio-phase','completed',{timeout:30000});
  expect(await page.evaluate(()=>window.__realKokoro.length)).toBe(4);
  expect(diagnostics.filter(s=>s.includes('clip-cache-hit')).length).toBe(before+1);
  // Keep the independent cold offline inference gate; clear generated clips only.
  // Check persisted audio after reload first, then explicitly remove the generated cache.
  await expect.poll(()=>page.evaluate(async()=>{
   const names=(await caches.keys()).filter(n=>n.startsWith('em-generated-speech-v1-'));
   const counts=await Promise.all(names.map(async n=>(await (await caches.open(n)).keys()).length));
   return counts.reduce((a,b)=>a+b,0);
  }),{timeout:15000}).toBe(4);
  if(browserName==='webkit')expect(diagnostics.some(s=>s.includes('phonemizer-ready')),'Actual eSpeak initialization in WebKit').toBe(true);
  // An isolated no-store origin is stopped, rather than using browser-specific
  // offline emulation that may block service-worker requests before interception.
  await server.stop();
  await expect(fetch(server.base,{signal:AbortSignal.timeout(3000)})).rejects.toThrow();
  await page.reload({timeout:60000});
  await expect(page.locator('#page-title')).toHaveText('Settings',{timeout:60000});
  await expect(panel.getByRole('status')).toHaveText('Voice pack saved',{timeout:60000});
  await preview.click();
  await expect(preview).toHaveAttribute('data-audio-phase','playing',{timeout:2000});
  await expect(preview).toHaveAttribute('data-audio-phase','completed',{timeout:30000});
  expect(await page.evaluate(()=>window.__realKokoro.length)).toBe(0);
  await page.evaluate(async()=>{for(const n of await caches.keys())if(n.startsWith('em-generated-speech-v1-'))await caches.delete(n);});
  await page.reload({timeout:60000});
  await expect(panel.getByRole('status')).toHaveText('Voice pack saved',{timeout:60000});
  await generateAll('cold-offline');
  if(browserName==='webkit')expect(diagnostics.filter(s=>s.includes('phonemizer-ready')).length,'Cold offline eSpeak initialization').toBeGreaterThanOrEqual(2);
 }catch(e){console.error('Kokoro stages: '+diagnostics.join(' | '));throw e;}
 finally{await server.stop();}
});
