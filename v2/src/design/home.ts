import {units,levels} from '../curriculum/catalog.ts';
import {studyEntry,resumeIndex,hasExamples} from '../curriculum/examples.ts';
const lessons=units.flatMap(u=>u.lessons.map((l,i)=>({unit:u,lesson:l,number:i+1})));
const vocabulary=Array.from(new Set(lessons.flatMap(x=>x.lesson.entryIds))).filter(id=>{const e=studyEntry(id);return e&&e.wordType!=='Sentence'&&hasExamples(id);}).sort((a,b)=>a-b);
export function validLastLesson(value:unknown):value is string{return typeof value==='string'&&lessons.some(x=>x.lesson.id===value);}
export function resumeLesson(value:unknown,positions:Record<string,number>){const selected=lessons.find(x=>x.lesson.id===value);if(!selected)return undefined;return {...selected,position:resumeIndex(selected.lesson.entryIds,positions[selected.lesson.id])};}
// Resume unfinished saved lessons first. Otherwise continue forward in the
// curriculum, wrapping to earlier unfinished lessons before suggesting review.
export function nextLesson(value:unknown,positions:Record<string,number>,progress:readonly {id:string;complete:boolean}[],scope?:string){
 const completed=new Set(progress.filter(p=>p.complete).map(p=>p.id));
 const ordered=lessons.filter(x=>!scope||x.unit.category===scope).sort((a,b)=>levels.indexOf(a.unit.level)-levels.indexOf(b.unit.level));
 const index=ordered.findIndex(x=>x.lesson.id===value);
 const candidates=index<0?ordered:[...ordered.slice(index),...ordered.slice(0,index)];
 const next=candidates.find(x=>!completed.has(x.lesson.id));
 return next?resumeLesson(next.lesson.id,positions):undefined;
}
export function dailyWord(date=new Date()){const day=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);if(!Number.isFinite(day)||!vocabulary.length)return undefined;return studyEntry(vocabulary[((day%vocabulary.length)+vocabulary.length)%vocabulary.length]);}
