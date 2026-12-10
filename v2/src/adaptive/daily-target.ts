import {units,levels,type CEFR} from '../curriculum/catalog.ts';
import {modes,type Attempt,type Mode} from '../exercises/engine.ts';
import type {Skill} from '../placement/content.ts';
const locations=new Map(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds.map(id=>[id,{lesson:l.id,level:u.level}] as const))));
const day=86400000;
const skillFor=(m:Mode):Skill=>m==='listening'||m==='dictation'?'listening':m==='choice'||m==='translation'?'vocabulary':m==='situation'?'communication':'grammar';
type Group={id:number;mode:Mode;lesson:string;level:CEFR;wrong:number;latestAt:number;latestCorrect:boolean;correctToday:boolean};
// A recommendation is based on repeated observed mistakes, not estimated mastery.
export function dailyPracticeTarget(attempts:readonly Attempt[],now:number,from:number,weak:Skill|null,level:CEFR){
 if(weak==='reading')return null;
 const groups=new Map<string,Group>();
 for(const a of attempts){
  const loc=locations.get(a.id);
  if(!loc||!modes.includes(a.mode)||!Number.isFinite(a.at)||a.at<0||a.at<now-7*day||a.at>now||(weak&&skillFor(a.mode)!==weak))continue;
  const key=a.id+':'+a.mode,g=groups.get(key)??{id:a.id,mode:a.mode,...loc,wrong:0,latestAt:-1,latestCorrect:false,correctToday:false};
  if(!a.correct)g.wrong++;if(a.correct&&a.at>=from)g.correctToday=true;
  if(a.at>=g.latestAt){g.latestAt=a.at;g.latestCorrect=a.correct;}groups.set(key,g);
 }
 const distance=(l:CEFR)=>Math.abs(levels.indexOf(l)-levels.indexOf(level));
 const target=[...groups.values()].filter(g=>g.wrong>=2&&!g.latestCorrect&&!g.correctToday).sort((a,b)=>distance(a.level)-distance(b.level)||b.wrong-a.wrong||b.latestAt-a.latestAt||a.id-b.id||a.mode.localeCompare(b.mode))[0];
 return target?{id:target.id,mode:target.mode,lesson:target.lesson}:null;
}
