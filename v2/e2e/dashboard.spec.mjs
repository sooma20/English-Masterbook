import {test,expect} from '@playwright/test';
test.beforeEach(async({context})=>{await context.addInitScript(()=>{
 if(location.protocol!=='http:')return;localStorage.setItem('em-language','"en"');
 const voice=(id,name,lang)=>({voiceURI:id,name,lang,localService:true,default:false});
 const voices=[voice('us-1','Ava Enhanced','en-US'),voice('us-2','Alex','en-US'),voice('gb-1','Daniel Enhanced','en-GB'),voice('gb-2','Kate Premium','en-GB')];let current=null;
 class FakeUtterance{constructor(text){this.text=text;this.lang='';this.rate=1;}}
 const synth=new EventTarget();Object.assign(synth,{getVoices:()=>voices,speak(u){current=u;u.onstart?.();},cancel(){const old=current;current=null;old?.onerror?.({error:'canceled'});},pause(){},resume(){}});
 Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:FakeUtterance});Object.defineProperty(window,'speechSynthesis',{configurable:true,value:synth});
 window.__dashboardSpeech={voice:()=>current?.voice?.voiceURI??null,text:()=>current?.text??'',end(){const old=current;current=null;old?.onend?.();}};
});});
test('redesigned dashboard uses actual data, routes and inline dialogue and voice previews',async({page})=>{
 await page.goto('/#/home');await expect(page.locator('.welcome-hero')).toBeVisible();await expect(page.locator('.dashboard-feature')).toHaveCount(7);
 await expect(page.locator('.progress-ring strong')).toHaveText('0%');await expect(page.locator('.progress-facts')).toContainText('0 XP');
 await expect(page.locator('.dashboard-voice-select')).toHaveCount(4);
 await page.getByRole('button',{name:'Preview voice Kate Premium',exact:true}).click();
 await expect.poll(()=>page.evaluate(()=>window.__dashboardSpeech.voice())).toBe('gb-2');
 await page.locator('.dashboard-voice-select').filter({hasText:'Kate Premium'}).click();
 await expect(page.locator('.dashboard-voice-select').filter({hasText:'Kate Premium'})).toHaveAttribute('aria-pressed','true');
 await page.locator('.featured-audio').click();await expect.poll(()=>page.evaluate(()=>window.__dashboardSpeech.voice())).toBe('gb-2');
 await expect(page.locator('.featured-line.current')).toContainText('I need to change my flight');
 await page.evaluate(()=>window.__dashboardSpeech.end());await expect(page.locator('.featured-line.current')).toContainText('Certainly.');
 await expect(page.locator('.live-audio-dock,.live-audio-player')).toHaveCount(0);
 await page.getByRole('button',{name:'Open full conversation',exact:true}).click();await expect(page).toHaveURL(/conversations.*flight-change/);
 await expect(page.locator('#page-title')).toHaveText('English conversations');
});
