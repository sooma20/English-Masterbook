import {MAX_STORED_TIME} from '../calendar.ts';
import {grammarTopics,grammarById,grammarQuestions,type GrammarBank} from './content.ts';
export type GrammarRecord={bank?:GrammarBank;bestBank?:GrammarBank;studied:boolean;answers:number[];best:number;attempts:number;updatedAt:number;completedAt?:number;studyAt?:number;answeredAt?:(number|null)[]};
export type GrammarProgress=Record<string,GrammarRecord>;
export const grammarKey='em-grammar-v1';
const empty=():GrammarRecord=>({studied:false,answers:[],best:0,attempts:0,updatedAt:0});
export function grammarAttemptBank(r?:GrammarRecord):GrammarBank{return r?.bank??(r?.answers.length?1:2);}
export function grammarBestBank(r:GrammarRecord):GrammarBank{return r.bestBank??1;}
export function grammarBestTotal(id:string,r:GrammarRecord){return grammarQuestions(id,grammarBestBank(r)).length;}
export function score(id:string,answers:readonly number[]){const t=grammarById.get(id);return t?answers.filter((a,i)=>a===t.questions[i]?.answer).length:0;}
export function grammarComplete(id:string,r:GrammarRecord){return r.attempts>0&&r.best===grammarBestTotal(id,r);}
export function validGrammar(raw:unknown):raw is GrammarProgress{
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return false;
 return Object.entries(raw).every(([id,v])=>{
  if(!grammarById.has(id)||!v||typeof v!=='object'||Array.isArray(v))return false;
  if((v.bank!==undefined&&v.bank!==1&&v.bank!==2)||(v.bestBank!==undefined&&v.bestBank!==1&&v.bestBank!==2)||!Array.isArray(v.answers))return false;
  const q=grammarQuestions(id,grammarAttemptBank(v)),n=q.length,bestN=grammarBestTotal(id,v);
  return typeof v.studied==='boolean'&&v.answers.length<=n&&v.answers.every((a:unknown,i:number)=>typeof a==='number'&&Number.isInteger(a)&&a>=0&&a<q[i].options.length)&&Number.isInteger(v.best)&&v.best>=0&&v.best<=bestN&&Number.isSafeInteger(v.attempts)&&v.attempts>=0&&Number.isFinite(v.updatedAt)&&v.updatedAt>=0&&v.updatedAt<=MAX_STORED_TIME&&(v.completedAt===undefined||(Number.isFinite(v.completedAt)&&v.completedAt>=0&&v.completedAt<=v.updatedAt&&grammarComplete(id,v)))&&(v.studyAt===undefined||(Number.isFinite(v.studyAt)&&v.studyAt>=0&&v.studyAt<=v.updatedAt&&v.studied))&&(v.answeredAt===undefined||(Array.isArray(v.answeredAt)&&v.answeredAt.length===v.answers.length&&v.answeredAt.every((at:unknown)=>at===null||(typeof at==='number'&&Number.isFinite(at)&&at>=0&&at<=v.updatedAt))))&&(v.studied||(!v.answers.length&&!v.attempts&&!v.best))&&(v.attempts>0||v.best===0)&&(v.answers.length<n||(v.attempts>0&&v.best*n>=score(id,v.answers)*bestN));
 });
}
export function changeGrammar(p:GrammarProgress,id:string,action:{type:'study'|'retry'}|{type:'answer';index:number;choice:number},now=Date.now()):GrammarProgress{
 if(!grammarById.has(id)||!Number.isFinite(now)||now<0||now>Date.now()+86400000)return p;
 const prev=p[id]??empty(),bank=grammarAttemptBank(prev),q=grammarQuestions(id,bank),n=q.length;
 const next:GrammarRecord={...prev,updatedAt:Math.max(prev.updatedAt,now)};
 if(action.type==='study'){if(prev.studied)return p;next.studied=true;next.studyAt=now;next.bank=2;next.bestBank=2;}
 else if(action.type==='retry'){
  if(prev.answers.length!==n)return p;
  next.bank=2;next.bestBank=grammarBestBank(prev);next.answers=[];next.answeredAt=[];
 }
 else if(action.type==='answer'){
  if(!prev.studied||action.index!==prev.answers.length||action.index>=n||!Number.isInteger(action.choice)||action.choice<0||action.choice>=q[action.index].options.length)return p;
  next.bank=bank;next.bestBank=prev.attempts?grammarBestBank(prev):bank;
  next.answers=[...prev.answers,action.choice];next.answeredAt=[...(prev.answeredAt??prev.answers.map(()=>null)),now];
  if(next.answers.length===n){
   next.attempts++;const points=score(id,next.answers),oldTotal=grammarBestTotal(id,prev);
   // Compare percentages without rounding; prefer newer edition on a tie.
   if(!prev.attempts||points*oldTotal>prev.best*n||(points*oldTotal===prev.best*n&&bank>=grammarBestBank(prev))){next.best=points;next.bestBank=bank;}
   if(!grammarComplete(id,prev)&&grammarComplete(id,next))next.completedAt=Math.max(now,prev.updatedAt);
  }
 }
 return {...p,[id]:next};
}
export function grammarStats(p:GrammarProgress){const rows=grammarTopics.map(t=>{const r=p[t.id]??empty();return {id:t.id,level:t.level,studied:r.studied,complete:grammarComplete(t.id,r),attempts:r.attempts,best:r.attempts?Math.round(100*r.best/grammarBestTotal(t.id,r)):null};});return {rows,total:rows.length,studied:rows.filter(r=>r.studied).length,completed:rows.filter(r=>r.complete).length,attempts:rows.reduce((n,r)=>n+r.attempts,0)};}
