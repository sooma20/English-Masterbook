import {test,expect} from '@playwright/test';import {createHash} from 'node:crypto';
const digest=b=>createHash('sha256').update(b).digest('hex');
test('visual comparison to immutable v2.5.5 baseline for navigation and Learning Hub',async({browser},testInfo)=>{
 test.skip(!process.env.EM_VISUAL_BASELINE,'Requires separately built immutable baseline; CI supplies it');
 for(const [lang,theme] of [['en','light'],['ar','dark']]){
  const old=await browser.newContext({...testInfo.project.use,baseURL:'http://127.0.0.1:4174'}),next=await browser.newContext({...testInfo.project.use,baseURL:'http://127.0.0.1:4173'});
  try{for(const c of [old,next])await c.addInitScript(({lang,theme})=>{if(location.protocol==='http:'){localStorage.setItem('em-language',JSON.stringify(lang));localStorage.setItem('em-theme-v1',JSON.stringify(theme));}},{lang,theme});
   const a=await old.newPage(),b=await next.newPage();await Promise.all([a.goto('/#/learn'),b.goto('/#/learn')]);for(const p of [a,b]){await expect(p.locator('.ui-feature-grid')).toBeVisible();await expect(p.locator('html')).toHaveAttribute('data-theme',theme);await p.evaluate(()=>document.fonts.ready);}
   for(const selector of ['.app-nav','.ui-feature-grid']){const [x,y]=await Promise.all([a.locator(selector).screenshot({animations:'disabled',caret:'hide'}),b.locator(selector).screenshot({animations:'disabled',caret:'hide'})]);await testInfo.attach(lang+'-'+theme+'-'+selector+'-baseline',{body:x,contentType:'image/png'});await testInfo.attach(lang+'-'+theme+'-'+selector+'-candidate',{body:y,contentType:'image/png'});expect(digest(y),lang+' '+theme+' '+selector).toBe(digest(x));}
  }finally{await old.close();await next.close();}
 }
});
