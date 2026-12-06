import {test,expect} from '@playwright/test';
test('practical curriculum paths open lessons and exercises with saved progress',async({page})=>{
 await page.addInitScript(()=>{if(location.protocol==='http:'&&!localStorage.getItem('em-language'))localStorage.setItem('em-language','"en"');});
 await page.goto('/#/learn');
 await expect(page.locator('.path-card')).toHaveCount(13);
 for(const [group,names] of [['Daily life',['Daily Conversation']],['Travel',['Travel English']],['Professional English',['Job Interviews','Professional Email Writing']]]){
  await page.locator('.lx-collection-trigger').filter({hasText:group}).click();
  for(const name of names)await expect(page.locator('.path-card').filter({hasText:name})).toBeVisible();
 }
 await page.locator('.path-card').filter({hasText:'Job Interviews'}).click();await page.getByRole('button',{name:'Continue learning',exact:true}).click();await expect(page).toHaveURL(/lesson=job-interviews-1-1/);
 await page.goto('/#/lesson?lesson=job-interviews-1-1');
 await expect(page.locator('#page-title')).toHaveText('Study lesson');
 await expect(page.locator('.lesson-examples')).toContainText('I found a job opening online.');
 await page.getByRole('button',{name:'Mark as studied',exact:true}).click();
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('em-study-v1')).some(x=>x.id===570))).toBe(true);
 await page.goto('/#/exercise?lesson=job-interviews-1-1&mode=dictation');
 await expect(page.locator('#page-title')).toHaveText('Interactive exercises');
 await expect(page.getByRole('textbox',{name:'Answer in English'})).toBeVisible();
});
