import {test,expect} from '@playwright/test';
test('backup reminder counts fourteen active days, snoozes and only resets after explicit confirmation',async({page})=>{
 await page.addInitScript(()=>{
  if(location.protocol!=='http:')return;
  if(localStorage.getItem('em-language')===null)localStorage.setItem('em-language','"en"');
  if(localStorage.getItem('em-calendar-zone-v1')===null)localStorage.setItem('em-calendar-zone-v1','"UTC"');
  if(localStorage.getItem('em-events-v2')===null){
   const today=new Date();const events=Array.from({length:14},(_,i)=>({id:0,day:new Date(Date.UTC(today.getUTCFullYear(),today.getUTCMonth(),today.getUTCDate()-i)).toISOString().slice(0,10),kind:'quiz',correct:true}));
   localStorage.setItem('em-events-v2',JSON.stringify(events));
  }
 });
 await page.goto('/#/home');const reminder=page.getByRole('region',{name:'Backup reminder'});
 await expect(reminder).toBeVisible();await expect(reminder).toContainText('14 active learning days');
 await reminder.getByRole('button',{name:'Remind me after 3 active days'}).click();await expect(reminder).toHaveCount(0);
 await page.reload();await expect(reminder).toHaveCount(0);
 await page.goto('/#/backup');await expect(page.locator('.backup-reminder-details').first()).toContainText('14 / 14');
 await expect(page.getByRole('button',{name:'I verified the backup was saved'})).toHaveCount(0);
 const before=await page.evaluate(()=>localStorage.getItem('em-events-v2'));
 await page.getByRole('button',{name:'Download JSON backup'}).click();
 await expect(page.getByRole('button',{name:'I verified the backup was saved'})).toBeVisible();
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('em-backup-reminder-v1')).lastConfirmedDay)).toBeUndefined();
 await page.getByRole('button',{name:'I verified the backup was saved'}).click();
 await expect(page.locator('.backup-reminder-details').first()).toContainText('0 / 14');
 expect(await page.evaluate(()=>localStorage.getItem('em-events-v2'))).toBe(before);
 await page.reload();await expect(page.locator('.backup-reminder-details').first()).toContainText('0 / 14');
 await page.goto('/#/home');await expect(reminder).toHaveCount(0);
});
