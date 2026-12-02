import {MAX_STORED_TIME} from '../calendar.ts';
import {units} from '../curriculum/catalog.ts';
const lessonEntries=new Map(units.flatMap(u=>u.lessons.map(l=>[l.id,new Set(l.entryIds)] as const)));
import {studyEntry} from '../curriculum/examples.ts';
export const modes=['choice','blank','order','translation','listening','dictation','situation'] as const;
export type Mode=typeof modes[number];
export const exerciseVersion=2;
export type Exercise={id:number;mode:Mode;prompt:string;answer:string;options:string[];audio?:string;hint?:string;accepted?:string[];version?:number};
export type Attempt={id:number;mode:Mode;at:number;correct:boolean;lessonId:string;version?:number};
export function normalize(s:string){return s.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:،؟]/g,'').trim().replace(/\s+/g,' ');}
export function correct(q:Pick<Exercise,'answer'|'accepted'>,input:string){return [q.answer,...(q.accepted??[])].some(a=>normalize(a)===normalize(input));}
// Explicit equivalent answers only; never remove negation or guess semantic equivalence.
const alternatives:Record<number,string[]>={0:['Inspect'],2:['Repair'],3:['Resolve'],4:['Solve'],9:['Update'],22:['Receive'],55:['Malfunction'],254:['Attachment'],255:['Appreciate'],385:['Distance'],400:['We are facing a problem.','We are experiencing an issue.']};
const contractions:Record<string,string>={"i'm":"i am","you're":"you are","we're":"we are","they're":"they are","he's":"he is","she's":"she is","it's":"it is","don't":"do not","doesn't":"does not","didn't":"did not","can't":"cannot","won't":"will not","isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not","haven't":"have not","hasn't":"has not","i'll":"i will","we'll":"we will"};
function equivalentForms(answer:string){const n=normalize(answer),out=new Set<string>();for(const [short,long] of Object.entries(contractions)){if(short==="he's"||short==="she's"||short==="it's")continue;if(n.startsWith(short+' ')||n.includes(' '+short+' '))out.add(n.split(' ').map(w=>w===short?long:w).join(' '));const pattern=' '+long+' ';if((' '+n+' ').includes(pattern))out.add((' '+n+' ').replace(pattern,' '+short+' ').trim());}return [...out];}
export function shuffle<T>(a:readonly T[],rng=Math.random){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
export function makeExercise(ids:number[],mode:Mode,rng=Math.random):Exercise|undefined{
 const items=ids.map(studyEntry).filter((e):e is NonNullable<ReturnType<typeof studyEntry>>=>!!e&&e.examples.length>0);
 if(!items.length)return;
 const e=shuffle(items,rng)[0],ex=shuffle(e.examples,rng)[0];
 const options=(answer:string,others:string[])=>{const seen=new Set([normalize(answer)]);const distinct=others.filter(v=>{const n=normalize(v);if(!n||seen.has(n))return false;seen.add(n);return true;});return shuffle([answer,...shuffle(distinct,rng).slice(0,3)],rng);};
 const base={id:e.id,mode,options:[] as string[],version:exerciseVersion};
 if(mode==='choice'||mode==='listening'){const related=units.filter(u=>u.category===e.category&&u.lessons.some(l=>l.entryIds.includes(e.id))).flatMap(u=>u.lessons.flatMap(l=>l.entryIds)).map(studyEntry).filter((v):v is NonNullable<ReturnType<typeof studyEntry>>=>!!v);const opts=options(e.arabic,[...items,...related].map(i=>i.arabic));if(opts.length<2)return;return {...base,prompt:mode==='choice'?e.english:'',answer:e.arabic,options:opts,audio:mode==='listening'?e.english:undefined};}
 if(mode==='translation')return {...base,prompt:e.arabic,answer:e.english,accepted:[...equivalentForms(e.english),...(alternatives[e.id]??[])]};
 if(mode==='dictation')return {...base,prompt:'',answer:ex.en,audio:ex.en,accepted:[]};
 if(mode==='order')return {...base,prompt:ex.ar,answer:ex.en,options:shuffle(ex.en.split(/\s+/),rng)};
 if(mode==='situation'){const related=units.filter(u=>u.category===e.category&&u.lessons.some(l=>l.entryIds.includes(e.id))).flatMap(u=>u.lessons.flatMap(l=>l.entryIds)).map(studyEntry).filter((v):v is NonNullable<ReturnType<typeof studyEntry>>=>!!v&&v.examples.length>0);const opts=options(ex.en,[...items,...related].filter(i=>i.id!==e.id).map(i=>i.examples[0].en));if(opts.length<2)return;return {...base,prompt:ex.ar,answer:ex.en,options:opts};}
 const words=ex.en.split(/\s+/), candidates=words.map((w,i)=>({w,i})).filter(v=>/[a-z]{3}/i.test(v.w));if(!candidates.length)return;
 const target=candidates[Math.floor(rng()*candidates.length)];return {...base,prompt:words.map((w,i)=>i===target.i?'____':w).join(' '),answer:target.w,hint:ex.ar};
}
export function validAttempts(raw:unknown):Attempt[]{return Array.isArray(raw)?raw.filter((v):v is Attempt=>!!v&&Number.isInteger(v.id)&&!!studyEntry(v.id)?.examples.length&&modes.includes(v.mode)&&Number.isFinite(v.at)&&v.at>=0&&v.at<=MAX_STORED_TIME&&typeof v.correct==='boolean'&&(v.version===undefined||v.version===1||v.version===2)&&typeof v.lessonId==='string'&&(v.lessonId===''||lessonEntries.get(v.lessonId)?.has(v.id)===true)):[];}
