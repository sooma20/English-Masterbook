// Device-only metadata. Not part of the portable backup or the learning log.
export const backupReminderKey='em-backup-reminder-v1' as const;
export const BACKUP_INTERVAL=14,SNOOZE_INTERVAL=3;
export type BackupReminder={lastConfirmedDay?:string;snoozedDay?:string};
function validDay(value:unknown):value is string{
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const date=new Date(value+'T00:00:00Z');
 return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value&&date.getUTCFullYear()<=2100;
}
export function validBackupReminder(value:unknown):value is BackupReminder{
 if(!value||typeof value!=='object'||Array.isArray(value))return false;
 return Object.entries(value).every(([key,day])=>(key==='lastConfirmedDay'||key==='snoozedDay')&&validDay(day));
}
export function reminderStatus(state:BackupReminder,activity:Iterable<string>,today:string){
 if(!validDay(today))return {due:false,activeDays:0,remaining:BACKUP_INTERVAL,snoozed:false};
 // Clock rollback: future anchors must not suppress a reminder.
 const confirmed=validDay(state.lastConfirmedDay)&&state.lastConfirmedDay<=today?state.lastConfirmedDay:undefined;
 const snoozed=validDay(state.snoozedDay)&&state.snoozedDay<=today&&(!confirmed||state.snoozedDay>=confirmed)?state.snoozedDay:undefined;
 const days=[...new Set([...activity].filter(day=>validDay(day)&&day<=today&&(!confirmed||day>confirmed)))];
 const activeDays=days.length,remaining=Math.max(0,BACKUP_INTERVAL-activeDays);
 const deferred=!!snoozed&&days.filter(day=>day>snoozed).length<SNOOZE_INTERVAL;
 return {due:remaining===0&&!deferred,activeDays,remaining,snoozed:remaining===0&&deferred};
}
export function confirmBackup(today:string):BackupReminder{if(!validDay(today))throw Error('Invalid day');return {lastConfirmedDay:today};}
export function snoozeBackup(state:BackupReminder,today:string):BackupReminder{if(!validDay(today))throw Error('Invalid day');return {...state,snoozedDay:today};}
