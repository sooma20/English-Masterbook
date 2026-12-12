import {test,expect} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const candidateVersion=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8')).version;
const digest=b=>createHash('sha256').update(b).digest('hex');
// The user explicitly requested a new visual identity and desktop layout. The
// old pixel-equality reference is intentionally obsolete for this redesign.
// Retain baseline screenshots as comparison evidence and enforce actual UI geometry.
test('responsive concept layout, original reference and new screenshots across languages and themes',async({browser},testInfo)=>{
 test.skip(!process.env.EM_VISUAL_BASELINE,'Requires independently built immutable v2.5.5 baseline');
 const options={...testInfo.project.use,reducedMotion:'reduce',serviceWorkers:'block'};
 for(const [lang,theme] of [['en','light'],['ar','dark']]){
  const old=await browser.newContext({...options,baseURL:'http://127.0.0.1:4174'}),next=await browser.newContext({...options,baseURL:'http://127.0.0.1:4173'});
  try{
   for(const c of [old,next])await c.addInitScript(({lang,theme})=>{if(location.protocol==='http:'){localStorage.setItem('em-language',JSON.stringify(lang));localStorage.setItem('em-theme-v1',JSON.stringify(theme));}},{lang,theme});
   const a=await old.newPage(),b=await next.newPage();await a.goto('/#/home');await b.goto('/#/home');
   await expect(a.locator('.brand-copy small')).toHaveText('v2.5.5');await expect(b.locator('.brand-copy small')).toHaveText('v'+candidateVersion);
   await expect(b.locator('html')).toHaveAttribute('data-theme',theme);await expect(b.locator('html')).toHaveAttribute('lang',lang);
   await expect(b.locator('.welcome-hero')).toBeVisible();await expect(b.locator('.dashboard-feature')).toHaveCount(0);await expect(b.locator('.welcome-cta')).toHaveText(lang==='ar'?'الدرس التالي':'Next lesson');
   for(const selector of ['.lx-home-actions','.lx-today','.lx-quick-grid','.daily-word','.lx-progress-link'])await expect(b.locator(selector)).toBeVisible();
   await expect(b.locator('.dashboard-voices,.dashboard-voice-row')).toHaveCount(0);await expect(b.locator('.featured-line')).toHaveCount(2);
   const logo=b.locator('.brand-mark img');await expect.poll(()=>logo.evaluate(el=>el.complete&&el.naturalWidth===192)).toBe(true);
   await expect.poll(()=>b.locator('.welcome-art').evaluate(el=>el.complete&&el.naturalWidth>0)).toBe(true);
   const desktop=await b.evaluate(()=>innerWidth>=1024);
   await expect(b.locator(desktop?'.desktop-nav':'.app-nav')).toBeVisible();await expect(b.locator(desktop?'.app-nav':'.desktop-nav')).toBeHidden();
   await expect(b.locator(desktop?'.desktop-nav button[aria-current=page]':'.app-nav button[aria-current=page]')).toHaveText(lang==='ar'?'الرئيسية':'Home');
   for(const route of ['home','learn','settings','lesson?lesson=verbs-0-1']){
    await b.goto('/#/'+route);await expect(b.locator('#page-title')).toHaveCount(1);await expect(b.locator(route==='home'?'.welcome-hero h2':'#page-title')).toBeVisible();
    await b.locator('.app-content .empty-state[role=status]').waitFor({state:'detached'});
    await expect.poll(()=>b.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2);
    if(route==='learn'){await expect(b.locator('.lx-collection')).toHaveCount(4);await expect(b.locator('.path-card')).toHaveCount(13);await b.getByRole('group',{name:lang==='ar'?'عرض مركز التعلم':'Learning hub view'}).getByRole('button',{name:lang==='ar'?'المهارات':'Skills',exact:true}).click();await expect(b.locator('.lx-skill-grid .ui-feature')).toHaveCount(12);await expect(b.locator('.lx-skill-grid').getByRole('button',{name:lang==='ar'?/تدريب.*مستقل/:/Independent practice/})).toBeVisible();}
    if(route==='settings')await expect(b.locator('.voice-options .voice-option')).toHaveCount(2);
   }
   await b.goto('/#/home');await b.locator('.welcome-hero').waitFor();
   for(const p of [a,b])await p.evaluate(async()=>{await document.fonts.ready;window.scrollTo(0,0);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
   const capture=p=>p.screenshot({fullPage:true,animations:'disabled',caret:'hide'});
   const x=await capture(a),y=await capture(b);
   await testInfo.attach(lang+'-'+theme+'-immutable-baseline',{body:x,contentType:'image/png'});await testInfo.attach(lang+'-'+theme+'-redesign',{body:y,contentType:'image/png'});
   await testInfo.attach(lang+'-'+theme+'-visual-evidence',{body:JSON.stringify({baselineSha256:digest(x),candidateSha256:digest(y),intentionalRedesign:true,desktop},null,2),contentType:'application/json'});
  }finally{await old.close();await next.close();}
 }
});
