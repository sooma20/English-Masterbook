import {test,expect} from '@playwright/test';
import {installKokoroFixture} from './kokoro-fixture.mjs';
test.beforeEach(async({context})=>installKokoroFixture(context));
test('redesigned dashboard uses actual data, routes and inline dialogue with settings-only voice selection',async({page})=>{
 await page.goto('/#/home');await expect(page.locator('.welcome-hero')).toBeVisible();await expect(page.locator('.dashboard-feature')).toHaveCount(0);await expect(page.getByRole('button',{name:'Next lesson',exact:true})).toBeVisible();
 await expect(page.locator('.home-lesson-count')).toHaveText('0/118');await expect(page.locator('.lx-progress-link')).toContainText('0 XP');
 await expect(page.locator('.dashboard-voices,.dashboard-voice-select')).toHaveCount(0);
 await expect(page.getByRole('heading',{name:'Pronunciation voices',exact:true})).toHaveCount(0);
 await page.goto('/#/settings');
 await page.getByRole('group',{name:'Choose accent'}).getByRole('button',{name:'British',exact:true}).click();
 const voice=page.getByRole('group',{name:'Choose pronunciation voice'}).getByRole('button',{name:/British Male/});
 await voice.click();await expect(voice).toHaveAttribute('aria-pressed','true');
 await page.goto('/#/home');await expect(page.locator('.dashboard-voices')).toHaveCount(0);
 await page.getByText('Live listening preview',{exact:true}).click();await page.locator('.featured-audio').click();await expect.poll(()=>page.evaluate(()=>window.__kokoroTest.voice())).toBe('bm_george');
 await expect(page.locator('.featured-line.current')).toContainText('I need to change my flight');
 await page.evaluate(()=>window.__kokoroTest.end());await expect(page.locator('.featured-line.current')).toContainText('Certainly.');
 await expect(page.locator('.live-audio-dock,.live-audio-player')).toHaveCount(0);
 await page.getByRole('button',{name:'Open full conversation',exact:true}).click();await expect(page).toHaveURL(/conversations.*flight-change/);
 await expect(page.locator('#page-title')).toHaveText('English conversations');
});

test('unified layout preserves learning records and preferred voice from a legacy classic preference',async({page})=>{
 await page.addInitScript(()=>{if(location.protocol==='http:')localStorage.setItem('em-layout-mode-v1','classic');});
 await page.goto('/#/lesson?lesson=verbs-0-1');await expect(page.locator('#page-title')).toHaveText('Study lesson');
 await expect(page.getByText(/Read-only window:|Local storage is unavailable/)).toHaveCount(0);
 await page.getByRole('button',{name:'Mark as studied',exact:true}).click();await page.getByRole('button',{name:'Save',exact:true}).click();
 const records=()=>page.evaluate(()=>({study:localStorage.getItem('em-study-v1'),saved:localStorage.getItem('masterbook-known'),activity:localStorage.getItem('em-activity-v1')}));
 const prior=await records();expect(JSON.parse(prior.saved)).toMatchObject({'0':true});expect(JSON.parse(prior.study)).toEqual([expect.objectContaining({id:0})]);
 await page.goto('/#/settings');await page.getByRole('group',{name:'Choose accent'}).getByRole('button',{name:'British',exact:true}).click();await page.getByRole('group',{name:'Choose pronunciation voice'}).getByRole('button',{name:/British Male/}).click();
 await expect(page.locator('.modern-layout')).toBeVisible();await expect(page.locator('.layout-preference')).toHaveCount(0);
 await page.reload();await expect(page.locator('.modern-layout')).toBeVisible();expect(await records()).toEqual(prior);
 await expect(page.getByRole('group',{name:'Choose pronunciation voice'}).getByRole('button',{name:/British Male/})).toHaveAttribute('aria-pressed','true');
 await page.goto('/#/home');await expect(page.locator('.welcome-hero')).toBeVisible();expect(await records()).toEqual(prior);
});

test('home next lesson opens real curriculum and grouped learning hub keeps five main tabs',async({page})=>{
 await page.goto('/#/home');await expect(page.locator('.welcome-cta')).toHaveText('Next lesson');
 await page.locator('.welcome-cta').click();await expect(page).toHaveURL(/#\/lesson\?.*lesson=/);await expect(page.locator('#page-title')).toHaveText('Study lesson');
 await expect(page.locator('.app-nav button')).toHaveCount(5);
 await page.goto('/#/learn');await expect(page.locator('.lx-collection')).toHaveCount(4);await expect(page.locator('.path-card')).toHaveCount(13);await page.getByRole('group',{name:'Learning hub view'}).getByRole('button',{name:'Skills',exact:true}).click();await expect(page.locator('.lx-skill-grid .ui-feature')).toHaveCount(12);await expect(page.locator('.lx-skill-grid').getByRole('button',{name:/Independent practice/})).toBeVisible();
 await page.locator('.lx-skill-grid').getByRole('button',{name:/Independent practice/}).click();await expect(page).toHaveURL(/skills-practice/);
 await page.goto('/#/learn');await page.getByRole('group',{name:'Learning hub view'}).getByRole('button',{name:'Skills',exact:true}).click();
 await page.getByRole('button',{name:/Listening practice/}).click();await expect(page).toHaveURL(/mode=listening/);await expect(page.getByRole('button',{name:'Listening',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(page.locator('.app-nav button[aria-current=page]')).toHaveText('Learn');
});
