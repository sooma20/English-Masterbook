import {modes,type Attempt,type Mode} from '../exercises/engine.ts';
import {units} from '../curriculum/catalog.ts';
const day=86400000;
export const evidenceDays=30,evidenceMinimum=3;
const location=new Map(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds.map(id=>[id,{scope:u.category,lesson:l.id}] as const))));
export type ModeEvidence={mode:Mode;attempts:number;correct:number;accuracy:number|null;latestAt:number|null;latestCorrect:boolean|null;state:'untested'|'limited'|'observed'};
export function indexWordAttempts(attempts:readonly Attempt[],now:number):Map<number,Attempt[]>{
 const result=new Map<number,Attempt[]>();
 for(const a of attempts){if(!location.has(a.id)||!modes.includes(a.mode)||!Number.isFinite(a.at)||a.at<0||a.at<now-evidenceDays*day||a.at>now)continue;const row=result.get(a.id);if(row)row.push(a);else result.set(a.id,[a]);}
 return result;
}
// Only indexed attempts for this entry. A contextual exercise is an observation
// about the mode, not proof of independent production or long-term retention.
export function wordEvidence(id:number,attempts:readonly Attempt[]){
 const rows:ModeEvidence[]=modes.map(mode=>{
  const values=attempts.filter(a=>a.id===id&&a.mode===mode);let latest:Attempt|undefined;
  for(const a of values)if(!latest||a.at>=latest.at)latest=a;
  const correct=values.filter(a=>a.correct).length,n=values.length;
  return {mode,attempts:n,correct,accuracy:n>=evidenceMinimum?Math.round(100*correct/n):null,latestAt:latest?.at??null,latestCorrect:latest?.correct??null,state:n===0?'untested':n<evidenceMinimum?'limited':'observed'};
 });
 const weak=rows.filter(r=>r.attempts>r.correct).sort((a,b)=>Number(b.latestCorrect===false)-Number(a.latestCorrect===false)||(a.correct/a.attempts)-(b.correct/b.attempts)||(b.attempts-b.correct)-(a.attempts-a.correct)||(b.latestAt??0)-(a.latestAt??0))[0];
 const loc=location.get(id);
 return {rows,recommendation:weak&&loc?{mode:weak.mode,...loc}:null};
}
