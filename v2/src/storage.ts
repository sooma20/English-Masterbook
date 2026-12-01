import {keys,validValue,exportBackup,restoreBackup,type Backup} from './backup.ts';
export type DataKey=typeof keys[number];
type Store=Pick<Storage,'getItem'|'setItem'|'removeItem'>;
export const recoveryKey='em-recovery-v1';
export const writerLock='english-masterbook-storage-v1';
export type StorageFailure='readonly'|'conflict'|'invalid'|'unavailable'|'quota';
export class StorageProblem extends Error {
 readonly code:StorageFailure;
 constructor(code:StorageFailure){super(code);this.code=code;}
}
export class DataStore {
 private readonly snapshot=new Map<DataKey,string|null>();
 readonly invalidKeys:DataKey[]=[];
 readonly unavailable:boolean;
 private readonly store:Store|null;
 readonly writable:boolean;
 constructor(store:Store|null,writable:boolean){
  this.store=store;this.writable=writable;
  let unavailable=!store;
  for(const key of keys){
   try{const raw=store?.getItem(key)??null;this.snapshot.set(key,raw);
    if(raw!==null&&!this.isValid(key,raw))this.invalidKeys.push(key);
   }catch{unavailable=true;this.snapshot.set(key,null);}
  }
  this.unavailable=unavailable;
 }
 private isValid(key:DataKey,raw:string){try{return validValue(key,JSON.parse(raw));}catch{return false;}}
 read<T>(key:DataKey,fallback:T):T{
  const raw=this.snapshot.get(key);
  if(raw==null||this.invalidKeys.includes(key))return fallback;
  try{return JSON.parse(raw) as T;}catch{return fallback;}
 }
 private requireWriter(){if(!this.store||this.unavailable)throw new StorageProblem('unavailable');if(!this.writable)throw new StorageProblem('readonly');return this.store;}
 private check(store:Store,key:DataKey){if(store.getItem(key)!==this.snapshot.get(key))throw new StorageProblem('conflict');}
 write(key:DataKey,value:unknown){
  const store=this.requireWriter();
  if(this.invalidKeys.includes(key)||!validValue(key,value))throw new StorageProblem('invalid');
  this.check(store,key);
  const raw=JSON.stringify(value);
  try{store.setItem(key,raw);}catch{throw new StorageProblem('quota');}
  this.snapshot.set(key,raw);
 }
 export():Backup{
  if(this.unavailable)throw new StorageProblem('unavailable');
  return exportBackup({getItem:key=>this.snapshot.get(key as DataKey)??null,setItem:()=>{throw Error('read only');},removeItem:()=>{throw Error('read only');}});
 }
 recovery(){
  return {format:'english-masterbook-raw-recovery',createdAt:new Date().toISOString(),data:Object.fromEntries(this.snapshot),beforeRestore:this.store?.getItem(recoveryKey)??null};
 }
 restore(raw:unknown){
  const store=this.requireWriter();
  for(const key of keys)this.check(store,key);
  // Validate before writing even the recovery journal; normal restore also validates.
  const backup=validateRestore(raw);
  try{store.setItem(recoveryKey,JSON.stringify({createdAt:new Date().toISOString(),data:Object.fromEntries(this.snapshot)}));}
  catch{throw new StorageProblem('quota');}
  const adapter:Store={
   getItem:key=>store.getItem(key),
   setItem:(key,value)=>{const k=key as DataKey;this.check(store,k);store.setItem(key,value);this.snapshot.set(k,value);},
   removeItem:key=>{const k=key as DataKey;this.check(store,k);store.removeItem(key);this.snapshot.set(k,null);}
  };
  restoreBackup(adapter,backup);
  this.invalidKeys.splice(0);
 }
}
import {parseBackup as validateRestore} from './backup.ts';
export let dataStore:DataStore;
// A live exclusive Web Lock is retained for the lifetime of the mounted writer.
// Other tabs may read/export but must reload to acquire write access. If locks
// are unavailable, fail closed rather than silently allowing concurrent writes.
export function startStorage(render:()=>void){
 let started=false;
 function mount(writable:boolean){if(started)return;started=true;let store:Storage|null=null;try{store=window.localStorage;}catch{}dataStore=new DataStore(store,writable);render();}
 if(!navigator.locks){mount(false);return;}
 try{void navigator.locks.request(writerLock,{mode:'exclusive',ifAvailable:true},lock=>{
  mount(!!lock);
  if(lock)return new Promise<void>(()=>{});
 }).catch(()=>mount(false));}catch{mount(false);}
}
export function storageMessage(t:(ar:string,en:string)=>string,error:unknown){
 const code=error instanceof StorageProblem?error.code:'quota';
 switch(code){
 case 'readonly':return t('هذه النافذة للقراءة فقط. أغلق نافذة التطبيق الأخرى ثم أعد التحميل.','This window is read-only. Close the other app window and reload.');
 case 'conflict':return t('تغيرت البيانات خارج هذه النافذة. أعد التحميل قبل الحفظ.','Data changed outside this window. Reload before saving.');
 case 'invalid':return t('تعذر الحفظ: توجد بيانات غير صالحة. صدّر نسخة الاسترداد أولاً.','Cannot save: invalid data. Export a recovery copy first.');
 case 'unavailable':return t('التخزين المحلي غير متاح.','Local storage is unavailable.');
 default:return t('تعذر حفظ البيانات على الجهاز. تحقق من مساحة التخزين.','Could not save to this device. Check storage.');
 }
}
