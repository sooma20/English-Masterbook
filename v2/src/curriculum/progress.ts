import {MAX_STORED_TIME,rewardDay,shiftDay} from '../calendar.ts';
import {units} from './catalog.ts';
import {modes,type Attempt} from '../exercises/engine.ts';
export type StudyEvent={id:number;at:number};
export type Goals={daily:number;weekly:number};
const active=new Set(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds)));
export function validStudy(raw:unknown):StudyEvent[]{return Array.isArray(raw)?raw.filter((v):v is StudyEvent=>!!v&&active.has(v.id)&&Number.isFinite(v.at)&&v.at>=0&&v.at<=MAX_STORED_TIME):[]}
export function validGoals(raw:unknown):Goals{const v=raw as Partial<Goals>|null;return {daily:Number.isInteger(v?.daily)&&v!.daily!>=1&&v!.daily!<=100?v!.daily!:10,weekly:Number.isInteger(v?.weekly)&&v!.weekly!>=1&&v!.weekly!<=active.size?v!.weekly!:50}}
export function accuracy(a:readonly Attempt[]){return a.length?Math.round(100*a.filter(x=>x.correct).length/a.length):null}
export function lessonStats(ids:number[],studied:ReadonlySet<number>,stable:ReadonlySet<number>,attempts:Attempt[]){
 const a=attempts.filter(x=>ids.includes(x.id)),seen=new Set(a.map(x=>x.id)),right=new Set(a.filter(x=>x.correct).map(x=>x.id));
 const covered=ids.filter(id=>studied.has(id)).length,score=accuracy(a);
 return {covered,total:ids.length,stable:ids.filter(id=>stable.has(id)).length,score,attempts:a.length,complete:ids.length>0&&covered===ids.length&&ids.every(id=>seen.has(id)&&right.has(id))&&a.length>0&&a.filter(x=>x.correct).length*5>=a.length*4};
}
export function dayKey(d:Date){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function analytics(study:StudyEvent[],attempts:Attempt[],reviewed:ReadonlySet<number>,stable:ReadonlySet<number>,activity:(StudyEvent&{legacyDay?:string})[],legacyXP:number,now=new Date(),zone?:string){
 const nowMs=now.getTime(),studied=new Set(reviewed);
 for(const e of study)if(e.at<=nowMs)studied.add(e.id);
 const byEntry=new Map<number,Attempt[]>(),modeCounts=new Map<(typeof modes)[number],{total:number;correct:number}>();
 for(const mode of modes)modeCounts.set(mode,{total:0,correct:0});
 const today=rewardDay(now,zone),byDay=new Map<string,Set<number>>(),bonusKeys=new Set<string>();
 const add=(e:StudyEvent,key:string)=>{if(!active.has(e.id)||key>today)return;let group=byDay.get(key);if(!group){group=new Set();byDay.set(key,group);}group.add(e.id);};
 let total=0,right=0;
 for(const a of attempts){
  if(!active.has(a.id)||!(a.at<=nowMs))continue;
  total++;if(a.correct)right++;
  const list=byEntry.get(a.id);if(list)list.push(a);else byEntry.set(a.id,[a]);
  const count=modeCounts.get(a.mode);if(count){count.total++;if(a.correct)count.correct++;}
  const day=rewardDay(new Date(a.at),zone);add(a,day);
  if(a.correct)bonusKeys.add(a.id+':'+a.mode+':'+day);
 }
 const lessons=units.flatMap(u=>u.lessons.map(l=>({...lessonStats(l.entryIds,studied,stable,l.entryIds.flatMap(id=>byEntry.get(id)??[])),id:l.id,category:u.category,unit:u.id,ar:u.ar,en:u.en})));
 for(const e of study)if(e.at<=nowMs)add(e,rewardDay(new Date(e.at),zone));for(const e of activity)if(e.legacyDay||e.at<=nowMs)add(e,e.legacyDay??rewardDay(new Date(e.at),zone));
 const days=Array.from({length:28},(_,i)=>{const day=shiftDay(today,-27+i);return {day,count:byDay.get(day)?.size??0}});
 const week=new Set(days.slice(-7).flatMap(d=>[...(byDay.get(d.day)??[])])).size;
 const bonus=bonusKeys.size*5;
 const completed=lessons.filter(l=>l.complete).length;
 const xp=legacyXP+bonus;
 return {lessons,completed,xp,level:1+Math.floor(xp/100),days,week,today:days[27].count,accuracy:total?Math.round(100*right/total):null,modes:modes.map(mode=>{const count=modeCounts.get(mode)!;return {mode,total:count.total,score:count.total?Math.round(100*count.correct/count.total):null};}),recommendations:lessons.filter(l=>!l.complete).sort((a,b)=>(a.score??101)-(b.score??101)||b.covered-a.covered).slice(0,5),achievements:[{id:'first',earned:studied.size>0},{id:'lesson',earned:completed>0},{id:'ten',earned:completed>=10},{id:'practice',earned:total>=50},{id:'accuracy',earned:total>=20&&right*5>=total*4},{id:'xp',earned:xp>=500},{id:'week',earned:days.slice(-7).every(d=>d.count>0)}]};
}
