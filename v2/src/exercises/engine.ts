import {units} from '../curriculum/catalog.ts';
const lessonEntries=new Map(units.flatMap(u=>u.lessons.map(l=>[l.id,new Set(l.entryIds)] as const)));
import {studyEntry} from '../curriculum/examples.ts';
export const modes=['choice','blank','order','translation','listening','dictation','situation'] as const;
export type Mode=typeof modes[number];
export type Exercise={id:number;mode:Mode;prompt:string;answer:string;options:string[];audio?:string;hint?:string};
export type Attempt={id:number;mode:Mode;at:number;correct:boolean;lessonId:string};
export function normalize(s:string){return s.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:،؟]/g,'').trim().replace(/\s+/g,' ');}
export function correct(q:Exercise,input:string){return normalize(q.answer)===normalize(input);}
export function shuffle<T>(a:readonly T[],rng=Math.random){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
export function makeExercise(ids:number[],mode:Mode,rng=Math.random):Exercise|undefined{
 const items=ids.map(studyEntry).filter((e):e is NonNullable<ReturnType<typeof studyEntry>>=>!!e&&e.examples.length>0);
 if(!items.length)return;
 const e=shuffle(items,rng)[0],ex=shuffle(e.examples,rng)[0];
 const options=(answer:string,others:string[])=>shuffle([answer,...shuffle([...new Set(others.filter(v=>normalize(v)!==normalize(answer)))],rng).slice(0,3)],rng);
 const base={id:e.id,mode,options:[] as string[]};
 if(mode==='choice'||mode==='listening'){const opts=options(e.arabic,items.map(i=>i.arabic));if(opts.length<2)return;return {...base,prompt:mode==='choice'?e.english:'',answer:e.arabic,options:opts,audio:mode==='listening'?e.english:undefined};}
 if(mode==='translation')return {...base,prompt:e.arabic,answer:e.english};
 if(mode==='dictation')return {...base,prompt:'',answer:ex.en,audio:ex.en};
 if(mode==='order')return {...base,prompt:ex.ar,answer:ex.en,options:shuffle(ex.en.split(/\s+/),rng)};
 if(mode==='situation'){const opts=options(ex.en,items.filter(i=>i.id!==e.id).map(i=>i.examples[0].en));if(opts.length<2)return;return {...base,prompt:ex.ar,answer:ex.en,options:opts};}
 const words=ex.en.split(/\s+/), candidates=words.map((w,i)=>({w,i})).filter(v=>/[a-z]{3}/i.test(v.w));if(!candidates.length)return;
 const target=candidates[Math.floor(rng()*candidates.length)];return {...base,prompt:words.map((w,i)=>i===target.i?'____':w).join(' '),answer:target.w,hint:ex.ar};
}
export function validAttempts(raw:unknown):Attempt[]{return Array.isArray(raw)?raw.filter((v):v is Attempt=>!!v&&Number.isInteger(v.id)&&!!studyEntry(v.id)?.examples.length&&modes.includes(v.mode)&&Number.isFinite(v.at)&&v.at>=0&&v.at<=Date.now()+86400000&&typeof v.correct==='boolean'&&typeof v.lessonId==='string'&&(v.lessonId===''||lessonEntries.get(v.lessonId)?.has(v.id)===true)):[];}
