import {test,expect} from '@playwright/test';
const percentile=(values,p)=>[...values].sort((a,b)=>a-b)[Math.ceil(values.length*p)-1];
test('paired baseline and candidate review action timing under identical synthetic history',async({browser},testInfo)=>{
 test.skip(!process.env.EM_VISUAL_BASELINE,'Requires the independently built immutable v2.5.5 baseline');
 const at=Date.now()-365*86400000,log=Array.from({length:1000},(_,i)=>({id:i%20,at:at+i*1000,grade:1}));
 const reports={};
 for(const [label,port] of [['baseline',4174],['candidate',4173]]){
  const context=await browser.newContext({...testInfo.project.use,baseURL:'http://127.0.0.1:'+port,serviceWorkers:'block',reducedMotion:'reduce'});
  try{
   await context.addInitScript(log=>{if(location.protocol==='http:'&&!localStorage.getItem('em-reviews-v1')){localStorage.setItem('em-language','"en"');localStorage.setItem('em-reviews-v1',JSON.stringify(log));}},log);
   const page=await context.newPage();await page.goto('/#/review');await expect(page.getByRole('button',{name:'Reveal meaning',exact:true})).toBeVisible();
   const samples=[];
   for(let i=0;i<20;i++){
    await page.getByRole('button',{name:'Reveal meaning',exact:true}).click();
    const good=page.getByRole('button',{name:'Good',exact:true});
    const ms=await good.evaluate(async el=>{const start=performance.now();el.click();await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));return performance.now()-start;});
    await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('em-reviews-v1')).length)).toBe(1001+i);
    if(label==='baseline')await expect(page.locator('.page-intro')).toContainText((i+1)+' reviews this session');
    else await expect(page.getByTestId('review-session-count')).toHaveText(String(i+1));
    samples.push(ms);
   }
   reports[label]={samples,p50:percentile(samples,.5),p95:percentile(samples,.95)};
  }finally{await context.close();}
 }
 const ratio=reports.candidate.p95/reports.baseline.p95;
 const result={...reports,ratio,absoluteTargetMs:250,relativeTargetRatio:1.2,absolutePass:reports.candidate.p95<250,relativePass:ratio<=1.2,method:'Grade button DOM click through two animation frames; persistence and session count checked separately; shared CI, not physical device'};
 await testInfo.attach('paired-review-performance',{body:JSON.stringify(result,null,2),contentType:'application/json'});
 console.log('PAIRED_REVIEW_PERFORMANCE '+testInfo.project.name+' '+JSON.stringify(result));
 // Absolute budget is a gate. Relative comparison is recorded, not a noisy single-run assertion.
 expect(reports.candidate.p95).toBeLessThan(250);
});
