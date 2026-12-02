import {MAX_STORED_TIME} from '../calendar.ts';
import {placementBanks,bankQuestion,skills,type BankVersion,type Skill,type PlacementQuestion} from './content.ts';
import {levels,type CEFR} from '../curriculum/catalog.ts';
export const placementKey='em-placement-v1';
export const bankVersion=3 as const;
export const perSkill=6,totalQuestions=perSkill*skills.length,historyLimit=30;
export type Response={id:string;choice:number|null};
export type Session={bank:BankVersion;seed:number;startedAt:number;answers:Response[];answeredAt?:(number|null)[]};
export type Result=Session&{finishedAt:number};
export type PlacementState={session:Session|null;history:Result[]};
export const emptyPlacement=():PlacementState=>({session:null,history:[]});
const buckets=new Map(([1,2,3] as const).map(bank=>[bank,new Map(skills.map(skill=>[skill,placementBanks[bank].filter(q=>q.skill===skill)]))]));
const difficulty=(q:PlacementQuestion)=>levels.indexOf(q.level);
const clamp=(n:number)=>Math.max(0,Math.min(levels.length-1,n));
function hash(s:string,seed:number){let h=seed^0x811c9dc5;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0;}
export function nextQuestion(session:Session):PlacementQuestion|undefined{
 if(session.answers.length>=totalQuestions)return undefined;
 const skill=skills[session.answers.length%skills.length];
 const seen=new Set(session.answers.map(a=>a.id));
 const prior=session.answers.filter(a=>bankQuestion(session.bank,a.id)?.skill===skill);
 let target=2;
 for(const a of prior){const q=bankQuestion(session.bank,a.id)!;if(a.choice!==null)target=clamp(difficulty(q)+(a.choice===q.answer?1:-1));}
 const available=(buckets.get(session.bank)?.get(skill)??[]).filter(q=>!seen.has(q.id));
 return available.sort((a,b)=>Math.abs(difficulty(a)-target)-Math.abs(difficulty(b)-target)||hash(a.id,session.seed)-hash(b.id,session.seed)||a.id.localeCompare(b.id))[0];
}
export function newSession(seed:number,startedAt=Date.now(),bank:BankVersion=bankVersion):Session{return {bank,seed:seed>>>0,startedAt,answers:[],answeredAt:[]};}
const timestamp=(v:unknown):v is number=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=MAX_STORED_TIME;
const object=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
function validSession(raw:unknown,finished:boolean):raw is Session{
 if(!object(raw)||(raw.bank!==1&&raw.bank!==2&&raw.bank!==3)||typeof raw.seed!=='number'||!Number.isInteger(raw.seed)||raw.seed<0||raw.seed>0xffffffff||!timestamp(raw.startedAt)||!Array.isArray(raw.answers)||raw.answers.length>(finished?totalQuestions:totalQuestions-1)||(finished&&raw.answers.length!==totalQuestions))return false;
 if(raw.answeredAt!==undefined&&(!Array.isArray(raw.answeredAt)||raw.answeredAt.length!==raw.answers.length||!raw.answeredAt.every(a=>a===null||timestamp(a))))return false;
 const replay=newSession(raw.seed,raw.startedAt,raw.bank);
 for(const a of raw.answers){const q=nextQuestion(replay);if(!object(a)||!q||a.id!==q.id||!(a.choice===null?q.skill==='listening':typeof a.choice==='number'&&Number.isInteger(a.choice)&&a.choice>=0&&a.choice<q.options.length))return false;replay.answers.push({id:q.id,choice:a.choice as number|null});}
 return true;
}
export function validPlacement(raw:unknown):raw is PlacementState{
 if(!object(raw)||(raw.session!==null&&!validSession(raw.session,false))||!Array.isArray(raw.history)||raw.history.length>historyLimit)return false;
 let previous=-1;
 for(const r of raw.history){if(!object(r))return false;const finishedAt=r.finishedAt;if(!timestamp(finishedAt)||!validSession(r,true)||finishedAt<r.startedAt||finishedAt<previous)return false;previous=finishedAt;}
 return true;
}
export type PlacementAction={type:'start';seed:number}|{type:'discard'}|{type:'answer';id:string;choice:number|null;expected:number};
export function changePlacement(state:PlacementState,action:PlacementAction,now=Date.now()):PlacementState{
 if(!timestamp(now))return state;
 if(action.type==='start'){if(state.session||!Number.isInteger(action.seed)||action.seed<0||action.seed>0xffffffff)return state;return {...state,session:newSession(action.seed,now)};}
 if(action.type==='discard')return state.session?{...state,session:null}:state;
 const s=state.session;if(!s||action.expected!==s.answers.length)return state;
 const q=nextQuestion(s);if(!q||q.id!==action.id||!(action.choice===null?q.skill==='listening':Number.isInteger(action.choice)&&action.choice>=0&&action.choice<q.options.length))return state;
 const updated={...s,answers:[...s.answers,{id:q.id,choice:action.choice}],answeredAt:[...(s.answeredAt??s.answers.map(()=>null)),now]};
 if(updated.answers.length<totalQuestions)return {...state,session:updated};
 const last=state.history.at(-1)?.finishedAt??0;
 return {session:null,history:[...state.history,{...updated,finishedAt:Math.max(now,s.startedAt,last)}].slice(-historyLimit)};
}
// Uncalibrated ordinal likelihood model: guessed answers have a 1/3 floor.
// This is a heuristic learning recommendation, not an IRT-calibrated CEFR score.
const chance=[.35,.40,.52,.72,.85,.92,.96,.97,.98];
function estimate(evidence:Response[],bank:BankVersion):CEFR|null{
 const usable=evidence.filter(a=>a.choice!==null);if(!usable.length)return null;
 const likelihood=levels.map((_,i)=>usable.reduce((sum,a)=>{const q=bankQuestion(bank,a.id)!;const p=chance[i-difficulty(q)+4];return sum+Math.log(a.choice===q.answer?p:1-p);},0));
 return levels[likelihood.indexOf(Math.max(...likelihood))];
}
export function placementResult(result:Session){
 const rows=skills.map(skill=>{const all=result.answers.filter(a=>bankQuestion(result.bank,a.id)?.skill===skill),answered=all.filter(a=>a.choice!==null),correct=answered.filter(a=>a.choice===bankQuestion(result.bank,a.id)!.answer).length;return {skill,answered:answered.length,skipped:all.length-answered.length,correct,accuracy:answered.length?Math.round(correct/answered.length*100):null,level:answered.length>=4?estimate(answered,result.bank):null};});
 const eligible=rows.filter(r=>r.level!==null);
 // Equal number of items per skill; exclude skills without sufficient evidence.
 const overall=eligible.length>=4?estimate(result.answers.filter(a=>eligible.some(r=>r.skill===bankQuestion(result.bank,a.id)?.skill)),result.bank):null;
 const ordered=eligible.slice().sort((a,b)=>levels.indexOf(a.level!)-levels.indexOf(b.level!)||(a.accuracy??0)-(b.accuracy??0)||skills.indexOf(a.skill)-skills.indexOf(b.skill));
 const correct=rows.reduce((n,r)=>n+r.correct,0),answered=rows.reduce((n,r)=>n+r.answered,0);
 return {level:overall,rows,correct,answered,skipped:rows.reduce((n,r)=>n+r.skipped,0),weak:ordered[0]?.skill??null,strong:ordered.at(-1)?.skill??null,provisional:eligible.length<skills.length};
}
