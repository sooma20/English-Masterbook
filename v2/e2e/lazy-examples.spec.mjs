import {test,expect} from '@playwright/test';
test.use({serviceWorkers:'block'});
test('example content is fetched on demand, not by home, learn or review',async({page})=>{
 await page.addInitScript(()=>{if(location.protocol==='http:'&&!localStorage.getItem('em-language'))localStorage.setItem('em-language',JSON.stringify('en'));});
 const requests=[];page.on('request',r=>{if(/examples-bank-.*\.js(?:\?|$)/.test(r.url()))requests.push(r.url());});
 await page.goto('/#/home');await expect(page.locator('.daily-example-toggle')).toBeVisible();expect(requests).toHaveLength(0);
 await page.goto('/#/learn');await expect(page.locator('.learning-group')).toHaveCount(5);expect(requests).toHaveLength(0);
 await page.goto('/#/review?lesson=verbs-0-1');await expect(page.getByRole('button',{name:'Reveal meaning',exact:true})).toBeVisible();expect(requests).toHaveLength(0);
 await page.goto('/#/home');await page.getByRole('button',{name:'Show usage example'}).click();await expect(page.locator('.daily-example')).toBeVisible();expect(requests).toHaveLength(1);
 await page.goto('/#/lesson?lesson=verbs-0-1');await expect(page.locator('.lesson-examples')).toContainText('Please check the connection.');
 await page.goto('/#/library');await page.getByRole('textbox',{name:'Search'}).fill('Please check the connection');await expect(page.locator('.word-card').filter({hasText:'Check'}).first()).toBeVisible();expect(requests).toHaveLength(1);
});
