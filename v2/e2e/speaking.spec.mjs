import {test,expect} from '@playwright/test';
import {installKokoroFixture} from './kokoro-fixture.mjs';
async function install(context,{local=false,denied=false}={}){
 await installKokoroFixture(context);
 await context.addInitScript(({local,denied})=>{
  const state={requests:0,stops:0,recordings:0,recognitions:0,localFlags:[]};
  window.__speakingTest=state;
  Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:async constraints=>{
   state.requests++;if(denied)throw new DOMException('denied','NotAllowedError');
   if(constraints.video!==false||constraints.audio!==true)throw Error('unexpected capture');
   const track={readyState:'live',stop(){if(this.readyState==='live'){state.stops++;this.readyState='ended';}}};
   return {getTracks:()=>[track],getAudioTracks:()=>[track]};
  }}});
  class Recorder{
   state='inactive';mimeType='audio/wav';
   start(){state.recordings++;this.state='recording';}
   stop(){if(this.state==='inactive')return;this.state='inactive';
    // Synthetic WAV-shaped fixture for deterministic lifecycle tests, not a real microphone.
    this.ondataavailable?.({data:new Blob([new Uint8Array(48)],{type:this.mimeType})});this.onstop?.();
   }
  }
  Object.defineProperty(window,'MediaRecorder',{configurable:true,value:Recorder});
  class CloudOnly{start(){state.recognitions++;throw Error('cloud must never start');}}
  class OnDevice{
   processLocally=false;
   static async available(o){state.localFlags.push(o.processLocally);return o.processLocally===true?'available':'unavailable';}
   start(){if(this.processLocally!==true)throw Error('non-local recognition');state.recognitions++;
    this.onresult?.({results:[{isFinal:true,0:{transcript:'Hello. Can I have a small coffee, please?'}}]});
   }
   stop(){this.onend?.();}
   abort(){}
  }
  Object.defineProperty(window,'SpeechRecognition',{configurable:true,value:local?OnDevice:CloudOnly});
  Object.defineProperty(window,'webkitSpeechRecognition',{configurable:true,value:undefined});
 },{local,denied});
}
async function open(page){
 await page.goto('/#/conversations?lesson=coffee');
 await page.getByRole('button',{name:'Listen & repeat',exact:true}).click();
 return page.getByRole('region',{name:'Speaking practice'});
}
test('speaking records and deletes a local clip, and stops the microphone on leaving practice',async({page,context})=>{
 await install(context);
 const card=await open(page);
 await expect(card.getByText(/On-device speech recognition is unavailable/)).toBeVisible();
 await card.getByRole('button',{name:'Listen to original'}).click();
 await expect(card.locator('button.audio')).toHaveAttribute('data-audio-phase','playing');
 await page.evaluate(()=>window.__kokoroTest.end());
 await card.getByRole('button',{name:'Start recording'}).click();
 await expect(card.getByText(/Recording — maximum/)).toBeVisible();
 await card.getByRole('button',{name:'Stop recording'}).click();
 await expect(card.locator('audio')).toHaveAttribute('src',/^blob:/);
 await expect.poll(()=>page.evaluate(()=>window.__speakingTest.stops)).toBe(1);
 await card.getByRole('button',{name:'Delete recording'}).click();
 await expect(card.locator('audio')).toHaveCount(0);
 await card.getByRole('button',{name:'Start recording'}).click();
 await expect(card.getByText(/Recording — maximum/)).toBeVisible();
 await page.getByRole('button',{name:'Read',exact:true}).click();
 await expect(card).toHaveCount(0);
 await expect.poll(()=>page.evaluate(()=>window.__speakingTest.stops)).toBe(2);
 expect(await page.evaluate(()=>window.__speakingTest.recognitions)).toBe(0);
});
test('optional recognition only runs locally and reports text match; denied microphone is recoverable',async({page,context})=>{
 await install(context,{local:true});
 const card=await open(page);
 await expect(card.getByText('Speech recognition runs on your device.')).toBeVisible();
 await card.getByRole('button',{name:'Start recording'}).click();
 await expect.poll(()=>page.evaluate(()=>window.__speakingTest.recognitions)).toBe(1);
 await card.getByRole('button',{name:'Stop recording'}).click();
 await expect(card.getByText('Text match: 100%')).toBeVisible();
 await expect(card.getByText(/not a pronunciation or accent score/)).toBeVisible();
 expect(await page.evaluate(()=>window.__speakingTest.localFlags.every(v=>v===true))).toBe(true);
 await card.getByRole('button',{name:'Next sentence'}).click();
 await expect(card.locator('audio')).toHaveCount(0);
 await expect(card.getByText('Text match: 100%')).toHaveCount(0);
 await page.evaluate(()=>{navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('denied','NotAllowedError');};});
 await card.getByRole('button',{name:'Start recording'}).click();
 await expect(card.getByRole('alert')).toContainText('Microphone permission was denied');
 await expect(card.getByRole('button',{name:'Start recording'})).toBeEnabled();
});

test('standalone speaking studio filters topics, records locally and releases microphone on route change',async({page,context})=>{
 await install(context);
 await page.goto('/#/learn');
 await page.getByRole('group',{name:'Learning hub view'}).getByRole('button',{name:'Skills',exact:true}).click();
 await page.getByRole('button',{name:/^Speaking Listen, record and compare/}).click();
 await expect(page).toHaveURL(/#\/speaking$/);
 await page.getByRole('button',{name:'A1',exact:true}).click();
 await page.getByRole('textbox',{name:'Search speaking topics'}).fill('coffee');
 await page.getByRole('button',{name:/Ordering coffee/}).click();
 await expect(page).toHaveURL(/speaking.*lesson=coffee/);
 const card=page.getByRole('region',{name:'Speaking practice'});
 await expect(card.getByRole('heading',{name:'Hello. Can I have a small coffee, please?'})).toBeVisible();
 await card.getByRole('button',{name:'Start recording'}).click();
 await expect(card.getByText(/Recording — maximum/)).toBeVisible();
 await page.getByRole('button',{name:'Open conversation',exact:true}).click();
 await expect(page).toHaveURL(/conversations.*lesson=coffee/);
 await expect.poll(()=>page.evaluate(()=>window.__speakingTest.stops)).toBe(1);
 await page.getByRole('button',{name:'Open speaking studio',exact:true}).click();
 await expect(card.locator('audio')).toHaveCount(0);
 expect(await page.evaluate(()=>window.__speakingTest.recognitions)).toBe(0);
});
