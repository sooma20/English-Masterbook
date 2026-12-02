import {test,expect} from '@playwright/test';import {createRequire} from 'node:module';const require=createRequire(import.meta.url),axePath=require.resolve('axe-core/axe.min.js');
test.use({bypassCSP:true});
test('critical accessibility violations and unnamed controls across key screens',async({page},testInfo)=>{
 await page.addInitScript(()=>{if(location.protocol==='http:'){localStorage.setItem('em-language',JSON.stringify('en'));localStorage.setItem('em-theme-v1',JSON.stringify('dark'));}});
 const reports=[];for(const route of ['home','learn','lesson?lesson=verbs-0-1','grammar?lesson=be','review','learning-plan','progress','backup']){await page.goto('/#/'+route);await expect(page.locator('#page-title')).toBeVisible();await page.locator('.app-content .empty-state[role=status]').waitFor({state:'detached'});await page.addScriptTag({path:axePath});const result=await page.evaluate(async()=>{const a=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return a.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));});reports.push({route,violations:result});}
 await testInfo.attach('axe-results',{body:JSON.stringify(reports,null,2),contentType:'application/json'});expect(reports.flatMap(r=>r.violations.filter(v=>v.impact==='critical'))).toEqual([]);
});
