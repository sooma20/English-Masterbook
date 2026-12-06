import {keys as backupKeys,validValue,exportBackup,type Backup} from './backup.ts';
import {backupReminderKey,validBackupReminder} from './data-protection/reminder.ts';
const keys=[...backupKeys,backupReminderKey] as const;
import {calendarKey,deviceZone} from './calendar.ts';
export type DataKey=typeof keys[number];
function validStoredValue(key:DataKey,value:unknown){return key===backupReminderKey?validBackupReminder(value):validValue(key,value);}
type Store=Pick<Storage,'getItem'|'setItem'|'removeItem'>;
export const recoveryKey='em-recovery-v1';
export const transactionKey='em-pending-transaction-v1';
export const writerLock='english-masterbook-storage-v1';
export function storageNamespace(path:string,host:string){return path==='/English-Masterbook/'||(path==='/'&&['127.0.0.1','localhost','[::1]'].includes(host))?'':'em-scope:'+encodeURIComponent(path)+':';}
export function scopedStorage(store:Store,prefix:string):Store{return prefix?{getItem:k=>store.getItem(prefix+k),setItem:(k,v)=>store.setItem(prefix+k,v),removeItem:k=>store.removeItem(prefix+k)}:store;}
export type StorageFailure='readonly'|'conflict'|'invalid'|'unavailable'|'quota'|'pending'|'unknown';
export class StorageProblem extends Error {
 readonly code:StorageFailure;
 constructor(code:StorageFailure){super(code);this.code=code;}
}
export class DataStore {
 private blocked=false;
 private readonly snapshot=new Map<DataKey,string|null>();
 readonly invalidKeys:DataKey[]=[];
 readonly unavailable:boolean;
 private readonly store:Store|null;
 readonly writable:boolean;
 constructor(store:Store|null,writable:boolean){
  this.store=store;this.writable=writable;
  let unavailable=!store;
  if(store){try{const pending=readJournal(store);if(pending){if(writable)rollback(store,pending);else this.blocked=true;}}catch{this.blocked=true;}}
  for(const key of keys){
   try{let pending:Journal|null=null;if(this.blocked&&store){try{pending=readJournal(store);}catch{/* retain actual raw data for diagnostic export */}}const raw=pending&&Object.prototype.hasOwnProperty.call(pending.before,key)?pending.before[key]??null:store?.getItem(key)??null;this.snapshot.set(key,raw);
    if(raw!==null&&!this.isValid(key,raw))this.invalidKeys.push(key);
   }catch{unavailable=true;this.snapshot.set(key,null);}
  }
  this.unavailable=unavailable;
 }
 get pending(){if(this.blocked)return true;try{return !!this.store?.getItem(transactionKey);}catch{return true;}}
 // Conservative estimate only; browser quotas vary. Never discard old histories.
 get estimatedBytes(){let n=0;for(const [k,v] of this.snapshot)if(v!==null)n+=2*(k.length+v.length);return n;}
 private isValid(key:DataKey,raw:string){try{return validStoredValue(key,JSON.parse(raw));}catch{return false;}}
 read<T>(key:DataKey,fallback:T):T{
  const raw=this.snapshot.get(key);
  if(raw==null||this.invalidKeys.includes(key))return fallback;
  try{return JSON.parse(raw) as T;}catch{return fallback;}
 }
 private requireWriter(){if(!this.store||this.unavailable)throw new StorageProblem('unavailable');if(!this.writable)throw new StorageProblem('readonly');if(this.blocked||this.store.getItem(transactionKey)!==null)throw new StorageProblem('pending');return this.store;}
 private check(store:Store,key:DataKey){if(store.getItem(key)!==this.snapshot.get(key))throw new StorageProblem('conflict');}
 write(key:DataKey,value:unknown){
  const store=this.requireWriter();
  if(!keys.includes(key)||this.invalidKeys.includes(key)||!validStoredValue(key,value))throw new StorageProblem('invalid');
  this.check(store,key);
  const raw=JSON.stringify(value);
  try{store.setItem(key,raw);}catch(e){throw classify(e);}
  this.snapshot.set(key,raw);
 }
 export():Backup{
  if(this.unavailable||!this.store)throw new StorageProblem('unavailable');
  if(this.blocked||this.store.getItem(transactionKey)!==null)throw new StorageProblem('pending');
  for(const key of keys)this.check(this.store,key);
  return exportBackup({getItem:key=>this.snapshot.get(key as DataKey)??null,setItem:()=>{throw Error('read only');},removeItem:()=>{throw Error('read only');}});
 }
 recovery(){
  return {format:'english-masterbook-raw-recovery',createdAt:new Date().toISOString(),data:Object.fromEntries(this.snapshot),beforeRestore:this.store?.getItem(recoveryKey)??null,pendingTransaction:this.store?.getItem(transactionKey)??null};
 }
 // Multi-key writes are synchronous under the same exclusive writer lock.
 // Until the journal is removed, the transaction is uncommitted and restart rolls it back.
 private transact(store:Store,after:Partial<Record<DataKey,string|null>>){
  const changed=(Object.keys(after) as DataKey[]).filter(k=>after[k]!==this.snapshot.get(k));
  if(!changed.length)return;
  for(const k of changed)this.check(store,k);
  if(changed.length===1){const k=changed[0];try{writeRaw(store,k,after[k]??null);}catch(e){throw classify(e);}this.snapshot.set(k,after[k]??null);return;}
  const journal:Journal={version:1,before:Object.fromEntries(changed.map(k=>[k,this.snapshot.get(k)??null])),after:Object.fromEntries(changed.map(k=>[k,after[k]??null]))};
  try{store.setItem(transactionKey,JSON.stringify(journal));}catch(e){throw classify(e);}
  try{
   for(const k of changed){this.check(store,k);writeRaw(store,k,journal.after[k]??null);}
   store.removeItem(transactionKey);
  }catch(e){
   try{rollback(store,journal);}catch{this.blocked=true;throw new StorageProblem('pending');}
   throw classify(e);
  }
  for(const k of changed)this.snapshot.set(k,journal.after[k]??null);
 }
 writeBatch(values:Partial<Record<DataKey,unknown>>){
  const store=this.requireWriter(),after:Partial<Record<DataKey,string|null>>={};
  for(const [key,value] of Object.entries(values)){const k=key as DataKey;if(!keys.includes(k)||this.invalidKeys.includes(k)||!validStoredValue(k,value))throw new StorageProblem('invalid');after[k]=JSON.stringify(value);}
  this.transact(store,after);
 }
 restore(raw:unknown){
  const store=this.requireWriter();for(const key of keys)this.check(store,key);
  const backup=validateRestore(raw);
  // A legacy backup does not contain its original timezone. Preserve the established local reward calendar rather than silently resetting it.
  const existingZone=this.read(calendarKey,'');
  if(backup.data[calendarKey]===undefined&&existingZone)backup.data[calendarKey]=existingZone;
  try{store.setItem(recoveryKey,JSON.stringify({createdAt:new Date().toISOString(),data:Object.fromEntries(this.snapshot)}));}catch(e){throw classify(e);}
  const after:Partial<Record<DataKey,string|null>>={};
  // A restored snapshot is not evidence that this device has a fresh external copy.
  for(const k of keys)after[k]=k===backupReminderKey?null:Object.prototype.hasOwnProperty.call(backup.data,k)?JSON.stringify(backup.data[k]):null;
  this.transact(store,after);this.invalidKeys.splice(0);
 }

}
type Journal={version:1;before:Partial<Record<DataKey,string|null>>;after:Partial<Record<DataKey,string|null>>};
function classify(error:unknown):StorageProblem{if(error instanceof StorageProblem)return error;const name=error instanceof Error?error.name:'';if(name==='QuotaExceededError'||(error instanceof Error&&error.message==='full'))return new StorageProblem('quota');if(name==='SecurityError')return new StorageProblem('unavailable');return new StorageProblem('unknown');}
function readJournal(store:Store):Journal|null{const raw=store.getItem(transactionKey);if(raw===null)return null;const j=JSON.parse(raw);const valid=(v:unknown)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.entries(v).every(([k,x])=>keys.includes(k as DataKey)&&(typeof x==='string'||x===null));if(j?.version!==1||!valid(j.before)||!valid(j.after)||Object.keys(j.before).length!==Object.keys(j.after).length||Object.keys(j.before).some(k=>!Object.prototype.hasOwnProperty.call(j.after,k)))throw new StorageProblem('pending');return j;}
function writeRaw(store:Store,k:DataKey,v:string|null){if(v===null)store.removeItem(k);else store.setItem(k,v);}
function rollback(store:Store,j:Journal){const changed=Object.keys(j.before) as DataKey[];for(const k of changed){const raw=store.getItem(k);if(raw!==j.before[k]&&raw!==j.after[k])throw new StorageProblem('conflict');}for(const k of changed)if(store.getItem(k)!==j.before[k])writeRaw(store,k,j.before[k]??null);store.removeItem(transactionKey);}
import {parseBackup as validateRestore} from './backup.ts';
export let dataStore:DataStore;
// A live exclusive Web Lock is retained for the lifetime of the mounted writer.
// Other tabs may read/export but must reload to acquire write access. If locks
// are unavailable, fail closed rather than silently allowing concurrent writes.
export function startStorage(render:()=>void){
 let started=false;const location=new URL('.',document.baseURI),namespace=storageNamespace(location.pathname,location.hostname);
 function mount(writable:boolean){if(started)return;started=true;let store:Store|null=null;try{store=scopedStorage(window.localStorage,namespace);}catch{}dataStore=new DataStore(store,writable);if(writable&&!dataStore.read(calendarKey,'')){try{dataStore.write(calendarKey,deviceZone());}catch{dataStore=new DataStore(store,false);}}render();}
 acquireWriter(navigator.locks,writerLock+namespace,mount);
}
// Allow a short, cancellable acquisition window for a recently closed/reloaded
// writer. A busy lock still yields read-only mode; never steal or bypass it.
export function acquireWriter(locks:Pick<LockManager,'request'>|undefined,name:string,mount:(writable:boolean)=>void,graceMs=2000){
 if(!locks){mount(false);return;}
 const controller=new AbortController();
 let decided=false;
 const finish=(writable:boolean)=>{if(decided)return;decided=true;clearTimeout(timer);mount(writable);};
 const timer=setTimeout(()=>{controller.abort();finish(false);},graceMs);
 try{void locks.request(name,{mode:'exclusive',signal:controller.signal},lock=>{
  if(!lock||controller.signal.aborted||decided){finish(false);return;}
  finish(true);
  // The browser releases the exclusive lock when its document is destroyed.
  return new Promise<void>(()=>{});
 }).catch(()=>finish(false));}catch{finish(false);}
}
export function storageMessage(t:(ar:string,en:string)=>string,error:unknown){
 const code=error instanceof StorageProblem?error.code:'unknown';
 switch(code){
 case 'readonly':return t('هذه النافذة للقراءة فقط. أغلق نافذة التطبيق الأخرى ثم أعد التحميل.','This window is read-only. Close the other app window and reload.');
 case 'conflict':return t('تغيرت البيانات خارج هذه النافذة. أعد التحميل قبل الحفظ.','Data changed outside this window. Reload before saving.');
 case 'invalid':return t('تعذر الحفظ: توجد بيانات غير صالحة. صدّر نسخة الاسترداد أولاً.','Cannot save: invalid data. Export a recovery copy first.');
 case 'unavailable':return t('التخزين المحلي غير متاح.','Local storage is unavailable.');
 case 'pending':return t('توجد معاملة غير مكتملة. أغلق النوافذ الأخرى وأعد التحميل لاسترداد البيانات.','A transaction is pending. Close other windows and reload to recover data.');
 case 'quota':return t('تعذر حفظ البيانات على الجهاز. تحقق من مساحة التخزين.','Could not save to this device. Check storage.');
 default:return t('تعذر إكمال عملية التخزين. احتفظ بنسخة استرداد وأعد التحميل.','Storage operation failed. Keep a recovery copy and reload.');
 }
}
