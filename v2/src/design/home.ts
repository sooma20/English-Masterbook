import {units} from '../curriculum/catalog.ts';
import {studyEntry,resumeIndex} from '../curriculum/examples.ts';
const lessons=units.flatMap(u=>u.lessons.map((l,i)=>({unit:u,lesson:l,number:i+1})));
const vocabulary=Array.from(new Set(lessons.flatMap(x=>x.lesson.entryIds))).filter(id=>{const e=studyEntry(id);return e&&e.wordType!=='Sentence'&&e.examples.length>0;}).sort((a,b)=>a-b);
export function validLastLesson(value:unknown):value is string{return typeof value==='string'&&lessons.some(x=>x.lesson.id===value);}
export function resumeLesson(value:unknown,positions:Record<string,number>){const selected=lessons.find(x=>x.lesson.id===value);if(!selected)return undefined;return {...selected,position:resumeIndex(selected.lesson.entryIds,positions[selected.lesson.id])};}
export function dailyWord(date=new Date()){const day=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);if(!Number.isFinite(day)||!vocabulary.length)return undefined;return studyEntry(vocabulary[((day%vocabulary.length)+vocabulary.length)%vocabulary.length]);}
