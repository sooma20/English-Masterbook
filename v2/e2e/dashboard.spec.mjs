import {test,expect} from '@playwright/test';
import {installKokoroFixture} from './kokoro-fixture.mjs';
test.beforeEach(async({context})=>installKokoroFixture(context));
test('redesigned dashboard uses actual data, routes and inline dialogue and voice previews',async({page})=>{
 await page.goto('/#/home');await expect(page.locator('.welcome-hero')).toBeVisible();await expect(page.locator('.dashboard-feature')).toHaveCount(7);
 await expect(page.locator('.progress-ring strong')).toHaveText('0%');await expect(page.locator('.progress-facts')).toContainText('0 XP');
 await expect(page.locator('.dashboard-voice-select')).toHaveCount(2);
 await page.getByRole('group',{name:'Choose accent'}).getByRole('button',{name:'British',exact:true}).click();
 await expect(page.locator('.dashboard-voice-select')).toHaveCount(2);
 await expect(page.locator('.dashboard-voice-row[data-voice-slot^=a]')).toHaveCount(0);
 await page.getByRole('button',{name:'Preview voice British Male',exact:true}).click();
 await expect.poll(()=>page.evaluate(()=>window.__kokoroTest.voice())).toBe('bm_george');
 await page.locator('.dashboard-voice-select').filter({hasText:'British Male'}).click();
 await expect(page.locator('.dashboard-voice-select').filter({hasText:'British Male'})).toHaveAttribute('aria-pressed','true');
 await page.locator('.featured-audio').click();await expect.poll(()=>page.evaluate(()=>window.__kokoroTest.voice())).toBe('bm_george');
 await expect(page.locator('.featured-line.current')).toContainText('I need to change my flight');
 await page.evaluate(()=>window.__kokoroTest.end());await expect(page.locator('.featured-line.current')).toContainText('Certainly.');
 await expect(page.locator('.live-audio-dock,.live-audio-player')).toHaveCount(0);
 await page.getByRole('button',{name:'Open full conversation',exact:true}).click();await expect(page).toHaveURL(/conversations.*flight-change/);
 await expect(page.locator('#page-title')).toHaveText('English conversations');
});

test('classic layout rollback persists across reload and retains learning records and preferred voice',async({page})=>{
 await page.goto('/#/lesson?lesson=verbs-0-1');await expect(page.locator('#page-title')).toHaveText('Study lesson');
 await expect(page.getByText(/Read-only window:|Local storage is unavailable/)).toHaveCount(0);
 await page.getByRole('button',{name:'Mark as studied',exact:true}).click();await page.getByRole('button',{name:'Save',exact:true}).click();
 const records=()=>page.evaluate(()=>({study:localStorage.getItem('em-study-v1'),saved:localStorage.getItem('masterbook-known'),activity:localStorage.getItem('em-activity-v1')}));
 const prior=await records();expect(JSON.parse(prior.saved)).toMatchObject({'0':true});expect(JSON.parse(prior.study)).toEqual([expect.objectContaining({id:0})]);
 await page.goto('/#/settings');await page.getByRole('group',{name:'Choose accent'}).getByRole('button',{name:'British',exact:true}).click();await page.getByRole('group',{name:'Choose pronunciation voice'}).getByRole('button',{name:/British Male/}).click();
 await page.getByRole('button',{name:'Classic design',exact:true}).click();await expect(page.locator('.classic-layout')).toBeVisible();await expect(page.locator('.desktop-nav')).toHaveCount(0);await expect(page.locator('.app-nav')).toBeVisible();
 await page.goto('/#/home');await expect(page.locator('.welcome-hero')).toHaveCount(0);await expect(page.locator('.today-panel')).toBeVisible();
 await page.reload();await expect(page.locator('.classic-layout')).toBeVisible();expect(await records()).toEqual(prior);
 await page.goto('/#/settings');await expect(page.getByRole('button',{name:'Classic design',exact:true})).toHaveAttribute('aria-pressed','true');await expect(page.getByRole('group',{name:'Choose pronunciation voice'}).getByRole('button',{name:/British Male/})).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'New design',exact:true}).click();await page.goto('/#/home');await expect(page.locator('.welcome-hero')).toBeVisible();
 expect(await records()).toEqual(prior);
});
