import {test,expect} from '@playwright/test';
test('modern header keeps logo, search and action targets contained full-width and LTR across both languages and seven widths',async({page})=>{
 await page.addInitScript(()=>{if(location.protocol==='http:'){if(!localStorage.getItem('em-language'))localStorage.setItem('em-language',JSON.stringify('ar'));localStorage.setItem('em-theme-v1',JSON.stringify('light'));}});
 await page.goto('/#/home');await expect(page.locator('.modern-layout')).toBeVisible();
 for(const language of ['ar','en']){
  await page.evaluate(lang=>localStorage.setItem('em-language',JSON.stringify(lang)),language);await page.reload();await expect(page.locator('html')).toHaveAttribute('dir',language==='ar'?'rtl':'ltr');
  await expect(page.locator('.app-header')).toHaveAttribute('dir','ltr');await expect(page.locator('.shell-page-title')).toHaveCount(0);await expect(page.locator('#page-title')).toHaveCount(1);await expect(page.locator('.home-accessible-title')).toHaveCSS('clip-path','inset(50%)');await expect(page.locator('.welcome-hero h2')).toBeVisible();
  await expect(page.getByText(language==='ar'?'رحلتك مع الإنجليزية':'Your English journey',{exact:true})).toHaveCount(0);
 for(const width of [320,390,768,1024,1280,1440,1920]){
  await page.setViewportSize({width,height:900});
  await expect(page.locator('.brand-home')).toBeVisible();
  await expect(page.locator('.brand-copy strong')).toHaveText('English Masterbook');
  await expect(page.locator('.brand-mark img')).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>{
   const h=document.querySelector('.app-header').getBoundingClientRect(),items=[...document.querySelectorAll('.app-header button')].filter(b=>b.getBoundingClientRect().width>0);
   const logo=document.querySelector('.brand-mark').getBoundingClientRect(),brand=document.querySelector('.brand-copy').getBoundingClientRect(),settings=document.querySelector('.header-actions button:last-child').getBoundingClientRect();
   return Math.abs(h.left)<=2&&Math.abs(h.right-document.documentElement.clientWidth)<=2&&getComputedStyle(document.querySelector('.app-header')).direction==='ltr'&&logo.right<=brand.left+2&&brand.right<=settings.left+2&&items.every(b=>{const r=b.getBoundingClientRect();return r.left>=h.left-1&&r.right<=h.right+1&&r.width>=44&&r.height>=44;})&&document.documentElement.scrollWidth<=innerWidth+2;
  })).toBe(true);
  await expect(page.locator(width>=1024?'.desktop-search':'.mobile-search')).toBeVisible();
  await expect(page.locator(width>=1024?'.mobile-search':'.desktop-search')).toBeHidden();
  await expect(page.locator(width>=1024?'.desktop-nav':'.app-nav')).toBeVisible();
  await expect(page.locator(width>=1024?'.app-nav':'.desktop-nav')).toBeHidden();
 }
 }
 await page.locator('.desktop-search').click();await expect(page).toHaveURL(/#\/search/);
 await expect(page.locator('#page-title')).toHaveCount(1);await expect(page.locator('.page-masthead #page-title')).toBeVisible();
});
test('modern interior pages share contextual masthead and stay within viewport',async({page},testInfo)=>{
 await page.addInitScript(()=>{if(location.protocol==='http:'){localStorage.setItem('em-language',JSON.stringify('en'));localStorage.setItem('em-theme-v1',JSON.stringify('dark'));}});
 const routes=['learn','library','favorites','search','conversations','conversations?lesson=coffee','reading','grammar','grammar?lesson=be','exercise','review','quiz','path?scope='+encodeURIComponent('الأفعال'),'lesson?lesson=verbs-0-1','learning-plan','placement','assistant','progress','settings','backup'];
 for(const route of routes){
  await page.goto('/#/'+route);await expect(page.locator('#page-title')).toHaveCount(1);await expect(page.locator('.page-masthead #page-title')).toBeVisible();
  await expect(page.locator('.page-masthead-icon')).toBeVisible();
  await expect(page.locator('.page-masthead-main p')).not.toBeEmpty();
  await page.locator('.app-content .empty-state[role=status]').waitFor({state:'detached'});
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2);
  if(['library','conversations','review','settings','progress'].includes(route))await testInfo.attach(route+'-modern-interior',{body:await page.screenshot({animations:'disabled'}),contentType:'image/png'});
 }
 await page.evaluate(()=>localStorage.setItem('em-layout-mode-v1','classic'));await page.reload();
 await expect(page.locator('.modern-layout')).toBeVisible();await expect(page.locator('.page-masthead')).toBeVisible();await expect(page.locator('.layout-preference')).toHaveCount(0);
});

test('new learning views fit compact portrait and landscape in both languages',async({page})=>{
 test.setTimeout(120000);
 await page.addInitScript(()=>{if(location.protocol==='http:'&&!localStorage.getItem('em-language'))localStorage.setItem('em-language',JSON.stringify('en'));});
 await page.goto('/#/home');await expect(page.locator('.modern-layout')).toBeVisible();
 for(const language of ['en','ar']){
  await page.evaluate(lang=>localStorage.setItem('em-language',JSON.stringify(lang)),language);await page.reload();await expect(page.locator('html')).toHaveAttribute('dir',language==='ar'?'rtl':'ltr');
  for(const viewport of [{width:320,height:640},{width:390,height:844},{width:844,height:390}]){
   await page.setViewportSize(viewport);
   for(const [route,ready,controls] of [['learning-plan','.lx-plan','.lx-view-switch button'],['progress','.progress-primary .metrics','.lx-view-switch button'],['library','.library-controls','.library-tabs button'],['settings','.lx-settings-links','.lx-settings-links button'],['speaking','.lx-speaking-studio','.conversation-filters button']]){
    await page.goto('/#/'+route);await expect(page.locator(ready).first()).toBeVisible();
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2);
    const sizes=await page.locator(controls).evaluateAll(els=>els.filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect().height));
    expect(sizes.length).toBeGreaterThan(0);expect(Math.min(...sizes)).toBeGreaterThanOrEqual(43.5);
   }
  }
 }
});

test('adaptive cards and captured details stay within compact bilingual layouts',async({page})=>{
 test.setTimeout(120000);
 await page.addInitScript(()=>{if(location.protocol==='http:'&&!localStorage.getItem('em-exercises-v1')){const n=Date.now();localStorage.setItem('em-exercises-v1',JSON.stringify([{id:0,mode:'translation',at:n-5000,correct:false,lessonId:'verbs-0-1',detail:{schema:1,prompt:'يفحص',input:'x'.repeat(500),model:'Check'}},{id:1,mode:'choice',at:n-4000,correct:false,lessonId:'verbs-0-1'},{id:1,mode:'choice',at:n-3000,correct:true,lessonId:'verbs-0-1'}]));if(!localStorage.getItem('em-language'))localStorage.setItem('em-language',JSON.stringify('en'));}});
 await page.goto('/#/home');
 for(const language of ['en','ar']){
  await page.evaluate(lang=>{localStorage.setItem('em-language',JSON.stringify(lang));localStorage.setItem('em-theme-v1',JSON.stringify(lang==='ar'?'dark':'light'));},language);await page.reload();
  await expect(page.locator('html')).toHaveAttribute('dir',language==='ar'?'rtl':'ltr');
  for(const viewport of [{width:320,height:640},{width:390,height:844},{width:844,height:390}]){
   await page.setViewportSize(viewport);await page.goto('/#/review');const toggle=page.locator('.lx-mistakes-toggle');await expect(toggle).toBeVisible();if(await toggle.getAttribute('aria-expanded')!=='true')await toggle.click();
   const panel=page.locator('.lx-mistakes-body');await expect(panel.locator('.lx-mistakes-row')).toHaveCount(2);
   await panel.locator('select').selectOption('latest-wrong');await expect(panel.locator('.lx-mistakes-row')).toHaveCount(1);await panel.locator('.lx-mistake-detail summary').click();
   await expect(panel.locator('.lx-mistake-detail bdi').first()).toHaveText('x'.repeat(500));
   await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2);
   expect(await panel.locator('.lx-mistake-detail summary').evaluate(e=>e.getBoundingClientRect().height)).toBeGreaterThanOrEqual(43.5);
   await page.goto('/#/library');const card=page.locator('.word-card').filter({has:page.getByRole('heading',{name:'Check',exact:true})}).first();await card.locator('.lx-word-evidence summary').click();
   await expect(card.locator('.lx-word-evidence-body')).toBeVisible();await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2);
   expect(await card.locator('.lx-word-evidence summary').evaluate(e=>e.getBoundingClientRect().height)).toBeGreaterThanOrEqual(43.5);
  }
 }
});
