import {test,expect} from '@playwright/test';
import {installKokoroFixture} from './kokoro-fixture.mjs';
test.beforeEach(async({context})=>installKokoroFixture(context));
const noPanel=async page=>{await expect(page.locator('.live-audio-player,.live-audio-dock,.audio-dock-open,[data-testid="audio-transcript"]')).toHaveCount(0);await expect(page.getByRole('region',{name:'Live listening player'})).toHaveCount(0);};
test('inline audio stays on its original button, highlights text, pauses, resumes, replays and stops on navigation',async({page})=>{
 await page.goto('/#/lesson?lesson=verbs-0-1');await expect(page.locator('#page-title')).toHaveText('Study lesson');
 const btn=page.locator('.lesson-card > button.audio');await expect(btn).toHaveText('Listen');await btn.click();
 await expect(btn).toHaveAttribute('data-audio-phase','playing');await expect(btn).toHaveText('Playing');await noPanel(page);
 await expect(page.locator('.lesson-card h2 .live-sentence')).toContainText('Check');await expect(page.locator('.lesson-card h2 mark')).toHaveCount(0);
 await btn.click();await expect(btn).toHaveAttribute('data-audio-phase','paused');await expect(btn).toHaveText('Resume');
 await btn.click();await expect(btn).toHaveAttribute('data-audio-phase','playing');
 await page.evaluate(()=>window.__kokoroTest.end());await expect(btn).toHaveText('Listen');await expect(page.locator('.lesson-card h2 mark')).toHaveCount(0);
 await btn.click();await expect(btn).toHaveAttribute('data-audio-phase','playing');
 await page.getByRole('button',{name:'Home',exact:true}).first().click();await expect(page.locator('#page-title')).toHaveText('Learn English the smart, engaging way');await noPanel(page);expect(await page.evaluate(()=>window.__kokoroTest.text())).toBe('');
});
test('dictation inline button does not reveal spoken answer or add a player',async({page})=>{
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=dictation');await expect(page.locator('#page-title')).toHaveText('Interactive exercises');
 const btn=page.locator('.exercise-card button.audio');await btn.click();await expect(btn).toHaveAttribute('data-audio-phase','playing');
 const spoken=await page.evaluate(()=>window.__kokoroTest.text());expect(spoken.length).toBeGreaterThan(0);
 await noPanel(page);await expect(page.locator('mark')).toHaveCount(0);await expect(btn).toHaveAttribute('aria-label','Pause');await expect(btn).toHaveText('Playing');
 await page.getByRole('button',{name:'Next question',exact:true}).click();await expect(page.locator('[data-audio-phase="playing"]')).toHaveCount(0);expect(await page.evaluate(()=>window.__kokoroTest.text())).toBe('');
});
test('conversation uses original dialogue and line buttons without a separate player',async({page})=>{
 await page.goto('/#/conversations?lesson=coffee');await expect(page.locator('#page-title')).toHaveText('English conversations');
 const dialogue=page.getByRole('button',{name:'Play dialogue',exact:true});await dialogue.click();
 await expect(page.locator('[data-dialogue-line="0"]')).toHaveClass(/speaking/);await noPanel(page);
 await page.evaluate(()=>window.__kokoroTest.end());await expect(page.locator('[data-dialogue-line="1"]')).toHaveClass(/speaking/);
 const line=page.getByRole('button',{name:'Listen to line 2',exact:true});await line.click();await expect(page.locator('[data-dialogue-line="1"] button.audio')).toHaveAttribute('data-audio-phase','playing');
 await expect(page.locator('[data-audio-phase="playing"]')).toHaveCount(1);await noPanel(page);
 await page.evaluate(()=>window.__kokoroTest.end());await expect(page.locator('[data-audio-phase="playing"]')).toHaveCount(0);
});

test('dictation checks actual spoken text, reveals comparison only after submission',async({page})=>{
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=dictation');
 const card=page.locator('.exercise-card'),btn=card.locator('button.audio');await btn.click();await expect(btn).toHaveAttribute('data-audio-phase','playing');
 const spoken=await page.evaluate(()=>window.__kokoroTest.text());expect(spoken.length).toBeGreaterThan(0);
 await expect(card).not.toContainText(spoken);await expect(card.locator('.dictation-feedback')).toHaveCount(0);
 await card.getByRole('textbox',{name:'Answer in English'}).fill(spoken+' unrelated');await card.getByRole('button',{name:'Check',exact:true}).click();
 await expect(card.locator('.exercise-result')).toContainText(spoken);await expect(card.locator('.dictation-feedback')).toContainText('Extra word');
 await expect(card.getByRole('textbox')).toBeDisabled();await expect(card.getByRole('button',{name:'Check',exact:true})).toBeDisabled();
 await card.getByRole('button',{name:'Next question'}).click();await expect(card.locator('.dictation-feedback')).toHaveCount(0);await expect(card.getByRole('textbox')).toHaveValue('');
});
