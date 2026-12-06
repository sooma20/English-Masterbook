import test from 'node:test';
import assert from 'node:assert/strict';
import {backupReminderKey,validBackupReminder,reminderStatus,confirmBackup,snoozeBackup} from '../src/data-protection/reminder.ts';
import {disabledSyncAdapter} from '../src/data-protection/sync.ts';
import {DataStore} from '../src/storage.ts';
import {parseBackup} from '../src/backup.ts';
const days=Array.from({length:20},(_,i)=>'2026-11-'+String(i+1).padStart(2,'0'));
test('reminder counts distinct active days, not elapsed calendar days or future records',()=>{
 assert.equal(reminderStatus({},days.slice(0,13),'2026-12-01').due,false);
 assert.equal(reminderStatus({},[...days.slice(0,14),days[0],days[1],'2027-01-01','invalid'],'2026-12-01').activeDays,14);
 assert.equal(reminderStatus({},days.slice(0,14),'2026-12-01').due,true);
 assert.equal(reminderStatus({},['2026-01-01','2026-11-01'],'2026-12-01').remaining,12);
 assert.equal(reminderStatus({lastConfirmedDay:'2027-01-01'},days,'2026-12-01').due,true);
});
test('confirmation resets the counter and snooze expires after three further active days',()=>{
 const state=confirmBackup('2026-11-01');assert.equal(reminderStatus(state,days.slice(0,14),days[13]).activeDays,13);
 assert.equal(reminderStatus(state,days.slice(0,15),days[14]).due,true);
 const postponed=snoozeBackup(state,days[14]);assert.equal(reminderStatus(postponed,days.slice(0,17),days[16]).snoozed,true);
 assert.equal(reminderStatus(postponed,days.slice(0,18),days[17]).due,true);
 assert.deepEqual(confirmBackup(days[17]),{lastConfirmedDay:days[17]});
 assert.equal(reminderStatus(confirmBackup(days[17]),days,days[19]).activeDays,2);
});
test('reminder metadata is validated and isolated from portable backups, old restores reset only reminder metadata',()=>{
 for(const value of [null,[],{lastConfirmedDay:'2026-02-30'},{snoozedDay:1},{unknown:true}])assert.equal(validBackupReminder(value),false);
 assert.ok(validBackupReminder({}));assert.ok(validBackupReminder(confirmBackup(days[0])));
 const map=new Map([['masterbook-known','{"0":true}'],['other','keep']]);
 const store={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
 const d=new DataStore(store,true),original=d.export();d.write(backupReminderKey,confirmBackup(days[0]));
 assert.deepEqual(d.export().data,original.data);assert.equal(backupReminderKey in d.export().data,false);
 assert.equal(new DataStore(store,true).read(backupReminderKey,{}).lastConfirmedDay,days[0]);
 assert.throws(()=>new DataStore(store,false).write(backupReminderKey,{}));
 assert.throws(()=>d.write(backupReminderKey,{lastConfirmedDay:'invalid'}));
 assert.deepEqual(parseBackup(original),original);
 d.restore(original);assert.equal(map.has(backupReminderKey),false);assert.equal(map.get('masterbook-known'),'{"0":true}');assert.equal(map.get('other'),'keep');
});
test('disabled cloud adapter never reads the backup or performs network requests',async()=>{
 const adapter=disabledSyncAdapter();
 const poison=new Proxy({}, {get(){throw Error('must not inspect disabled backup');}});
 assert.deepEqual(await adapter.status(),{status:'disabled'});
 assert.deepEqual(await adapter.pull(),{status:'disabled'});
 assert.deepEqual(await adapter.push(poison,null),{status:'disabled'});
});
