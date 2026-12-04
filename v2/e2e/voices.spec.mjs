import {test,expect} from '@playwright/test';
test.beforeEach(async({context})=>{await context.addInitScript(()=>{
 if(location.protocol!=='http:')return;
 localStorage.setItem('em-language','"en"');
 const voice=(id,name,lang,localService=true)=>({voiceURI:id,name,lang,localService,default:false});
 let voices=[voice('us-1','Ava Enhanced','en-US'),voice('us-2','Alex','en-US',false),voice('gb-1','Daniel Enhanced','en-GB'),voice('gb-2','Kate Premium','en-GB',false),voice('remote','Remote Neural','en-US',false)];
 let current=null,failRemote=false;
 class FakeUtterance{constructor(text){this.text=text;this.lang='';this.rate=1;}}
 const synth=new EventTarget();Object.assign(synth,{getVoices:()=>voices,speak(u){current=u;if(failRemote&&u.voice?.localService===false){failRemote=false;current=null;u.onerror?.({error:'network'});}else u.onstart?.();},cancel(){const old=current;current=null;old?.onerror?.({error:'canceled'});},pause(){},resume(){}});
 Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:FakeUtterance});Object.defineProperty(window,'speechSynthesis',{configurable:true,value:synth});
 window.__voiceTest={chosen:()=>current?.voice?.voiceURI??null,failRemote(){failRemote=true;},end(){const old=current;current=null;old?.onend?.();},shrink(){voices=[voices[0]];synth.dispatchEvent(new Event('voiceschanged'));}};
});});
test('one confirmed local and three online choices, saved selection and consistent speech across routes',async({page})=>{
 await page.goto('/#/settings');const group=page.getByRole('group',{name:'Choose pronunciation voice'});await expect(group.getByRole('button')).toHaveCount(4);await expect(group.locator('[data-voice-source=local]')).toHaveCount(1);await expect(group.locator('[data-voice-source=online]')).toHaveCount(3);await expect(group.getByText('Remote Neural')).toBeVisible();await expect(group.locator('img[src$="flag-us.svg"]')).toHaveCount(3);await expect(group.locator('img[src$="flag-gb.svg"]')).toHaveCount(1);
 const kate=group.getByRole('button',{name:/Kate Premium/});await kate.click();await expect(kate).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Test pronunciation'}).click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('gb-2');
 await page.reload();await expect(kate).toHaveAttribute('aria-pressed','true');
 await page.goto('/#/lesson?lesson=verbs-0-1');await page.locator('.lesson-card > button.audio').click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('gb-2');
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=dictation');await page.locator('.exercise-card button.audio').click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('gb-2');await expect(page.locator('.live-audio-dock,[data-testid="audio-transcript"]')).toHaveCount(0);
 await page.goto('/#/conversations?lesson=coffee');await page.getByRole('button',{name:'Play dialogue',exact:true}).click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('gb-2');
});
test('missing voices are disabled, not fabricated, and removed selection falls back locally',async({page})=>{
 await page.goto('/#/settings');const group=page.getByRole('group',{name:'Choose pronunciation voice'});await group.getByRole('button',{name:/Kate Premium/}).click();await page.evaluate(()=>window.__voiceTest.shrink());
 await expect(group.getByRole('button',{name:/Unavailable in browser/})).toHaveCount(3);await expect(group.getByRole('button',{name:/Ava Enhanced/})).toHaveAttribute('aria-pressed','true');await expect(page.getByText('Selected voice unavailable; using the local fallback.')).toBeVisible();
 await page.getByRole('button',{name:'Test pronunciation'}).click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('us-1');
});

test('online voice falls back explicitly when disconnected and when remote start fails, then returns online',async({page,context})=>{
 await page.goto('/#/settings');const group=page.getByRole('group',{name:'Choose pronunciation voice'});const remote=group.getByRole('button',{name:/Kate Premium/});await remote.click();
 await page.getByRole('button',{name:'Test pronunciation'}).click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('gb-2');
 await context.setOffline(true);await expect(group.locator('[data-voice-source=online]:disabled')).toHaveCount(3);
 await page.evaluate(()=>window.__voiceTest.end());const btn=page.locator('.quick-action[data-audio-phase]');await btn.click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('us-1');await expect(btn).toHaveAttribute('data-audio-source','local-fallback');
 await page.evaluate(()=>window.__voiceTest.end());await context.setOffline(false);await expect(remote).toHaveAttribute('aria-pressed','true');
 await page.evaluate(()=>window.__voiceTest.failRemote());await page.getByRole('button',{name:'Test pronunciation'}).click();await expect.poll(()=>page.evaluate(()=>window.__voiceTest.chosen())).toBe('us-1');await expect(page.locator('.quick-action[data-audio-source=local-fallback]')).toBeVisible();
});
