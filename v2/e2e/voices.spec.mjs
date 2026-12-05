import {test,expect} from '@playwright/test';
import {installKokoroFixture} from './kokoro-fixture.mjs';
test.beforeEach(async({context})=>installKokoroFixture(context));
test('four Kokoro identities, saved selection and consistent speech across routes',async({page})=>{
 await page.goto('/#/settings');const group=page.getByRole('group',{name:'Choose pronunciation voice'});
 await expect(group.getByRole('button')).toHaveCount(4);
 for(const id of ['af_heart','am_michael','bf_emma','bm_george'])await expect(group.locator('[data-voice-slot='+id+']')).toHaveCount(1);
 await expect(group.locator('img[src$="flag-us.svg"]')).toHaveCount(2);await expect(group.locator('img[src$="flag-gb.svg"]')).toHaveCount(2);
 const british=group.locator('[data-voice-slot=bm_george]');await british.click();await expect(british).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Test pronunciation'}).click();await expect.poll(()=>page.evaluate(()=>window.__kokoroTest.voice())).toBe('bm_george');
 await page.reload();await expect(british).toHaveAttribute('aria-pressed','true');
 await page.goto('/#/lesson?lesson=verbs-0-1');await page.locator('.lesson-card > button.audio').click();await expect.poll(()=>page.evaluate(()=>window.__kokoroTest.voice())).toBe('bm_george');
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=dictation');await page.locator('.exercise-card button.audio').click();await expect.poll(()=>page.evaluate(()=>window.__kokoroTest.voice())).toBe('bm_george');
 await expect(page.locator('.live-audio-dock,[data-testid="audio-transcript"]')).toHaveCount(0);
 await page.goto('/#/conversations?lesson=coffee');await page.getByRole('button',{name:'Play dialogue',exact:true}).click();await expect.poll(()=>page.evaluate(()=>window.__kokoroTest.voice())).toBe('bm_george');
});
test('failed synthesis is explicit and retry uses the same voice, not an old device voice',async({page})=>{
 await page.goto('/#/settings');const group=page.getByRole('group',{name:'Choose pronunciation voice'});await group.locator('[data-voice-slot=bf_emma]').click();
 await page.evaluate(()=>window.__kokoroTest.fail());const btn=page.locator('.quick-action[data-audio-phase]');await btn.click();await expect(btn).toHaveAttribute('data-audio-phase','error');
 await btn.click();await expect(btn).toHaveAttribute('data-audio-phase','playing');await expect.poll(()=>page.evaluate(()=>window.__kokoroTest.voice())).toBe('bf_emma');
 await expect(btn).not.toHaveAttribute('data-audio-source','local-fallback');
});
test('cached engine simulation keeps voice selection while disconnected',async({page,context})=>{
 await page.goto('/#/settings');const group=page.getByRole('group',{name:'Choose pronunciation voice'});await group.locator('[data-voice-slot=am_michael]').click();
 await context.setOffline(true);await expect(group.locator('[data-voice-slot=am_michael]')).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Test pronunciation'}).click();await expect.poll(()=>page.evaluate(()=>window.__kokoroTest.voice())).toBe('am_michael');
});
