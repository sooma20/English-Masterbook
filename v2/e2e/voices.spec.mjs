import {test,expect} from '@playwright/test';
test.beforeEach(async({context})=>{await context.addInitScript(()=>{
 if(location.protocol!=='http:')return;
 localStorage.setItem('em-language','"en"');
 const voice=(id,name,lang,localService=true)=>({voiceURI:id,name,lang,localService,default:false});
 let voices=[voice('us-1','Ava Enhanced','en-US'),voice('us-2','Alex','en-US'),voice('gb-1','Daniel Enhanced','en-GB'),voice('gb-2','Kate Premium','en-GB'),voice('remote','Remote Neural','en-US',false)];
 let current=null;
 class FakeUtterance{constructor(text){this.text=text;this.lang='';this.rate=1;}}
 const synth=new EventTarget();Object.assign(synth,{getVoices:()=>voices,speak(u){current=u;u.onstart?.();},cancel(){const old=current;current=null;old?.onerror?.({error:'canceled'});},pause(){},resume(){}});
 Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:FakeUtterance});Object.defineProperty(window,'speechSynthesis',{configurable:true,value:synth});
 window.__voiceTest={chosen:()=>current?.voice?.voiceURI??null,shrink(){voices=[voices[0]];synth.dispatchEvent(new Event('voiceschanged'));}};
});});
test('four real local choices, saved selection and consistent speech across routes',async({page})=>{
 await page.goto('/#/settings');const group=page.getByRole('group',{name:'Choose pronunciation voice'});await expect(group.getByRole('button')).toHaveCount(4);await expect(group.getByText('Remote Neural')).toHaveCount(0);
 const kate=group.getByRole('button',{name:/Kate Premium/});await kate.click();await expect(kate).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Test pronunciation'}).click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('gb-2');
 await page.reload();await expect(kate).toHaveAttribute('aria-pressed','true');
 await page.goto('/#/lesson?lesson=verbs-0-1');await page.locator('.lesson-card > button.audio').click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('gb-2');
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=dictation');await page.locator('.exercise-card button.audio').click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('gb-2');await expect(page.locator('.live-audio-dock,[data-testid="audio-transcript"]')).toHaveCount(0);
 await page.goto('/#/conversations?lesson=coffee');await page.getByRole('button',{name:'Play dialogue',exact:true}).click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('gb-2');
});
test('missing voices are disabled, not fabricated, and removed selection falls back locally',async({page})=>{
 await page.goto('/#/settings');const group=page.getByRole('group',{name:'Choose pronunciation voice'});await group.getByRole('button',{name:/Kate Premium/}).click();await page.evaluate(()=>window.__voiceTest.shrink());
 await expect(group.getByRole('button',{name:/Not installed/})).toHaveCount(3);await expect(group.getByRole('button',{name:/Ava Enhanced/})).toHaveAttribute('aria-pressed','true');await expect(page.getByText('Saved voice unavailable; using a local fallback when available.')).toBeVisible();
 await page.getByRole('button',{name:'Test pronunciation'}).click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('us-1');
});
