import {test,expect} from '@playwright/test';
test.beforeEach(async({context})=>{await context.addInitScript(()=>{
 if(location.protocol!=='http:')return;
 localStorage.setItem('em-language','"en"');
 let current=null;
 class FakeUtterance{constructor(text){this.text=text;this.lang='';this.rate=1;}}
 Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:FakeUtterance});
 Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speak(u){current=u;u.onstart?.();},cancel(){const old=current;current=null;old?.onerror?.({error:'canceled'});},pause(){},resume(){}}});
 window.__audioTest={boundary(i,n){current?.onboundary?.({name:'word',charIndex:i,charLength:n});},end(){const u=current;current=null;u?.onend?.();},text(){return current?.text??'';},fail(){const u=current;current=null;u?.onerror?.({error:'synthesis-failed'});}};
});});
test('live player responds to speech callbacks, pauses, resumes, replays and stops on navigation',async({page})=>{
 await page.goto('/#/lesson?lesson=verbs-0-1');await expect(page.locator('#page-title')).toHaveText('Study lesson');
 await page.getByRole('button',{name:'Listen',exact:true}).click();const player=page.getByRole('region',{name:'Live listening player'});await expect(player).toBeVisible();await expect(player.getByRole('status')).toHaveText('Playing');
 await page.evaluate(()=>window.__audioTest.boundary(0,5));await expect(player.locator('mark')).toHaveText('Check');
 await player.getByRole('button',{name:'Pause',exact:true}).click();await expect(player.getByRole('status')).toHaveText('Paused');
 await player.getByRole('button',{name:'Resume',exact:true}).click();await expect(player.getByRole('status')).toHaveText('Playing');
 await page.evaluate(()=>window.__audioTest.end());await expect(player.getByRole('status')).toHaveText('Listening complete');
 await player.getByRole('combobox',{name:'Playback speed'}).selectOption('0.7');await expect(player.getByRole('status')).toHaveText('Playing');
 await page.getByRole('button',{name:'Home',exact:true}).first().click();await expect(player).toHaveCount(0);expect(await page.evaluate(()=>window.__audioTest.text())).toBe('');
});
test('dictation player never exposes spoken answer in transcript or accessibility labels',async({page})=>{
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=dictation');await expect(page.locator('#page-title')).toHaveText('Interactive exercises');
 await page.getByRole('button',{name:'Listen',exact:true}).click();const player=page.getByRole('region',{name:'Live listening player'});await expect(player).toBeVisible();
 const spoken=await page.evaluate(()=>window.__audioTest.text());expect(spoken.length).toBeGreaterThan(0);
 await page.evaluate(()=>window.__audioTest.boundary(0,5));await expect(player.getByTestId('audio-transcript')).toHaveCount(0);await expect(player.locator('mark')).toHaveCount(0);await expect(player.getByRole('combobox')).toHaveCount(0);
 await page.getByRole('button',{name:'Next question',exact:true}).click();await expect(player).toHaveCount(0);expect(await page.evaluate(()=>window.__audioTest.text())).toBe('');
});
