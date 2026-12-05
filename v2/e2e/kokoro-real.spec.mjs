import {test,expect} from '@playwright/test';
test('real Kokoro generates all four voices and regenerates offline after reload',async({page,context})=>{
 test.setTimeout(600000);
 await context.addInitScript(()=>{if(location.protocol==='http:')localStorage.setItem('em-language','"en"');});
 await page.goto('/#/settings');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
 await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller),{timeout:30000}).toBe(true);
 const panel=page.getByTestId('speech-pack');
 await panel.getByRole('button',{name:'Download voices for offline use'}).click();
 await expect(panel.getByRole('status')).toHaveText('Voice pack saved',{timeout:240000});
 async function generate(ids){
  return page.evaluate(async ids=>{
   const worker=new Worker(new URL('./kokoro-worker.js',document.baseURI),{type:'module'});
   const results=[];
   try{
    for(const voice of ids){
     const blob=await new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(Error('Real synthesis timed out')),120000);
      worker.onmessage=({data})=>{clearTimeout(timeout);if(data.error)reject(Error('Real synthesis failed: '+voice));else resolve(data.blob);};
      worker.onerror=e=>{clearTimeout(timeout);reject(Error(e.message||'Worker failed'));};
      worker.postMessage({id:results.length+1,text:'Good morning. I am learning English.',voice,speed:1});
     });
     const bytes=new Uint8Array(await blob.arrayBuffer());
     const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
     results.push({voice,size:bytes.length,magic:String.fromCharCode(...bytes.slice(0,4)),hash,nonzero:bytes.slice(44).some(x=>x!==0)});
    }
    return results;
   }finally{worker.terminate();}
  },ids);
 }
 const ids=['af_heart','am_michael','bf_emma','bm_george'];
 const online=await generate(ids);
 for(const result of online){expect(result.magic).toBe('RIFF');expect(result.size).toBeGreaterThan(4800);expect(result.nonzero).toBe(true);}
 expect(new Set(online.map(r=>r.hash)).size).toBe(4);
 await context.setOffline(true);
 await page.reload();
 await expect(panel.getByRole('status')).toHaveText('Voice pack saved');
 const offline=await generate(ids);
 for(const result of offline){expect(result.magic).toBe('RIFF');expect(result.size).toBeGreaterThan(4800);expect(result.nonzero).toBe(true);}
 expect(new Set(offline.map(r=>r.hash)).size).toBe(4);
 // Exercise the production Web Audio driver (not the worker alone) while offline.
 const preview=page.locator('.quick-action[data-audio-phase]');
 await page.getByRole('group',{name:'Choose pronunciation voice'}).locator('[data-voice-slot=bf_emma]').click();
 await preview.click();
 await expect(preview).toHaveAttribute('data-audio-phase','playing',{timeout:175000});
 await expect(preview).toHaveAttribute('data-audio-phase','completed',{timeout:30000});
 await expect(page.locator('.live-audio-dock,.live-audio-player')).toHaveCount(0);
 await context.setOffline(false);
});
