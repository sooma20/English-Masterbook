import {independentCatalog,independentById,independentRouteId} from '../skills/catalog.ts';
import {independentCorrect,type IndependentAttempt} from '../skills/progress.ts';
import {MAX_STORED_TIME} from '../calendar.ts';
import {units,levels,type CEFR} from '../curriculum/catalog.ts';
import {dayKey,lessonStats,type StudyEvent} from '../curriculum/progress.ts';
import {modes,type Attempt,type Mode} from '../exercises/engine.ts';
import {dailyPracticeTarget} from '../adaptive/daily-target.ts';
import type {ReviewEvent} from '../review.ts';
import {grammarTopics,grammarById} from '../grammar/content.ts';
import {grammarStats,type GrammarProgress} from '../grammar/progress.ts';
import {conversations,conversationById} from '../conversations/content.ts';
import {conversationStats,questionsFor,type ConversationProgress} from '../conversations/progress.ts';
import {placementResult,type PlacementState} from '../placement/engine.ts';
import {readingCorrect,moduleSkillEvidence,type ReadingAttempt,type SkillEvidence} from '../integration/evidence.ts';
import {skills,type Skill} from '../placement/content.ts';
export const learningPlanKey='em-learning-plan-v1';
export const durations=[10,15,20,25,30,45] as const;
export const frequencies=[3,5,7] as const;
export const focuses=['balanced','daily','work'] as const;
export type Preferences={minutes:number;days:number;focus:typeof focuses[number];level:CEFR|'auto'};
export type Kind='review'|'vocabulary'|'grammar'|'conversation'|'practice'|'reading'|'independent';
export type Task={kind:Kind;id:string;target:number;minutes:number;ids:number[];mode?:Mode};
export type DailyPlan={day:string;from:number;until:number;preferences:Preferences;level:CEFR;weak:Skill|null;tasks:Task[]};
export type LearningPlanState={preferences:Preferences;enabled:boolean;days:DailyPlan[]};
export type Evidence={study:StudyEvent[];reviews:ReviewEvent[];attempts:Attempt[];grammar:GrammarProgress;conversations:ConversationProgress;placement:PlacementState;due:number[];skillPractice?:SkillEvidence[];reading?:ReadingAttempt[];independent?:IndependentAttempt[]};
export const emptyLearningPlan=():LearningPlanState=>({preferences:{minutes:25,days:5,focus:'balanced',level:'auto'},enabled:false,days:[]});
const lessons=units.flatMap(u=>u.lessons.map(l=>({unit:u,lesson:l})));
const lessonById=new Map(lessons.map(x=>[x.lesson.id,x]));
const active=new Set(lessons.flatMap(x=>x.lesson.entryIds));
const object=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x);
const int=(x:unknown,min:number,max:number)=>typeof x==='number'&&Number.isInteger(x)&&x>=min&&x<=max;
const timestamp=(x:unknown):x is number=>typeof x==='number'&&Number.isFinite(x)&&x>=0&&x<=MAX_STORED_TIME;
export function validPreferences(x:unknown):x is Preferences{
 return object(x)&&durations.some(n=>n===x.minutes)&&frequencies.some(n=>n===x.days)&&focuses.some(f=>f===x.focus)&&(x.level==='auto'||levels.some(l=>l===x.level));
}
function validDay(x:unknown):x is string{if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x))return false;const d=new Date(x+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===x;}
function validTask(x:unknown):x is Task{
 if(!object(x)||typeof x.id!=='string'||!int(x.minutes,5,45)||!int(x.target,1,20)||!Array.isArray(x.ids)||!x.ids.every(id=>active.has(id))||new Set(x.ids).size!==x.ids.length)return false;
 if(x.mode!==undefined&&(x.kind!=='practice'||!modes.some(m=>m===x.mode)))return false;
 if(x.kind==='review')return x.id==='review'&&x.ids.length===x.target;
 if(x.kind==='independent'){const q=independentById.get(x.id);return !!q&&q.skill!=='writing'&&x.target===1&&!x.ids.length;}
 if(x.kind==='reading')return conversationById.has(x.id)&&x.target===1&&!x.ids.length;
 if(x.kind==='grammar')return grammarById.has(x.id)&&x.target===1&&!x.ids.length;
 if(x.kind==='conversation')return conversationById.has(x.id)&&x.target===1&&!x.ids.length;
 if(x.kind==='vocabulary'||x.kind==='practice'){const l=lessonById.get(x.id);return !!l&&x.ids.length>0&&x.ids.every(id=>l.lesson.entryIds.includes(id))&&(x.kind==='vocabulary'?x.target===x.ids.length:x.target===1);}
 return false;
}
export function validLearningPlan(raw:unknown):raw is LearningPlanState{
 if(!object(raw)||!validPreferences(raw.preferences)||typeof raw.enabled!=='boolean'||!Array.isArray(raw.days)||raw.days.length>366)return false;
 let last='';
 for(const d of raw.days){if(!object(d)||!validDay(d.day)||d.day<=last||!timestamp(d.from)||!timestamp(d.until)||Math.abs(Date.parse(d.day+'T00:00:00Z')-d.from)>14*3600000||d.until-d.from<20*3600000||d.until-d.from>28*3600000||!validPreferences(d.preferences)||!levels.some(l=>l===d.level)||(d.weak!==null&&!skills.some(s=>s===d.weak))||!Array.isArray(d.tasks)||!d.tasks.length||d.tasks.length>5||!d.tasks.every(validTask))return false;
 const tasks=d.tasks as Task[];if(new Set(tasks.map(t=>t.kind)).size!==tasks.length||tasks.reduce((n,t)=>n+t.minutes,0)!==d.preferences.minutes)return false;last=d.day;}
 return true;
}
export function scheduled(day:Date,p:Preferences){return p.days===7|| (p.days===5?[0,1,2,3,4]:[0,2,4]).includes(day.getDay());}
function windowFor(now:number){const d=new Date(now);d.setHours(0,0,0,0);const from=d.getTime();d.setDate(d.getDate()+1);return {day:dayKey(new Date(now)),from,until:d.getTime()};}
export function profile(p:Preferences,e:Evidence,now:number):{level:CEFR;weak:Skill|null;skillLevel:(skill:Skill)=>CEFR;source:'manual'|'placement'|'starter'}{
 const latest=e.placement.history.filter(r=>r.finishedAt<=now).at(-1),result=latest?placementResult(latest):null;
 const base=p.level==='auto'?(result?.level??'A1'):p.level;
 const estimates=result?.rows.filter(r=>r.level!==null).slice().sort((a,b)=>levels.indexOf(a.level!)-levels.indexOf(b.level!)||(a.accuracy??0)-(b.accuracy??0))??[];
 const recent=e.attempts.filter(a=>a.at<=now&&a.at>=now-7*86400000);
 const currentModuleEvidence=moduleSkillEvidence(e.grammar,e.conversations,now);
 const practice=[...(e.skillPractice??[]),...currentModuleEvidence].filter(a=>a.at<=now&&a.at>=now-7*86400000);
 const modeSkill=(m:Attempt['mode']):Skill=>m==='listening'||m==='dictation'?'listening':m==='choice'||m==='translation'?'vocabulary':m==='situation'?'communication':'grammar';
 const buckets=skills.map(skill=>({skill,rows:[...recent.filter(a=>modeSkill(a.mode)===skill),...practice.filter(a=>a.skill===skill)]}));
 const weakness:Skill|undefined=buckets.filter(b=>b.rows.length>=4&&b.rows.filter(a=>a.correct).length/b.rows.length<.6).sort((a,b)=>a.rows.filter(x=>x.correct).length/a.rows.length-b.rows.filter(x=>x.correct).length/b.rows.length).at(0)?.skill;
 return {level:base,weak:weakness??estimates.find(r=>levels.indexOf(r.level!)<levels.indexOf(base)||(r.accuracy??100)<80)?.skill??null,skillLevel:(skill:Skill):CEFR=>p.level==='auto'?(result?.rows.find(r=>r.skill===skill)?.level??base):base,source:p.level!=='auto'?'manual':result?.level?'placement':'starter'};
}
const task=(kind:Kind,id:string,target:number,ids:number[]=[]):Task=>({kind,id,target,ids,minutes:5});
export function createDailyPlan(p:Preferences,e:Evidence,now:number):DailyPlan{
 const w=windowFor(now),pr=profile(p,e,now),validStudy=e.study.filter(x=>x.at<=now),validReviews=e.reviews.filter(x=>x.at<=now),validAttempts=e.attempts.filter(x=>x.at<=now),studied=new Set([...validStudy,...validReviews].map(x=>x.id)),todayStudy=new Set(validStudy.filter(x=>x.at>=w.from).map(x=>x.id)),todayReview=new Set(validReviews.filter(x=>x.at>=w.from).map(x=>x.id));
 const desired=p.focus==='work'?['الدعم الفني','الشبكات','المشاريع','المراسلات','البرمجة','مقابلات العمل','كتابة البريد المهني']:p.focus==='daily'?['السفر والحياة','الأفعال','الجمل العملية','المحادثة اليومية','إنجليزية السفر']:[];
 const distance=(l:CEFR,wanted:CEFR)=>Math.abs(levels.indexOf(l)-levels.indexOf(wanted));
 const pool=lessons.slice().sort((a,b)=>distance(a.unit.level,pr.skillLevel('vocabulary'))-distance(b.unit.level,pr.skillLevel('vocabulary'))||Number(desired.includes(b.unit.category))-Number(desired.includes(a.unit.category))||a.lesson.entryIds.filter(id=>studied.has(id)).length/a.lesson.entryIds.length-b.lesson.entryIds.filter(id=>studied.has(id)).length/b.lesson.entryIds.length);
 const incomplete=pool.filter(x=>!lessonStats(x.lesson.entryIds,studied,new Set(),validAttempts).complete);
 const v=incomplete.find(x=>x.lesson.entryIds.some(id=>!todayStudy.has(id)))??pool.find(x=>x.lesson.entryIds.some(id=>!todayStudy.has(id)))??pool[0];
 // Keep the selected lesson and time budget; prefer genuinely unseen entries
 // before restudy candidates, without rewriting any previously assigned day.
 const words=v.lesson.entryIds.filter(id=>!todayStudy.has(id));
 const eligible=words.length?words:v.lesson.entryIds;
 const targetWords=[...eligible.filter(id=>!studied.has(id)),...eligible.filter(id=>studied.has(id))].slice(0,p.minutes>=25?6:3);
 const reviewIds=[...new Set(e.due)].filter(id=>active.has(id)&&!todayReview.has(id)).slice(0,Math.min(10,Math.max(2,Math.floor(p.minutes/3))));
 const grammarDone=new Set(grammarStats(e.grammar).rows.filter(r=>r.complete).map(r=>r.id)),convDone=new Set(conversationStats(e.conversations).rows.filter(r=>r.complete).map(r=>r.id));
 const g=grammarTopics.filter(x=>!grammarDone.has(x.id)).sort((a,b)=>distance(a.level,pr.skillLevel('grammar'))-distance(b.level,pr.skillLevel('grammar')))[0];
 const wanted=pr.weak==='listening'?'listening':'communication';
 const c=conversations.filter(x=>!convDone.has(x.id)).sort((a,b)=>distance(a.level,pr.skillLevel(wanted))-distance(b.level,pr.skillLevel(wanted))||Number(b.category===p.focus)-Number(a.category===p.focus))[0];
 const practiceSkill=pr.weak==='listening'?'listening':pr.weak==='communication'?'communication':pr.weak==='grammar'?'grammar':'vocabulary';
 const practicePool=pool.slice().sort((a,b)=>distance(a.unit.level,pr.skillLevel(practiceSkill))-distance(b.unit.level,pr.skillLevel(practiceSkill))||Number(desired.includes(b.unit.category))-Number(desired.includes(a.unit.category)));
 const practice=practicePool.find(x=>x.lesson.entryIds.length>=2)??practicePool[0];
 const reading=conversations.slice().sort((a,b)=>Number((e.reading??[]).some(x=>x.id===a.id&&x.at<=now&&readingCorrect(x)))-Number((e.reading??[]).some(x=>x.id===b.id&&x.at<=now&&readingCorrect(x)))||distance(a.level,pr.skillLevel('reading'))-distance(b.level,pr.skillLevel('reading')))[0];
 const candidates:Task[]=[task('vocabulary',v.lesson.id,targetWords.length,targetWords)];
 if(reviewIds.length)candidates.unshift(task('review','review',reviewIds.length,reviewIds));
 if(g)candidates.push(task('grammar',g.id,1));
 if(c)candidates.push(task('conversation',c.id,1));
 const target=pr.weak==='reading'?null:dailyPracticeTarget(e.attempts,now,w.from,pr.weak,pr.skillLevel(practiceSkill));
 const exercise=task('practice',target?.lesson??practice.lesson.id,1,target?[target.id]:practice.lesson.entryIds);
 exercise.mode=target?.mode??(pr.weak==='listening'?'listening':pr.weak==='communication'?'situation':pr.weak==='grammar'?'blank':'choice');
 const independentSkill=pr.weak==='reading'||pr.weak==='listening'?pr.weak:null;
 const direct=independentSkill&&(e.independent??[]).some(a=>a.at<=now&&independentById.get(a.id)?.skill===independentSkill)?independentCatalog.filter(q=>q.skill===independentSkill).slice().sort((a,b)=>Number((e.independent??[]).some(x=>x.id===a.id&&x.at<=now&&independentCorrect(x)))-Number((e.independent??[]).some(x=>x.id===b.id&&x.at<=now&&independentCorrect(x)))||distance(a.level,pr.skillLevel(independentSkill))-distance(b.level,pr.skillLevel(independentSkill)))[0]:undefined;
 candidates.push(direct?task('independent',direct.id,1):pr.weak==='reading'?task('reading',reading.id,1):exercise);
 const priorities:Record<Kind,number>={review:0,vocabulary:3,grammar:4,conversation:5,practice:6,reading:6,independent:1};
 // Rotate secondary activities when the time budget cannot fit all of them.
 const rotation=Math.floor(Date.parse(w.day+'T00:00:00Z')/86400000)%4;
 const secondary:Kind[]=['vocabulary','grammar','conversation','practice'];
 secondary.forEach((k,i)=>{priorities[k]=3+(i-rotation+4)%4;});
 if(pr.weak==='grammar')priorities.grammar=1;
 if(pr.weak==='listening'){priorities.practice=1;priorities.conversation=2;}
 if(pr.weak==='communication')priorities.conversation=1;
 if(pr.weak==='vocabulary')priorities.vocabulary=1;
 if(pr.weak==='reading')priorities.reading=1;
 if(target)priorities.practice=Math.min(priorities.practice,2);
 const tasks=candidates.sort((a,b)=>priorities[a.kind]-priorities[b.kind]).slice(0,Math.min(5,Math.floor(p.minutes/5)));
 const base=Math.floor(p.minutes/tasks.length/5)*5;tasks.forEach(t=>t.minutes=base);tasks[0].minutes+=p.minutes-base*tasks.length;
 return {...w,preferences:{...p},level:pr.level,weak:pr.weak,tasks};
}
export function ensureDay(s:LearningPlanState,e:Evidence,now:number,force=false):LearningPlanState{
 const day=dayKey(new Date(now));
 if(!s.enabled||s.days.some(d=>d.day===day)||(!force&&!scheduled(new Date(now),s.preferences)))return s;
 // Retain fixed daily plans; protect against backwards device clock.
 if(s.days.length&&s.days[s.days.length-1].day>day)return s;
 return {...s,days:[...s.days,createDailyPlan(s.preferences,e,now)].slice(-366)};
}
export function taskProgress(t:Task,d:DailyPlan,e:Evidence,now:number){
 const inside=(at:number)=>at>=d.from&&at<d.until&&at<=now;
 let count=0;
 if(t.kind==='review')count=new Set(e.reviews.filter(x=>inside(x.at)&&t.ids.includes(x.id)).map(x=>x.id)).size;
 if(t.kind==='vocabulary')count=new Set(e.study.filter(x=>inside(x.at)&&t.ids.includes(x.id)).map(x=>x.id)).size;
 if(t.kind==='practice')count=Number(e.attempts.some(x=>inside(x.at)&&x.correct&&x.lessonId===t.id&&t.ids.includes(x.id)&&(!t.mode||x.mode===t.mode)));
 if(t.kind==='independent')count=Number((e.independent??[]).some(a=>a.id===t.id&&inside(a.at)&&independentCorrect(a)));
 if(t.kind==='reading')count=Number((e.reading??[]).some(a=>a.id===t.id&&inside(a.at)&&readingCorrect(a)));
 if(t.kind==='grammar'){const at=e.grammar[t.id]?.completedAt;count=Number(at!==undefined&&inside(at));}
 if(t.kind==='conversation'){const at=e.conversations[t.id]?.completedAt;count=Number(at!==undefined&&inside(at));}
 return {count:Math.min(t.target,count),complete:count>=t.target};
}
export function dailyProgress(d:DailyPlan,e:Evidence,now:number){const tasks=d.tasks.map(t=>({...t,...taskProgress(t,d,e,now)})),completed=tasks.filter(t=>t.complete).length;return {tasks,completed,total:tasks.length,minutes:tasks.filter(t=>t.complete).reduce((n,t)=>n+t.minutes,0)};}
export function weeklyReport(s:LearningPlanState,e:Evidence,now:number){
 const days=Array.from({length:7},(_,i)=>{const d=new Date(now);d.setDate(d.getDate()-6+i);const day=dayKey(d),plan=s.days.find(p=>p.day===day);return {day,plan,progress:plan?dailyProgress(plan,e,now):null};});
 const totals=days.reduce((a,d)=>({planned:a.planned+(d.progress?.total??0),done:a.done+(d.progress?.completed??0),minutes:a.minutes+(d.progress?.minutes??0),plannedDays:a.plannedDays+Number(!!d.plan),completedDays:a.completedDays+Number(!!d.progress&&d.progress.completed===d.progress.total)}),{planned:0,done:0,minutes:0,plannedDays:0,completedDays:0});
 return {days,...totals};
}
export function nextWeek(p:Preferences,now:number){return Array.from({length:7},(_,i)=>{const d=new Date(now);d.setDate(d.getDate()+i);return {day:dayKey(d),scheduled:scheduled(d,p),minutes:scheduled(d,p)?p.minutes:0};});}
export function taskRoute(t:Task,day?:string):{tab:'review'|'lesson'|'exercise'|'grammar'|'conversations'|'reading'|'assistant';scope:string;id:string;ar:string;en:string;mode?:Task['mode'];reviewDay?:string;entryId?:number}{
 if(t.kind==='review')return {tab:'review',scope:'',id:'',ar:'المراجعة الذكية',en:'Smart review',...(day?{reviewDay:day}:{})};
 if(t.kind==='grammar'){const g=grammarById.get(t.id)!;return {tab:'grammar',scope:'',id:t.id,ar:g.ar,en:g.en};}
 if(t.kind==='independent'){const q=independentById.get(t.id)!;return {tab:'assistant',scope:'',id:independentRouteId(q.id),ar:q.ar,en:q.en};}
 if(t.kind==='reading'){const c=conversationById.get(t.id)!;return {tab:'reading',scope:'',id:t.id,ar:c.ar,en:c.en};}
 if(t.kind==='conversation'){const c=conversationById.get(t.id)!;return {tab:'conversations',scope:'',id:t.id,ar:c.ar,en:c.en};}
 const l=lessonById.get(t.id)!;return {tab:t.kind==='practice'?'exercise':'lesson',scope:l.unit.category,id:t.id,ar:l.unit.ar,en:l.unit.en,...(t.kind==='practice'&&t.mode?{mode:t.mode,...(t.ids.length===1?{entryId:t.ids[0]}:{})}:{})};
}
