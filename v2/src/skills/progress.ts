import {MAX_STORED_TIME} from '../calendar.ts';
import {practiceById} from '../assistant/practice-index.ts';
import type {SkillEvidence} from '../integration/evidence.ts';
export const independentKey='em-independent-skills-v1';
export type IndependentAttempt={id:string;choice:number;at:number};
export type IndependentProgress=IndependentAttempt[];
function itemFor(id:string){const q=practiceById.get(id);return q&&((q.skill==='reading'&&id.startsWith('v5-read-'))||(q.skill==='listening'&&id.startsWith('v5-listen-')))?q:undefined;}
export function validIndependentAttempt(x:unknown):x is IndependentAttempt{
 if(!x||typeof x!=='object'||Array.isArray(x))return false;
 const a=x as IndependentAttempt;
 if(Object.keys(a).length!==3||typeof a.id!=='string')return false;
 const q=itemFor(a.id);
 return !!q&&Number.isInteger(a.choice)&&a.choice>=0&&a.choice<q.optionCount&&Number.isFinite(a.at)&&a.at>=0&&a.at<=MAX_STORED_TIME;
}
const key=(a:IndependentAttempt)=>JSON.stringify([a.id,a.choice,a.at]);
export function validIndependent(x:unknown):x is IndependentProgress{return Array.isArray(x)&&x.every(validIndependentAttempt)&&new Set(x.map(key)).size===x.length;}
export function addIndependent(p:IndependentProgress,a:IndependentAttempt):IndependentProgress{return !validIndependentAttempt(a)||p.some(v=>key(v)===key(a))?p:[...p,a];}
export function independentCorrect(a:IndependentAttempt){return validIndependentAttempt(a)&&itemFor(a.id)?.answer===a.choice;}
export function independentEvidence(p:IndependentProgress,now:number):SkillEvidence[]{return p.flatMap(a=>{const q=itemFor(a.id);return q&&a.at<=now?[{skill:q.skill,correct:a.choice===q.answer,at:a.at}]:[];});}
export function latestIndependent(p:IndependentProgress,id:string){return p.reduce<IndependentAttempt|undefined>((last,a)=>a.id===id&&(!last||a.at>=last.at)?a:last,undefined);}
