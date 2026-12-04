import {test,expect} from '@playwright/test';
test.beforeEach(async({context})=>{await context.addInitScript(()=>{
 if(location.protocol!=='http:')return;
 localStorage.setItem('em-language','"en"');
 let current=null;
 class FakeUtterance{constructor(text){this.text=text;this.lang='';this.rate=1;}}
 Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:FakeUtterance});
 Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{voiceURI:'local-fixture',name:'Local test voice',lang:'en-US',localService:true,default:true}],speak(u){current=u;u.onstart?.();},cancel(){const old=current;current=null;old?.onerror?.({error:'canceled'});},pause(){},resume(){}}});
 window.__audioTest={boundary(i,n){current?.onboundary?.({name:'word',charIndex:i,charLength:n});},end(){const u=current;current=null;u?.onend?.();},text(){return current?.text??'';},fail(){const u=current;current=null;u?.onerror?.({error:'synthesis-failed'});}};
});});
const noPanel=async page=>{await expect(page.locator('.live-audio-player,.live-audio-dock,.audio-dock-open,[data-testid="audio-transcript"]')).toHaveCount(0);await expect(page.getByRole('region',{name:'Live listening player'})).toHaveCount(0);};
test('inline audio stays on its original button, highlights text, pauses, resumes, replays and stops on navigation',async({page})=>{
 await page.goto('/#/lesson?lesson=verbs-0-1');await expect(page.locator('#page-title')).toHaveText('Study lesson');
 const btn=page.locator('.lesson-card > button.audio');await expect(btn).toHaveText('Listen');await btn.click();
 await expect(btn).toHaveAttribute('data-audio-phase','playing');await expect(btn).toHaveText('Playing');await noPanel(page);
 await page.evaluate(()=>window.__audioTest.boundary(0,5));await expect(page.locator('.lesson-card h2 mark')).toHaveText('Check');
 await btn.click();await expect(btn).toHaveAttribute('data-audio-phase','paused');await expect(btn).toHaveText('Resume');
 await btn.click();await expect(btn).toHaveAttribute('data-audio-phase','playing');
 await page.evaluate(()=>window.__audioTest.end());await expect(btn).toHaveText('Listen');await expect(page.locator('.lesson-card h2 mark')).toHaveCount(0);
 await btn.click();await expect(btn).toHaveAttribute('data-audio-phase','playing');
 await page.getByRole('button',{name:'Home',exact:true}).first().click();await expect(page.locator('#page-title')).toHaveText('Learn English the smart, engaging way');await noPanel(page);expect(await page.evaluate(()=>window.__audioTest.text())).toBe('');
});
test('dictation inline button does not reveal spoken answer or add a player',async({page})=>{
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=dictation');await expect(page.locator('#page-title')).toHaveText('Interactive exercises');
 const btn=page.locator('.exercise-card button.audio');await btn.click();await expect(btn).toHaveAttribute('data-audio-phase','playing');
 const spoken=await page.evaluate(()=>window.__audioTest.text());expect(spoken.length).toBeGreaterThan(0);
 await page.evaluate(()=>window.__audioTest.boundary(0,5));await noPanel(page);await expect(page.locator('mark')).toHaveCount(0);await expect(btn).toHaveAttribute('aria-label','Pause');await expect(btn).toHaveText('Playing');
 await page.getByRole('button',{name:'Next question',exact:true}).click();await expect(page.locator('[data-audio-phase="playing"]')).toHaveCount(0);expect(await page.evaluate(()=>window.__audioTest.text())).toBe('');
});
test('conversation uses original dialogue and line buttons without a separate player',async({page})=>{
 await page.goto('/#/conversations?lesson=coffee');await expect(page.locator('#page-title')).toHaveText('English conversations');
 const dialogue=page.getByRole('button',{name:'Play dialogue',exact:true});await dialogue.click();
 await expect(page.locator('[data-dialogue-line="0"]')).toHaveClass(/speaking/);await noPanel(page);
 await page.evaluate(()=>window.__audioTest.end());await expect(page.locator('[data-dialogue-line="1"]')).toHaveClass(/speaking/);
 const line=page.getByRole('button',{name:'Listen to line 2',exact:true});await line.click();await expect(page.locator('[data-dialogue-line="1"] button.audio')).toHaveAttribute('data-audio-phase','playing');
 await expect(page.locator('[data-audio-phase="playing"]')).toHaveCount(1);await noPanel(page);
 await page.evaluate(()=>window.__audioTest.end());await expect(page.locator('[data-audio-phase="playing"]')).toHaveCount(0);
});
