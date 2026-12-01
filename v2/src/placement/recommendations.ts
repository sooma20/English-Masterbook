import {units,levels,type CEFR} from '../curriculum/catalog.ts';
import {grammarTopics} from '../grammar/content.ts';
import {conversations} from '../conversations/content.ts';
import {skills,type Skill} from './content.ts';
import {placementResult,type Session} from './engine.ts';
export type Recommendation={skill:Skill;level:CEFR;tab:'lesson'|'grammar'|'conversations';scope:string;id:string;ar:string;en:string};
export function recommendations(session:Session):Recommendation[]{
 const result=placementResult(session);if(!result.level)return [];
 const rows=result.rows.slice().sort((a,b)=>a.level===null?1:b.level===null?-1:levels.indexOf(a.level)-levels.indexOf(b.level)||(a.accuracy??0)-(b.accuracy??0)||skills.indexOf(a.skill)-skills.indexOf(b.skill));
 return rows.flatMap<Recommendation>(row=>{
  const level=row.level??result.level!;
  if(row.skill==='grammar'){const x=grammarTopics.find(t=>t.level===level);return x?[{skill:row.skill,level,tab:'grammar' as const,scope:'',id:x.id,ar:x.ar,en:x.en}]:[];}
  if(row.skill==='listening'||row.skill==='communication'){const x=conversations.find(t=>t.level===level&&t.category===(row.skill==='listening'?'daily':'work'));return x?[{skill:row.skill,level,tab:'conversations' as const,scope:'',id:x.id,ar:x.ar,en:x.en}]:[];}
  const preferred=row.skill==='reading'?'الجمل العملية':'السفر والحياة';
  const x=units.find(u=>u.level===level&&u.category===preferred)??units.find(u=>u.level===level);
  return x?[{skill:row.skill,level,tab:'lesson' as const,scope:x.category,id:x.lessons[0].id,ar:x.ar,en:x.en}]:[];
 });
}
