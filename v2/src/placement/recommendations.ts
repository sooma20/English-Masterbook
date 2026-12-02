import {units,levels,type CEFR} from '../curriculum/catalog.ts';
import {grammarTopics} from '../grammar/content.ts';
import {conversations} from '../conversations/content.ts';
import {skills,type Skill} from './content.ts';
import {placementResult,type Session} from './engine.ts';
export type CompletedContent={lessons:readonly string[];grammar:readonly string[];conversations:readonly string[];reading:readonly string[]};
export type Recommendation={skill:Skill;level:CEFR;tab:'lesson'|'grammar'|'conversations'|'reading';scope:string;id:string;ar:string;en:string;review?:boolean};
const empty:CompletedContent={lessons:[],grammar:[],conversations:[],reading:[]};
export function recommendations(session:Session,completed:CompletedContent=empty):Recommendation[]{
 const result=placementResult(session);if(!result.level)return [];
 const rows=result.rows.slice().sort((a,b)=>a.level===null?1:b.level===null?-1:levels.indexOf(a.level)-levels.indexOf(b.level)||(a.accuracy??0)-(b.accuracy??0)||skills.indexOf(a.skill)-skills.indexOf(b.skill));
 return rows.flatMap<Recommendation>(row=>{
  const wanted=row.level??result.level!;
  const distance=(l:CEFR)=>Math.abs(levels.indexOf(l)-levels.indexOf(wanted));
  const choose=<T extends {id:string;level:CEFR}>(items:T[],done:readonly string[],preferred:(x:T)=>number=()=>0)=>items.slice().sort((a,b)=>Number(done.includes(a.id))-Number(done.includes(b.id))||distance(a.level)-distance(b.level)||preferred(b)-preferred(a))[0];
  if(row.skill==='grammar'){const x=choose(grammarTopics,completed.grammar);return x?[{skill:row.skill,level:x.level,tab:'grammar',scope:'',id:x.id,ar:x.ar,en:x.en,review:completed.grammar.includes(x.id)}]:[];}
  if(row.skill==='listening'||row.skill==='communication'||row.skill==='reading'){const read=row.skill==='reading',done=read?completed.reading:completed.conversations,x=choose(conversations,done,t=>Number(t.category===(row.skill==='communication'?'work':'daily')));return x?[{skill:row.skill,level:x.level,tab:read?'reading':'conversations',scope:'',id:x.id,ar:x.ar,en:x.en,review:done.includes(x.id)}]:[];}
  const x=choose(units.flatMap(u=>u.lessons.map(l=>({id:l.id,level:u.level,category:u.category,ar:u.ar,en:u.en}))),completed.lessons,t=>Number(t.category==='السفر والحياة'));
  return x?[{skill:row.skill,level:x.level,tab:'lesson',scope:x.category,id:x.id,ar:x.ar,en:x.en,review:completed.lessons.includes(x.id)}]:[];
 });
}
