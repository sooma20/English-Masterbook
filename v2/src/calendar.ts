// Preserve the reward calendar across travel; legacy dates cannot be reconstructed.
export const calendarKey='em-calendar-zone-v1' as const;
const formats=new Map<string,Intl.DateTimeFormat>();
// Exact timestamp + explicit reward zone; bounded, in-memory only.
// Device-local dates are deliberately not cached because the device zone may change.
const rewardDays=new Map<string,string>();
const rewardDayLimit=8192;
export function validZone(zone:unknown):zone is string{
 if(typeof zone!=='string'||zone.length>100||!zone)return false;
 try{new Intl.DateTimeFormat('en',{timeZone:zone});return true;}catch{return false;}
}
export function deviceZone(){return Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';}
export function rewardDay(date:Date,zone?:string){
 if(!zone)return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
 let fmt=formats.get(zone);if(!fmt){fmt=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',calendar:'gregory',numberingSystem:'latn'});formats.set(zone,fmt);}
 const key=zone+':'+date.getTime(),cached=rewardDays.get(key);if(cached!==undefined)return cached;
 const p=fmt.formatToParts(date),day=['year','month','day'].map(k=>p.find(v=>v.type===k)?.value).join('-');
 if(rewardDays.size>=rewardDayLimit){const oldest=rewardDays.keys().next();if(!oldest.done)rewardDays.delete(oldest.value);}
 rewardDays.set(key,day);return day;
}
// Structural bounds, deliberately independent of the current device clock.
export const MAX_STORED_TIME=Date.UTC(2100,0,1);

export function shiftDay(day:string,delta:number){const d=new Date(day+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+delta);return d.toISOString().slice(0,10);}
