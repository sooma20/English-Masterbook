import {test,expect} from '@playwright/test';
// The retired exact-pixel classic rollback test is preserved in archive.
// Its replacement checks the requested migration rather than an obsolete UI.
test('legacy layout preference cannot prevent access to the unified bilingual UI',async({page},testInfo)=>{
 for(const [lang,theme] of [['en','light'],['ar','dark']]){
  await page.goto('/#/home');
  await page.evaluate(({lang,theme})=>{localStorage.setItem('em-layout-mode-v1','classic');localStorage.setItem('em-language',JSON.stringify(lang));localStorage.setItem('em-theme-v1',JSON.stringify(theme));},{lang,theme});
  await page.reload();
  await expect(page.locator('.modern-layout')).toBeVisible();await expect(page.locator('.classic-layout')).toHaveCount(0);
  await expect(page.locator('html')).toHaveAttribute('lang',lang);await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
  await expect(page.locator('.app-nav button')).toHaveCount(5);
  await page.goto('/#/learn');await expect(page.locator('.lx-collection')).toHaveCount(4);await expect(page.locator('.path-card')).toHaveCount(13);
  const views=page.getByRole('group',{name:lang==='ar'?'عرض مركز التعلم':'Learning hub view'});
  await views.getByRole('button',{name:lang==='ar'?'المهارات':'Skills',exact:true}).click();await expect(page.locator('.lx-skill-grid .ui-feature')).toHaveCount(12);await expect(page.locator('.lx-skill-grid').getByRole('button',{name:lang==='ar'?/تدريب.*مستقل/:/Independent practice/})).toBeVisible();
  await views.getByRole('button',{name:lang==='ar'?'المكتبة':'Library',exact:true}).click();await expect(page.locator('.lx-skill-grid .ui-feature')).toHaveCount(4);
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2);
  await testInfo.attach(lang+'-'+theme+'-unified',{body:await page.screenshot({fullPage:true,animations:'disabled'}),contentType:'image/png'});
  await page.goto('/#/settings');await expect(page.locator('.layout-preference')).toHaveCount(0);
  expect(await page.evaluate(()=>localStorage.getItem('em-layout-mode-v1'))).toBe('classic');
 }
});
