import {MAX_STORED_TIME} from '../calendar.ts';
import {grammarTopics,grammarById} from './content.ts';
export type GrammarRecord={studied:boolean;answers:number[];best:number;attempts:number;updatedAt:number;completedAt?:number;studyAt?:number;answeredAt?:(number|null)[]};
export type GrammarProgress=Record<string,GrammarRecord>;
export const grammarKey='em-grammar-v1';
const empty=():GrammarRecord=>({studied:false,answers:[],best:0,attempts:0,updatedAt:0});
export function validGrammar(raw:unknown):raw is GrammarProgress{
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return false;
 return Object.entries(raw).every(([id,v])=>{const t=grammarById.get(id);if(!t||!v||typeof v!=='object'||Array.isArray(v))return false;
 const n=t.questions.length;
 return typeof v.studied==='boolean'&&Array.isArray(v.answers)&&v.answers.length<=n&&v.answers.every((a:unknown,i:number)=>typeof a==='number'&&Number.isInteger(a)&&a>=0&&a<t.questions[i].options.length)&&Number.isInteger(v.best)&&v.best>=0&&v.best<=n&&Number.isSafeInteger(v.attempts)&&v.attempts>=0&&Number.isFinite(v.updatedAt)&&v.updatedAt>=0&&v.updatedAt<=MAX_STORED_TIME&&(v.completedAt===undefined||(Number.isFinite(v.completedAt)&&v.completedAt>=0&&v.completedAt<=v.updatedAt&&v.best===n))&&(v.studyAt===undefined||(Number.isFinite(v.studyAt)&&v.studyAt>=0&&v.studyAt<=v.updatedAt&&v.studied))&&(v.answeredAt===undefined||(Array.isArray(v.answeredAt)&&v.answeredAt.length===v.answers.length&&v.answeredAt.every((at:unknown)=>at===null||(typeof at==='number'&&Number.isFinite(at)&&at>=0&&at<=v.updatedAt))))&&(v.studied||(!v.answers.length&&!v.attempts&&!v.best))&&(v.attempts>0||v.best===0)&&(v.answers.length<n||(v.attempts>0&&v.best>=score(id,v.answers)));});
}
export function score(id:string,answers:readonly number[]){const t=grammarById.get(id);return t?answers.filter((a,i)=>a===t.questions[i]?.answer).length:0;}
export function changeGrammar(p:GrammarProgress,id:string,action:{type:'study'|'retry'}|{type:'answer';index:number;choice:number},now=Date.now()):GrammarProgress{
 const t=grammarById.get(id);if(!t||!Number.isFinite(now)||now<0||now>Date.now()+86400000)return p;
 const prev=p[id]??empty(),next={...prev,updatedAt:Math.max(prev.updatedAt,now)};
 if(action.type==='study'){if(prev.studied)return p;next.studied=true;next.studyAt=now;}
 else if(action.type==='retry'){if(prev.answers.length!==t.questions.length)return p;next.answers=[];next.answeredAt=[];}
 else if(action.type==='answer'){if(!prev.studied||action.index!==prev.answers.length||action.index>=t.questions.length||!Number.isInteger(action.choice)||action.choice<0||action.choice>=t.questions[action.index].options.length)return p;
 next.answers=[...prev.answers,action.choice];next.answeredAt=[...(prev.answeredAt??prev.answers.map(()=>null)),now];if(next.answers.length===t.questions.length){next.attempts++;next.best=Math.max(prev.best,score(id,next.answers));if(prev.best<t.questions.length&&next.best===t.questions.length)next.completedAt=Math.max(now,prev.updatedAt);}}
 return {...p,[id]:next};
}
export function grammarStats(p:GrammarProgress){const rows=grammarTopics.map(t=>{const r=p[t.id]??empty();return {id:t.id,level:t.level,studied:r.studied,complete:r.best===t.questions.length,attempts:r.attempts,best:r.attempts?Math.round(100*r.best/t.questions.length):null};});return {rows,total:rows.length,studied:rows.filter(r=>r.studied).length,completed:rows.filter(r=>r.complete).length,attempts:rows.reduce((n,r)=>n+r.attempts,0)};}
