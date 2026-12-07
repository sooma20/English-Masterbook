import {makeExercise,modes,shuffle,type Mode,type Exercise} from './engine.ts';
export const sessionSizes=[5,10,15] as const;
export type SessionSize=typeof sessionSizes[number];
export type SessionMode=Mode|'mixed';
export type SessionAnswer={question:Exercise;status:'correct'|'incorrect'|'skipped';input:string};
/** Finite, scoped generation. Visit distinct entries before reusing any.
 * A mode with no eligible items yields an empty session, never a global fallback. */
export function buildSession(ids:readonly number[],mode:SessionMode,size:SessionSize,rng=Math.random):Exercise[]{
 const candidates=[...new Set(ids)],out:Exercise[]=[];
 if(!sessionSizes.includes(size)||!candidates.length)return out;
 for(let round=0;round<size&&out.length<size;round++){
  const before=out.length;
  for(const id of shuffle(candidates,rng)){
   const selected:readonly Mode[]=mode==='mixed'?[...modes.slice(out.length%modes.length),...modes.slice(0,out.length%modes.length)]:[mode];
   let q:Exercise|undefined;
   for(const m of selected){q=makeExercise([id],m,rng);if(q)break;}
   if(q)out.push(q);
   if(out.length>=size)break;
  }
  if(out.length===before)break;
 }
 return out;
}
export function sessionSummary(records:readonly SessionAnswer[]){
 const correct=records.filter(r=>r.status==='correct').length,incorrect=records.filter(r=>r.status==='incorrect').length,skipped=records.filter(r=>r.status==='skipped').length,answered=correct+incorrect;
 return {correct,incorrect,skipped,answered,total:records.length,accuracy:answered?Math.round(correct*100/answered):null,missed:records.filter(r=>r.status!=='correct').map(r=>r.question)};
}
