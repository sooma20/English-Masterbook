import {MAX_STORED_TIME} from '../calendar.ts';
import {conversations,conversationById} from './content.ts';
import {dialogueLines,type ConversationBank} from './role-bank.ts';
export const conversationKey='em-conversations-v1';
export type Role=0|1;
export type Mode='role0'|'role1'|'quiz';
type Attempt={bank?:ConversationBank;answers:number[];best:number;attempts:number;answeredAt?:(number|null)[]};
export type ConversationRecord={studied:boolean;role0:Attempt;role1:Attempt;quiz:Attempt;updatedAt:number;completedAt?:number;studyAt?:number};
export type ConversationProgress=Record<string,ConversationRecord>;
export type ConversationAction={type:'study'}|{type:'answer';mode:Mode;index:number;choice:number}|{type:'retry';mode:Mode};
const emptyAttempt=():Attempt=>({answers:[],best:0,attempts:0});
export const emptyConversation=():ConversationRecord=>({studied:false,role0:emptyAttempt(),role1:emptyAttempt(),quiz:emptyAttempt(),updatedAt:0});
const modes:Mode[]=['role0','role1','quiz'];
export function attemptBank(a:Pick<Attempt,'bank'|'answers'>):ConversationBank{return a.bank??(a.answers.length?1:2);}
export function questionsFor(id:string,mode:Mode,bank:ConversationBank=2){return mode==='quiz'?(conversationById.get(id)?.questions??[]):dialogueLines(id,bank).filter(l=>l.speaker===(mode==='role0'?0:1));}
export function conversationScore(id:string,mode:Mode,answers:readonly number[]){const qs=questionsFor(id,mode);return answers.filter((a,i)=>a===qs[i]?.answer).length;}
function validAttempt(id:string,mode:Mode,v:unknown):v is Attempt{
 if(!v||typeof v!=='object'||Array.isArray(v))return false;
 const a=v as Attempt;if(!Array.isArray(a.answers)||(a.bank!==undefined&&a.bank!==1&&a.bank!==2))return false;
 const qs=questionsFor(id,mode,attemptBank(a)),n=qs.length;
 return Array.isArray(a.answers)&&a.answers.length<=n&&a.answers.every((x,i)=>Number.isInteger(x)&&x>=0&&x<qs[i].options.length)&&Number.isInteger(a.best)&&a.best>=0&&a.best<=n&&Number.isSafeInteger(a.attempts)&&a.attempts>=0&&(a.answeredAt===undefined||(Array.isArray(a.answeredAt)&&a.answeredAt.length===a.answers.length&&a.answeredAt.every(at=>at===null||(Number.isFinite(at)&&at>=0&&at<=MAX_STORED_TIME))))&&(a.attempts>0||a.best===0)&&(a.answers.length<n||(a.attempts>0&&a.best>=conversationScore(id,mode,a.answers)));
}
export function validConversations(raw:unknown):raw is ConversationProgress{
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return false;
 return Object.entries(raw).every(([id,v])=>conversationById.has(id)&&v&&typeof v==='object'&&!Array.isArray(v)&&typeof v.studied==='boolean'&&Number.isFinite(v.updatedAt)&&v.updatedAt>=0&&v.updatedAt<=MAX_STORED_TIME&&(v.studyAt===undefined||(Number.isFinite(v.studyAt)&&v.studyAt>=0&&v.studyAt<=v.updatedAt&&v.studied))&&modes.every(m=>validAttempt(id,m,v[m])&&(v.studied||(!v[m].answers.length&&!v[m].best&&!v[m].attempts)))&&(v.completedAt===undefined||(Number.isFinite(v.completedAt)&&v.completedAt>=0&&v.completedAt<=v.updatedAt&&isComplete(id,v))));
}
function isComplete(id:string,r:ConversationRecord){return r.studied&&r.quiz.best===questionsFor(id,'quiz').length&&(r.role0.best===questionsFor(id,'role0').length||r.role1.best===questionsFor(id,'role1').length);}
export function changeConversation(p:ConversationProgress,id:string,action:ConversationAction,now=Date.now()):ConversationProgress{
 if(!conversationById.has(id)||!Number.isFinite(now)||now<0||now>Date.now()+86400000)return p;
 const prev=p[id]??emptyConversation();
 if(action.type==='study'){if(prev.studied)return p;return {...p,[id]:{...prev,studied:true,studyAt:now,updatedAt:Math.max(prev.updatedAt,now)}};}
 if(!prev.studied||!modes.includes(action.mode))return p;
 const mode=action.mode,a=prev[mode],bank=attemptBank(a),qs=questionsFor(id,mode,bank);
 if(action.type==='retry'){if(a.answers.length!==qs.length)return p;return {...p,[id]:{...prev,[mode]:{...a,bank:2,answers:[],answeredAt:[]},updatedAt:Math.max(prev.updatedAt,now)}};}
 if(action.index!==a.answers.length||action.index>=qs.length||!Number.isInteger(action.choice)||action.choice<0||action.choice>=qs[action.index].options.length)return p;
 const answers=[...a.answers,action.choice],done=answers.length===qs.length;
 const next={...prev,[mode]:{bank,answers,answeredAt:[...(a.answeredAt??a.answers.map(()=>null)),now],attempts:a.attempts+Number(done),best:done?Math.max(a.best,conversationScore(id,mode,answers)):a.best},updatedAt:Math.max(prev.updatedAt,now)};if(!isComplete(id,prev)&&isComplete(id,next))next.completedAt=Math.max(now,prev.updatedAt);return {...p,[id]:next};
}
export function conversationStats(p:ConversationProgress){
 const rows=conversations.map(c=>{const r=p[c.id]??emptyConversation();const roles=modes.slice(0,2).filter(m=>r[m].best===questionsFor(c.id,m).length).length;const quiz=r.quiz.best===c.questions.length;return {id:c.id,level:c.level,studied:r.studied,roles,quiz,complete:r.studied&&roles>=1&&quiz};});
 return {rows,total:rows.length,studied:rows.filter(r=>r.studied).length,completed:rows.filter(r=>r.complete).length,roles:rows.reduce((n,r)=>n+r.roles,0)};
}
