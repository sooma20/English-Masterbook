import {units} from '../curriculum/catalog.ts';
import type {Mode,MistakeDetail} from '../exercises/engine.ts';
import type {Evidence} from '../learning-plan/engine.ts';
import {moduleSkillEvidence} from '../integration/evidence.ts';
import {skills,type Skill} from '../placement/content.ts';

const locationById=new Map(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds.map(id=>[id,{scope:u.category,lesson:l.id}] as const))));
export type MistakeGroup={id:number;mode:Mode;scope:string;lesson:string;attempts:number;wrong:number;latestAt:number;latestCorrect:boolean;lastDetail?:MistakeDetail;detailAt?:number};
export type Period=7|30;
// Read-only view: actual recorded outcomes, not reconstructed answers or mastery.
export function mistakeSummary(e:Evidence,now:number,days:Period){
 const start=now-days*86400000;
 const inside=(at:number)=>Number.isFinite(at)&&at>=0&&at>=start&&at<=now;
 const groups=new Map<string,MistakeGroup>();
 for(const a of e.attempts){
  const loc=locationById.get(a.id);if(!loc||!inside(a.at))continue;
  const key=a.id+':'+a.mode,old=groups.get(key);
  const g:MistakeGroup=old??{id:a.id,mode:a.mode,...loc,attempts:0,wrong:0,latestAt:-1,latestCorrect:false};
  g.attempts++;g.wrong+=Number(!a.correct);
  if(!a.correct&&a.detail&&a.at>=(g.detailAt??-1)){g.lastDetail=a.detail;g.detailAt=a.at;}
  // Equal timestamps follow stored append order.
  if(a.at>=g.latestAt){g.latestAt=a.at;g.latestCorrect=a.correct;}
  groups.set(key,g);
 }
 const rows=[...groups.values()].filter(g=>g.wrong>0).sort((a,b)=>Number(a.latestCorrect)-Number(b.latestCorrect)||b.wrong-a.wrong||b.latestAt-a.latestAt||a.id-b.id||a.mode.localeCompare(b.mode));
 const evidence=[...moduleSkillEvidence(e.grammar,e.conversations,now),...(e.skillPractice??[])].filter(a=>inside(a.at));
 const skillRows=skills.map(skill=>{const r=evidence.filter(a=>a.skill===skill);return {skill,attempts:r.length,wrong:r.filter(a=>!a.correct).length};}).filter(r=>r.wrong>0);
 return {rows,skillRows,wrong:rows.reduce((n,g)=>n+g.wrong,0),latestWrong:rows.filter(g=>!g.latestCorrect).length};
}
