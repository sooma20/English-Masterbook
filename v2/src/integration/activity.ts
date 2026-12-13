import {rewardDay} from '../calendar.ts';
import {grammarById} from '../grammar/content.ts';
import {conversationById} from '../conversations/content.ts';
import {grammarStats} from '../grammar/progress.ts';
import {conversationStats} from '../conversations/progress.ts';
import {dailyProgress,type Evidence,type LearningPlanState} from '../learning-plan/engine.ts';
import {quizScore,type AssistantState} from '../assistant/engine.ts';
import {lessonStats} from '../curriculum/progress.ts';
import {streak,type LegacyEvent} from '../review.ts';
import {units} from '../curriculum/catalog.ts';
import {validReading,readingCorrect,type ReadingAttempt} from './evidence.ts';
export const activityKey='em-learning-activity-v1';
export const activityKinds=['grammar','conversation','placement','assistant','plan','reading'] as const;
export type ActivityKind=typeof activityKinds[number];
export type Activity={kind:ActivityKind;id:string;day:string;done:boolean};
export type ActivityState={events:Activity[];reading:ReadingAttempt[];completedLessons?:string[]};
export const emptyActivity=():ActivityState=>({events:[],reading:[]});
const lessons=units.flatMap(u=>u.lessons),lessonIds=new Set(lessons.map(l=>l.id));
const active=new Set(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds)));
const key=(e:Activity)=>[e.kind,e.id,e.day].join(':');
function validDay(x:unknown,live=false):x is string{if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x))return false;const d=new Date(x+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===x&&d.getUTCFullYear()<=2100&&(!live||d.getTime()<=Date.now()+172800000);}
function validEvent(x:unknown):x is Activity{if(!x||typeof x!=='object')return false;const e=x as Activity;return activityKinds.includes(e.kind)&&validDay(e.day)&&typeof e.done==='boolean'&&(e.kind==='grammar'?grammarById.has(e.id):e.kind==='conversation'||e.kind==='reading'?conversationById.has(e.id):e.id===e.kind);}
export function validActivity(x:unknown):x is ActivityState{if(!x||typeof x!=='object')return false;const s=x as ActivityState;return Array.isArray(s.events)&&s.events.every(validEvent)&&new Set(s.events.map(key)).size===s.events.length&&Array.isArray(s.reading)&&s.reading.every(validReading)&&(s.completedLessons===undefined||(Array.isArray(s.completedLessons)&&new Set(s.completedLessons).size===s.completedLessons.length&&s.completedLessons.every(id=>lessonIds.has(id))));}
export function mergeActivity(s:ActivityState,events:readonly Activity[]):ActivityState{
 if(!events.length)return s;const map=new Map(s.events.map(e=>[key(e),e]));let changed=false;
 for(const e of events){if(!validEvent(e)||!validDay(e.day,true))continue;const prev=map.get(key(e));if(!prev||e.done&&!prev.done){map.set(key(e),e);changed=true;}}
 return changed?{...s,events:[...map.values()]}:s;
}
export function recordDay(s:ActivityState,kind:ActivityKind,id:string,at:number,done=false,zone?:string){return Number.isFinite(at)&&at>=0?mergeActivity(s,[{kind,id,day:rewardDay(new Date(at),zone),done}]):s;}
export function addReading(s:ActivityState,a:ReadingAttempt,zone?:string){if(!validReading(a)||s.reading.some(x=>x.id===a.id&&x.choice===a.choice&&x.at===a.at))return s;return recordDay({...s,reading:[...s.reading,a]},'reading',a.id,a.at,readingCorrect(a),zone);}
export function rememberLessons(s:ActivityState,e:Evidence,now:number){
 // No new lesson can be completed without exercise evidence.
 if(!e.attempts.length)return s;
 const earned=new Set(s.completedLessons??[]),before=earned.size;
 if(before===lessons.length)return s;
 const studied=new Set([...e.study,...e.reviews].filter(x=>x.at<=now).map(x=>x.id)),byId=new Map<number,typeof e.attempts>();for(const a of e.attempts){if(a.at>now)continue;const list=byId.get(a.id);if(list)list.push(a);else byId.set(a.id,[a]);}for(const l of lessons)if(!earned.has(l.id)&&l.entryIds.every(id=>studied.has(id)&&byId.has(id))&&lessonStats(l.entryIds,studied,new Set(),l.entryIds.flatMap(id=>byId.get(id)??[])).complete)earned.add(l.id);return earned.size===before?s:{...s,completedLessons:[...earned]};}
function range<T extends {at:number}>(items:T[],from:number,until:number){const lower=(x:number)=>{let lo=0,hi=items.length;while(lo<hi){const m=(lo+hi)>>>1;if(items[m].at<x)lo=m+1;else hi=m;}return lo;};return items.slice(lower(from),lower(until));}
export function projectActivity(s:ActivityState,e:Evidence,assistant:AssistantState,plan:LearningPlanState,now:number,zone?:string){
 const rows:Activity[]=[];const existing=new Map(s.events.map(e=>[key(e),e]));const add=(kind:ActivityKind,id:string,at:number|undefined,done=false)=>{if(at!==undefined&&Number.isFinite(at)&&at>=0&&at<=now){const event={kind,id,day:rewardDay(new Date(at),zone),done},prev=existing.get(key(event));if(!prev||done&&!prev.done)rows.push(event);}};
 for(const [id,g] of Object.entries(e.grammar)){if(g.studied)add('grammar',id,g.studyAt??(g.answeredAt===undefined?g.updatedAt:undefined));for(const at of g.answeredAt??[])if(at!==null)add('grammar',id,at);add('grammar',id,g.completedAt,true);}
 for(const [id,c] of Object.entries(e.conversations)){if(c.studied)add('conversation',id,c.studyAt??((['role0','role1','quiz'] as const).every(m=>c[m].answeredAt===undefined)?c.updatedAt:undefined));for(const m of ['role0','role1','quiz'] as const)for(const at of c[m].answeredAt??[])if(at!==null)add('conversation',id,at);add('conversation',id,c.completedAt,true);}
 for(const q of [...e.placement.history,...(e.placement.session?[e.placement.session]:[])]){if(q.answeredAt){for(const [i,at] of q.answeredAt.entries())if(at!==null&&q.answers[i]?.choice!==null)add('placement','placement',at);}else if(q.answers.some(a=>a.choice!==null))add('placement','placement',q.startedAt);}
 for(const q of e.placement.history)add('placement','placement',q.finishedAt,true);
 for(const q of assistant.results){for(const at of q.answeredAt??[q.at])add('assistant','assistant',at);add('assistant','assistant',q.finishedAt??q.at,quizScore(q)>=4);}
 if(assistant.quiz?.answers.length)for(const at of assistant.quiz.answeredAt??[assistant.quiz.at])add('assistant','assistant',at);
 for(const a of s.reading)add('reading',a.id,a.at,readingCorrect(a));
 const completedPlans=new Set(s.events.filter(x=>x.kind==='plan'&&x.done).map(x=>x.day)),pending=plan.days.filter(d=>!completedPlans.has(d.day)&&d.from<=now);
 if(pending.length){const sort=<T extends {at:number}>(items:T[])=>items.slice().sort((a,b)=>a.at-b.at),study=sort(e.study),reviews=sort(e.reviews),attempts=sort(e.attempts),reading=sort(e.reading??[]),independent=sort(e.independent??[]);for(const d of pending){const sliced={...e,study:range(study,d.from,d.until),reviews:range(reviews,d.from,d.until),attempts:range(attempts,d.from,d.until),reading:range(reading,d.from,d.until),independent:range(independent,d.from,d.until)};const p=dailyProgress(d,sliced,now);if(p.total>0&&p.completed===p.total)rows.push({kind:'plan',id:'plan',day:d.day,done:true});}}
 return rememberLessons(mergeActivity(s,rows),e,now);
}
export type TimelineKind=ActivityKind|'study'|'review'|'exercise'|'quiz';
export function activityTimeline(s:ActivityState,e:Evidence,legacy:LegacyEvent[],now:number,zone?:string){
 const today=rewardDay(new Date(now),zone),groups=new Map<string,{day:string;kind:TimelineKind;count:number;completed:number}>();
 const add=(day:string,kind:TimelineKind,completed=false)=>{if(day>today)return;const k=day+':'+kind,g=groups.get(k)??{day,kind,count:0,completed:0};g.count++;g.completed+=Number(completed);groups.set(k,g);};
 for(const a of e.study)if(a.at<=now)add(rewardDay(new Date(a.at),zone),'study');
 for(const a of e.reviews)if(a.at<=now)add(rewardDay(new Date(a.at),zone),'review');
 for(const a of e.attempts)if(a.at<=now)add(rewardDay(new Date(a.at),zone),'exercise',a.correct);
 for(const a of legacy)add(a.day,a.kind==='card'?'review':'quiz',a.correct);
 for(const a of s.events)add(a.day,a.kind,a.done);
 return [...groups.values()].sort((a,b)=>b.day.localeCompare(a.day)||a.kind.localeCompare(b.kind));
}
export function integratedStats(s:ActivityState,e:Evidence,legacy:LegacyEvent[],oldXP:number,now:number,zone?:string){
 const date=new Date(now),today=rewardDay(date,zone),events=s.events.filter(x=>x.day<=today);
 const days=new Set([...legacy.filter(x=>x.day<=today).map(x=>x.day),...[...e.study,...e.reviews,...e.attempts].filter(x=>x.at<=now).map(x=>rewardDay(new Date(x.at),zone)),...events.map(x=>x.day)]);
 const done=(k:ActivityKind)=>events.filter(x=>x.kind===k&&x.done);
 const grammar=new Set([...done('grammar').map(x=>x.id),...grammarStats(e.grammar).rows.filter(x=>x.complete&&e.grammar[x.id].updatedAt<=now).map(x=>x.id)]);
 const conversation=new Set([...done('conversation').map(x=>x.id),...conversationStats(e.conversations).rows.filter(x=>x.complete&&e.conversations[x.id].updatedAt<=now).map(x=>x.id)]);
 const readings=new Set(done('reading').map(x=>x.id));
 const studied=new Set(e.study.filter(x=>x.at<=now&&active.has(x.id)).map(x=>x.id));
 const breakdown={legacy:oldXP,study:studied.size*2,grammar:grammar.size*25,conversation:conversation.size*30,placement:done('placement').length?15:0,assistant:new Set(done('assistant').map(x=>x.day)).size*20,plan:new Set(done('plan').map(x=>x.day)).size*30,reading:readings.size*10};
 const xp=Object.values(breakdown).reduce((a,b)=>a+b,0);
 return {xp,level:1+Math.floor(xp/100),streak:streak([...days],date,zone),days,breakdown,grammar:grammar.size,conversation:conversation.size,reading:readings.size,assistantDays:new Set(done('assistant').map(x=>x.day)).size,planDays:new Set(done('plan').map(x=>x.day)).size,placement:done('placement').length>0,events:events.slice().sort((a,b)=>b.day.localeCompare(a.day)),timeline:activityTimeline(s,e,legacy,now,zone)};
}
