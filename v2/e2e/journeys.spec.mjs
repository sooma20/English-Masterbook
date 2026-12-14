import {test,expect} from '@playwright/test';
import {releaseServer} from './release-server.mjs';
const open=async(page,route,title,base='/')=>{await page.goto(base+'#/'+route);await expect(page.locator('#page-title')).toHaveText(title);await expect(page.locator('.app-content > .empty-state[role=status]')).toHaveCount(0);};
const button=(page,name)=>page.getByRole('button',{name,exact:true});
const data=async(page,key)=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)||'null'),key);
const writer=async(page)=>{await expect(page.getByText(/Read-only window:|Local storage is unavailable/)).toHaveCount(0);};
test.beforeEach(async({context,page})=>{
 await context.addInitScript(()=>{if(!['http:','https:'].includes(location.protocol))return;try{if(localStorage.getItem('em-language')===null)localStorage.setItem('em-language',JSON.stringify('en'));}catch{}});
 const errors=[];context.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));page.on('pageerror',e=>errors.push(e.message));page.__errors=errors;
});
test.afterEach(async({page})=>{expect(page.__errors).toEqual([]);});
test('navigation, all 19 destinations, search, responsive layout and theme',async({page})=>{
 const routes=[['home','Learn English the smart, engaging way'],['learn','Learning hub'],['path?scope='+encodeURIComponent('الأفعال'),'Learning path'],['lesson?lesson=verbs-0-1','Study lesson'],['exercise?lesson=verbs-0-1&mode=blank','Interactive exercises'],['review','Smart review'],['quiz','Meaning quiz'],['library','Library'],['favorites','Favorites'],['search','Search'],['grammar','English grammar'],['conversations','English conversations'],['reading','Reading practice'],['placement','Placement test'],['assistant','Learning assistant'],['learning-plan','My learning plan'],['progress','Progress'],['settings','Settings'],['backup','Data protection']];
 for(const [r,title] of routes){await open(page,r,title);await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2);}
 await open(page,'settings','Settings');await writer(page);await page.locator('.setting-trigger').filter({hasText:'Theme'}).click();await button(page,'Dark').click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await page.locator('.setting-trigger').filter({hasText:'Language'}).click();await button(page,'العربية').click();await expect(page.locator('html')).toHaveAttribute('dir','rtl');await expect(page.locator('#page-title')).toHaveText('الإعدادات');await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2);
 await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await expect(page.locator('html')).toHaveAttribute('dir','rtl');
 await page.locator('.setting-trigger').filter({hasText:'لغة التطبيق'}).click();await button(page,'English').click();await open(page,'search','Search');await page.getByRole('textbox',{name:'Search',exact:true}).fill('Present Perfect');await page.locator('.search-result').filter({hasText:'Present Perfect'}).first().click();await expect(page.locator('#page-title')).toHaveText('English grammar');await expect(page.locator('.grammar-rule')).toContainText('Present Perfect');
 await page.goBack();await expect(page.locator('#page-title')).toHaveText('Search');
});
test('vocabulary study, favorites, review, quiz and scoped exercises persist',async({page})=>{
 await open(page,'lesson?lesson=verbs-0-1','Study lesson');await writer(page);await button(page,'Mark as studied').click();await button(page,'Save').click();await expect.poll(()=>data(page,'em-study-v1')).toEqual([expect.objectContaining({id:0})]);await expect.poll(()=>data(page,'masterbook-known')).toMatchObject({'0':true});
 await open(page,'favorites','Favorites');await expect(page.locator('.word-card').filter({has:page.getByRole('heading',{name:'Check',exact:true})})).toBeVisible();
 await open(page,'review?lesson=verbs-0-1','Smart review');await button(page,'Reveal meaning').click();await button(page,'Good').click();await expect.poll(async()=> (await data(page,'em-reviews-v1'))?.length).toBe(1);
 await open(page,'quiz','Meaning quiz');await page.locator('.quiz-card .option').first().click();await expect.poll(async()=> (await data(page,'em-events-v2'))?.length).toBe(1);
 await open(page,'exercise?lesson=support-50-2&mode=translation','Interactive exercises');await expect(button(page,'Translation')).toHaveAttribute('aria-pressed','true');await page.getByRole('textbox',{name:'Answer in English'}).fill('Incident');await button(page,'Check').click();await expect(page.locator('.exercise-result')).toContainText('Correct');await expect.poll(()=>data(page,'em-exercises-v1')).toEqual([expect.objectContaining({id:56,correct:true,lessonId:'support-50-2',version:3})]);
 for(const mode of ['Multiple choice','Fill in the blank','Sentence order','Listening','Dictation','Context phrase selection']){await button(page,mode).click();await expect(page.locator('.exercise-card')).toBeVisible();}
 await page.reload();await expect.poll(async()=> (await data(page,'em-exercises-v1'))?.length).toBe(1);
});
test('grammar, conversation, reading and integrated XP',async({page})=>{
 await open(page,'grammar?lesson=be','English grammar');await writer(page);await button(page,'Studied — start practice').click();
 for(const [i,answer] of ["am","Is","are","are","is","are","Am","are"].entries())await page.locator('.grammar-question').nth(i).getByRole('button',{name:answer,exact:true}).click();
 await expect(page.getByText('Well done, lesson completed!',{exact:false})).toBeVisible();await expect.poll(async()=> (await data(page,'em-grammar-v1'))?.be?.best).toBe(8);
 await open(page,'conversations?lesson=coffee','English conversations');await button(page,'Mark dialogue studied').click();await page.getByRole('button',{name:/Role Customer/}).click();for(const answer of ['Hello. Can I have a small coffee, please?','Yes, please. How much is it?','Here is my card.'])await page.locator('.conversation-question').getByRole('button',{name:answer,exact:true}).click();await button(page,'Go to quiz').click();await button(page,'A small coffee').click();await button(page,'have').click();await expect(page.locator('.conversation-heading')).toContainText('Completed');
 await open(page,'reading?lesson=coffee','Reading practice');await button(page,'A small coffee').click();await expect.poll(async()=> (await data(page,'em-learning-activity-v1'))?.reading?.length).toBe(1);
 await open(page,'progress','Progress');await expect(page.getByText('Unified learning activity',{exact:true})).toBeVisible();await expect(page.locator('.header-summary')).toContainText('65 XP');await expect(page.locator('.header-summary')).toContainText('1');
 await page.reload();await expect(page.locator('.header-summary')).toContainText('65 XP');
});
test('placement resume and completion, adaptive plan, local assistant',async({page})=>{
 await open(page,'placement','Placement test');await writer(page);await button(page,'Start test').click();
 const step=async()=>{const skip=button(page,'Cannot listen — skip item');if(await skip.isVisible())await skip.click();else{await page.locator('.placement-question .option').first().click();await button(page,'Confirm and continue').click();}};
 for(let i=0;i<3;i++){await expect(page.locator('.placement-heading b')).toHaveText((i+1)+'/30');await step();}
 await page.reload();await expect(page.locator('.placement-heading b')).toHaveText('4/30');for(let i=3;i<30;i++){await expect(page.locator('.placement-heading b')).toHaveText((i+1)+'/30');await step();}
 await expect(page.locator('.placement-result')).toContainText('Question bank v3');await expect.poll(async()=> (await data(page,'em-placement-v1'))?.history?.length).toBe(1);
 await open(page,'learning-plan','My learning plan');if(await button(page,'Edit').isVisible())await button(page,'Edit').click();await button(page,'10 min').click();await page.getByRole('group',{name:'Study days'}).getByRole('button',{name:'7',exact:true}).click();await button(page,'Activate plan').click();await expect(page.locator('.lp-task').first()).toBeVisible();await expect.poll(async()=> (await data(page,'em-learning-plan-v1'))?.enabled).toBe(true);await page.locator('.lp-task button').first().click();await expect(page).not.toHaveURL(/#\/learning-plan$/);
 await open(page,'assistant','Learning assistant');await page.getByRole('textbox',{name:'Request text'}).fill('She have finished.');await button(page,'Show answer').click();await expect(page.locator('.assistant-copy')).toHaveText('She has finished.');
 await page.getByRole('button',{name:'Personalized quiz',exact:true}).click();await button(page,'Start personalized quiz').click();for(let i=0;i<5;i++){await expect.poll(async()=> (await data(page,'em-assistant-v1'))?.quiz?.answers.length).toBe(i);await page.locator('.assistant-page .option').first().click();}await expect(page.getByText(/Latest result:/)).toBeVisible();await expect.poll(async()=> (await data(page,'em-assistant-v1'))?.results.length).toBe(1);
});
test('backup download, invalid and unsafe import, validated restoration and recovery snapshot',async({page})=>{
 await open(page,'lesson?lesson=verbs-0-1','Study lesson');await writer(page);await button(page,'Save').click();await open(page,'backup','Data protection');
 const downloadPromise=page.waitForEvent('download');await button(page,'Download JSON backup').click();const download=await downloadPromise;expect(download.suggestedFilename()).toMatch(/^english-masterbook-.*\.json$/);
 const input=page.locator('input[type=file]');await input.setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"format":"english-masterbook","schema":1,"createdAt":"2025-01-01","data":{"__proto__":{"polluted":true}}}')});await expect(page.getByText(/Invalid or unsupported backup/)).toBeVisible();expect(await data(page,'masterbook-known')).toEqual({'0':true});
 const backup={format:'english-masterbook',schema:1,createdAt:new Date().toISOString(),data:{'em-language':'en','masterbook-known':{'1':true},'em-theme-v1':'dark'}};await input.setInputFiles({name:'valid.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))});await expect(page.getByText('Backup preview',{exact:true})).toBeVisible();await expect(button(page,'Confirm restore')).toBeDisabled();await page.getByRole('checkbox').check();
 // Successful restoration intentionally reloads the page. Wait for that navigation
 // before reading storage; otherwise WebKit can destroy the evaluate context.
 await Promise.all([page.waitForEvent('load',{timeout:20000}),button(page,'Confirm restore').click()]);
 await expect.poll(()=>data(page,'masterbook-known')).toEqual({'1':true});await expect(page.locator('html')).toHaveAttribute('data-theme','dark');expect(await data(page,'em-recovery-v1')).toBeTruthy();await open(page,'favorites','Favorites');await expect(page.locator('.word-card')).toHaveCount(1);await expect(page.locator('.word-card')).toContainText('Find');
});
test('cross-window single writer and corruption recovery',async({context,page})=>{
 await open(page,'lesson?lesson=verbs-0-1','Study lesson');await writer(page);const second=await context.newPage();await open(second,'lesson?lesson=verbs-0-1','Study lesson');await expect(second.getByText(/Read-only window:/)).toBeVisible();await button(second,'Save').click();expect(await data(second,'masterbook-known')).toBeNull();await button(page,'Save').click();await expect.poll(()=>data(page,'masterbook-known')).toEqual({'0':true});await page.close();await second.reload();await expect(second.getByText(/Read-only window:/)).toHaveCount(0);await button(second,'Save').click();await expect.poll(()=>data(second,'masterbook-known')).toEqual({'0':false});
 await second.evaluate(()=>localStorage.setItem('em-study-v1','BROKEN'));await second.reload();await expect(second.getByText(/Invalid data detected/)).toBeVisible();await button(second,'Mark as studied').click();await expect(second.getByText(/Cannot save: invalid data/)).toBeVisible();expect(await second.evaluate(()=>localStorage.getItem('em-study-v1'))).toBe('BROKEN');await second.close();
});
test('production offline cold lazy routes, persisted data and local text safety',async({context,page,browserName})=>{
 const server=await releaseServer();
 const base=server.base,external=[];page.on('request',req=>{if(!req.url().startsWith(server.origin)&&!req.url().startsWith('blob:')&&!req.url().startsWith('data:'))external.push(req.url());});
 try{
  await open(page,'settings','Settings',base);await writer(page);await expect(page.getByText('App files are ready for offline use.',{exact:true})).toBeVisible();await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
  const cached=await page.evaluate(async()=>{const names=await caches.keys();const out=[];for(const n of names.filter(n=>n.startsWith('english-masterbook-pwa-')))out.push(...(await (await caches.open(n)).keys()).map(r=>r.url));return out;});
  expect(cached.some(url=>/AssistantPage-.*\.js$/.test(url))).toBe(true);expect(cached.some(url=>/examples-bank-.*\.js$/.test(url))).toBe(true);expect(cached.some(url=>url.endsWith('/index.html'))).toBe(true);
  await page.evaluate(async()=>{for(const n of (await caches.keys()).filter(n=>n.startsWith('english-masterbook-pwa-'))){const c=await caches.open(n),target=(await c.keys()).find(r=>/AssistantPage-.*\.js$/.test(r.url));if(target)await c.delete(target);}window.dispatchEvent(new Event('online'));});await expect(page.getByText('Offline storage is not ready yet. Open the app while online.',{exact:true})).toBeVisible();await button(page,'Repair offline files').click();await expect(page.getByText('App files are ready for offline use.',{exact:true})).toBeVisible();
  // WebKit setOffline can reject requests before the SW sees them (Playwright #42775).
  // Stop the actual isolated origin in BOTH browsers; the server sets no-store.
  await server.stop();await expect(fetch(base,{signal:AbortSignal.timeout(3000)})).rejects.toThrow();
  if(browserName==='chromium')await context.setOffline(true);
  await open(page,'assistant','Learning assistant',base);await page.getByRole('textbox',{name:'Request text'}).fill('<img src=x onerror=alert(1)>');await button(page,'Show answer').click();await expect(page.locator('.assistant-user')).toContainText('<img src=x onerror=alert(1)>');await expect(page.locator('.assistant-user img')).toHaveCount(0);
  await open(page,'grammar?lesson=be','English grammar',base);await expect(page.locator('.grammar-rule')).toBeVisible();
  await open(page,'lesson?lesson=verbs-0-1','Study lesson',base);await expect(page.locator('.lesson-examples')).toContainText('Please check the connection.');await button(page,'Save').click();await page.reload();await expect(page.locator('#page-title')).toHaveText('Study lesson');await expect.poll(()=>data(page,'masterbook-known')).toEqual({'0':true});
  await open(page,'reading?lesson=coffee','Reading practice',base);await expect(page.locator('.reading-page')).toBeVisible();
  await button(page,'A small coffee').click();await expect(page.locator('.reading-page .option[aria-pressed=true]')).toHaveClass(/right/);
  await open(page,'speaking','Speaking studio',base);await expect(page.locator('.lx-speaking-studio .conversation-topic').first()).toBeVisible();
  await open(page,'learning-plan','My learning plan',base);await page.getByRole('group',{name:'Plan view'}).getByRole('button',{name:'Schedule',exact:true}).click();await expect(page.locator('.lp-schedule')).toHaveCount(7);
  await open(page,'review?lesson=verbs-0-1','Smart review',base);await button(page,'Reveal meaning').click();await button(page,'Good').click();await expect(page.getByTestId('review-session-count')).toHaveText('1');
  await page.reload();await expect(page.locator('#page-title')).toHaveText('Smart review');await expect.poll(async()=> (await data(page,'em-reviews-v1'))?.length).toBe(1);
  await open(page,'exercise?lesson=verbs-0-1&mode=translation&entry=0','Interactive exercises',base);await expect(page.getByRole('heading',{name:'Targeted word practice'})).toBeVisible();await page.getByRole('textbox',{name:'Answer in English'}).fill('xyz offline mistake');await button(page,'Check').click();await expect(page.locator('.incorrect-result')).toBeVisible();
  await expect.poll(async()=> (await data(page,'em-exercises-v1'))?.at(-1)?.detail?.input).toBe('xyz offline mistake');
  await open(page,'review','Smart review',base);await page.getByRole('button',{name:/Mistake center/}).click();const mistakes=page.locator('.lx-mistakes-body');await mistakes.getByText('Last captured mistake details',{exact:true}).click();await expect(mistakes.getByText('xyz offline mistake',{exact:true})).toBeVisible();await mistakes.getByRole('button',{name:'Targeted practice',exact:true}).click();await expect(page).toHaveURL(/exercise.*lesson=verbs-0-1.*mode=translation.*entry=0/);await page.getByRole('textbox',{name:'Answer in English'}).fill('Check');await button(page,'Check').click();await expect(page.locator('.exercise-result')).toContainText('Correct');
  await open(page,'library','Library',base);const evidence=page.locator('.word-card').filter({has:page.getByRole('heading',{name:'Check',exact:true})});await evidence.getByText('Practice evidence',{exact:true}).click();await expect(evidence.locator('[data-mode=translation]')).toContainText('1/2');await page.getByLabel('Sort vocabulary').selectOption('az');await expect(page.locator('.word-card')).toHaveCount(30);
  await open(page,'progress','Progress',base);await expect(page.locator('.progress-primary .metrics')).toBeVisible();expect(external).toEqual([]);
 }finally{if(browserName==='chromium')await context.setOffline(false);await server.stop();}
});
test('service worker upgrade requires consent and preserves saved data on project subpath',async({page})=>{
 const server=await releaseServer();const base=server.base;
 try{
  await open(page,'lesson?lesson=verbs-0-1','Study lesson',base);await writer(page);await button(page,'Save').click();await open(page,'settings','Settings',base);await expect(page.getByText('App files are ready for offline use.',{exact:true})).toBeVisible();await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
  const old=await page.evaluate(async()=> (await caches.keys()).filter(x=>x.startsWith('english-masterbook-pwa-')));expect(old).toHaveLength(1);
  server.upgrade();await button(page,'Check for updates').click();await expect(button(page,'Update now')).toBeVisible();
  await expect.poll(()=>data(page,'masterbook-known')).toEqual({'0':true});
  const loaded=page.waitForEvent('load',{timeout:20000});await button(page,'Update now').click();await loaded;await expect(page.locator('#page-title')).toHaveText('Settings');await expect(page.getByText('App files are ready for offline use.',{exact:true})).toBeVisible();await writer(page);
  await expect.poll(()=>page.evaluate(async()=> (await caches.keys()).filter(x=>x.startsWith('english-masterbook-pwa-')).length)).toBe(2);
  await open(page,'favorites','Favorites',base);await expect(page.locator('.word-card')).toContainText('Check');expect(await data(page,'masterbook-known')).toEqual({'0':true});
 }finally{await server.stop();}
});
test('production CSP and startup timing on a clean browser',async({page},testInfo)=>{
 const start=Date.now();await open(page,'home','Learn English the smart, engaging way');const elapsed=Date.now()-start;expect(elapsed).toBeLessThan(15000);const meta=await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');expect(meta).toContain("script-src 'self'");expect(meta).toContain("object-src 'none'");const perf=await page.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return {domContentLoaded:n?.domContentLoadedEventEnd,load:n?.loadEventEnd,viewport:innerWidth,resources:performance.getEntriesByType('resource').length};});await testInfo.attach('startup-measurement',{body:JSON.stringify({elapsed,...perf},null,2),contentType:'application/json'});
});

test('five simultaneous windows cannot overwrite the writer or export a stale backup',async({context,page})=>{await open(page,'lesson?lesson=verbs-0-1','Study lesson');await writer(page);const readers=await Promise.all(Array.from({length:4},()=>context.newPage()));for(const p of readers){await open(p,'lesson?lesson=verbs-0-1','Study lesson');await expect(p.getByText(/Read-only window:/)).toBeVisible();}await button(page,'Save').click();for(const p of readers){await button(p,'Save').click();await open(p,'backup','Data protection');await button(p,'Download JSON backup').click();await expect(p.getByText(/Could not export data/)).toBeVisible();await p.close();}await expect.poll(()=>data(page,'masterbook-known')).toEqual({'0':true});});

test('grammar learning and activity roll back together after injected storage failure',async({page})=>{
 await open(page,'grammar?lesson=be','English grammar');await writer(page);
 const keys=['em-grammar-v1','em-learning-activity-v1'];
 const before=await page.evaluate(keys=>keys.map(k=>localStorage.getItem(k)),keys);
 await page.evaluate(()=>{const original=Storage.prototype.setItem;let failed=false;Storage.prototype.setItem=function(key,value){if(!failed&&key==='em-learning-activity-v1'){failed=true;throw new DOMException('Injected quota failure','QuotaExceededError');}return original.call(this,key,value);};});
 await button(page,'Studied — start practice').click();
 await expect.poll(()=>page.evaluate(keys=>keys.map(k=>localStorage.getItem(k)),keys)).toEqual(before);
 await expect.poll(()=>data(page,'em-pending-transaction-v1')).toBeNull();
 await page.reload();await writer(page);
 await expect.poll(()=>page.evaluate(keys=>keys.map(k=>localStorage.getItem(k)),keys)).toEqual(before);
 await button(page,'Studied — start practice').click();
 await expect.poll(async()=> (await data(page,'em-grammar-v1'))?.be?.studied).toBe(true);
 await expect.poll(async()=> (await data(page,'em-learning-activity-v1'))?.events?.some(e=>e.kind==='grammar'&&e.id==='be')).toBe(true);
});

test('backup UI restores rich mistake details and adaptive plan without dropping legacy outcomes',async({page})=>{
 await open(page,'backup','Data protection');await writer(page);
 const n=Date.now(),d=new Date(n);d.setHours(0,0,0,0);const from=d.getTime(),day=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');d.setDate(d.getDate()+1);
 const preferences={minutes:10,days:7,focus:'balanced',level:'A1'};
 const plan={enabled:true,preferences,days:[{day,from,until:d.getTime(),preferences,level:'A1',weak:null,tasks:[{kind:'practice',id:'verbs-0-1',target:1,minutes:10,ids:[0],mode:'translation'}]}]};
 const attempts=[{id:1,mode:'choice',at:n-1000,correct:true,lessonId:'verbs-0-1'},{id:0,mode:'translation',at:n-500,correct:false,lessonId:'verbs-0-1',version:3,detail:{schema:1,prompt:'يفحص',input:'wrong imported answer',model:'Check'}}];
 const backup={format:'english-masterbook',schema:1,createdAt:new Date(n).toISOString(),data:{'em-language':'en','em-exercises-v1':attempts,'em-learning-plan-v1':plan}};
 await page.locator('input[type=file]').setInputFiles({name:'adaptive.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))});await expect(page.getByText('Backup preview',{exact:true})).toBeVisible();await page.getByRole('checkbox').check();
 await Promise.all([page.waitForEvent('load',{timeout:20000}),button(page,'Confirm restore').click()]);await writer(page);
 await expect.poll(()=>data(page,'em-exercises-v1')).toEqual(attempts);await expect.poll(()=>data(page,'em-learning-plan-v1')).toEqual(plan);
 await open(page,'home','Learn English the smart, engaging way');await expect(page.locator('.lx-task-list')).toContainText('Targeted word practice');await expect(page.locator('.lx-task-list')).toContainText('Check');
 await open(page,'review','Smart review');await page.getByRole('button',{name:/Mistake center/}).click();await page.getByText('Last captured mistake details',{exact:true}).click();await expect(page.getByText('wrong imported answer',{exact:true})).toBeVisible();
});

test('independent skills provide local reading feedback, hidden listening transcript and self-assessed writing',async({page})=>{
 await open(page,'assistant?lesson=skills-practice','Learning assistant');await writer(page);
 const studio=page.locator('.lx-independent');await expect(studio.getByRole('heading',{name:'Independent practice'})).toBeVisible();
 await studio.getByRole('button',{name:'In the kitchen',exact:true}).click();await expect(studio.getByRole('status')).toContainText('Correct');
 await studio.getByRole('button',{name:'Show transcript and translation',exact:true}).click();await expect(studio.locator('p[lang=ar]')).toContainText('مها');
 await studio.getByRole('button',{name:'Listening',exact:true}).click();await expect(studio.getByText('The shop opens at eight in the morning and closes at five in the afternoon.',{exact:true})).toHaveCount(0);
 await studio.getByRole('button',{name:'At five',exact:true}).click();await expect(studio.getByRole('status')).toContainText('Correct');await studio.getByRole('button',{name:'Show transcript and translation',exact:true}).click();await expect(studio.getByText('The shop opens at eight in the morning and closes at five in the afternoon.',{exact:true})).toBeVisible();
 await studio.getByRole('button',{name:'Writing',exact:true}).click();await studio.getByRole('textbox',{name:'Write in English'}).fill('I study English every day.');await expect(studio.getByText('5 words',{exact:true})).toBeVisible();await studio.getByRole('checkbox').first().check();await studio.getByRole('button',{name:'Show model for comparison'}).click();await expect(studio.locator('.lx-studio-model')).toContainText('I am Sam.');await expect(studio.getByText(/not automatically graded/)).toBeVisible();await page.reload();await expect(studio.getByRole('button',{name:'Reading',exact:true})).toHaveAttribute('aria-pressed','true');
});
