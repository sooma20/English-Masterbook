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
 const studied=new Set([...reviewed,...study.filter(e=>e.at<=now.getTime()).map(e=>e.id)]);
 const valid=attempts.filter(a=>active.has(a.id)&&a.at<=now.getTime());
 const byEntry=new Map<number,Attempt[]>();for(const a of valid){const list=byEntry.get(a.id);if(list)list.push(a);else byEntry.set(a.id,[a]);}
 const lessons=units.flatMap(u=>u.lessons.map(l=>({...lessonStats(l.entryIds,studied,stable,l.entryIds.flatMap(id=>byEntry.get(id)??[])),id:l.id,category:u.category,unit:u.id,ar:u.ar,en:u.en})));
 const today=rewardDay(now,zone),byDay=new Map<string,Set<number>>();const add=(e:StudyEvent,key:string)=>{if(!active.has(e.id)||key>today)return;let group=byDay.get(key);if(!group){group=new Set();byDay.set(key,group);}group.add(e.id);};
 for(const e of [...study,...valid])if(e.at<=now.getTime())add(e,rewardDay(new Date(e.at),zone));for(const e of activity)if(e.legacyDay||e.at<=now.getTime())add(e,e.legacyDay??rewardDay(new Date(e.at),zone));
 const days=Array.from({length:28},(_,i)=>{const day=shiftDay(today,-27+i);return {day,count:byDay.get(day)?.size??0}});
 const week=new Set(days.slice(-7).flatMap(d=>[...(byDay.get(d.day)??[])])).size;
 const bonus=new Set(valid.filter(a=>a.correct).map(a=>a.id+':'+a.mode+':'+rewardDay(new Date(a.at),zone))).size*5;
 const completed=lessons.filter(l=>l.complete).length;
 const xp=legacyXP+bonus;
 return {lessons,completed,xp,level:1+Math.floor(xp/100),days,week,today:days[27].count,accuracy:accuracy(valid),modes:modes.map(mode=>({mode,total:valid.filter(a=>a.mode===mode).length,score:accuracy(valid.filter(a=>a.mode===mode))})),recommendations:lessons.filter(l=>!l.complete).sort((a,b)=>(a.score??101)-(b.score??101)||b.covered-a.covered).slice(0,5),achievements:[{id:'first',earned:studied.size>0},{id:'lesson',earned:completed>0},{id:'ten',earned:completed>=10},{id:'practice',earned:valid.length>=50},{id:'accuracy',earned:valid.length>=20&&valid.filter(a=>a.correct).length*5>=valid.length*4},{id:'xp',earned:xp>=500},{id:'week',earned:days.slice(-7).every(d=>d.count>0)}]};
}
