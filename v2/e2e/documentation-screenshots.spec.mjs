import {test,expect} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
test('documentation screenshots of the real built bilingual application',async({browser},testInfo)=>{
 const dir=join('test-results','docs-screenshots',testInfo.project.name);await mkdir(dir,{recursive:true});
 for(const [lang,theme] of [['en','light'],['ar','dark']]){
  const context=await browser.newContext({...testInfo.project.use,baseURL:'http://127.0.0.1:4173',serviceWorkers:'block',reducedMotion:'reduce'});
  try{
   await context.addInitScript(({lang,theme})=>{if(location.protocol==='http:'){localStorage.setItem('em-language',JSON.stringify(lang));localStorage.setItem('em-theme-v1',JSON.stringify(theme));}},{lang,theme});
   const page=await context.newPage();
   const routes=lang==='en'?[['home','home','.welcome-hero'],['learn','learn','.learning-group'],['lesson','lesson?lesson=job-interviews-1-1','.lesson-examples'],['settings','settings','.voice-options']]:[['home','home','.welcome-hero'],['learn','learn','.learning-group']];
   for(const [name,route,selector] of routes){
    await page.goto('/#/'+route);
    await expect(page.locator('html')).toHaveAttribute('lang',lang);await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
    await expect(page.locator(selector).first()).toBeVisible();
    if(name==='learn')await expect(page.locator('.path-card')).toHaveCount(13);
    if(name==='lesson')await expect(page.locator('.lesson-examples')).toContainText('I found a job opening online.');
    if(name==='settings')await expect(page.getByTestId('speech-pack')).not.toContainText('Checking voice pack');
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2);
    await page.evaluate(async()=>{await document.fonts.ready;window.scrollTo(0,0);});
    const filename=lang+'-'+theme+'-'+name+'.png';
    const bytes=await page.screenshot({path:join(dir,filename),fullPage:true,animations:'disabled',caret:'hide'});
    await testInfo.attach(filename,{body:bytes,contentType:'image/png'});
   }
  }finally{await context.close();}
 }
});
