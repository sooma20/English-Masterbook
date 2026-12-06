import data from './questions.json' with {type:'json'};
import type {PracticeQuestion} from './practice.ts';
// Exact released question bodies are shared across editions. Preserve the
// original property order for frozen fingerprints and historical answer IDs.
export function decodeBank(edition:1|2):PracticeQuestion[]{
 const refs=data.editions[edition-1];
 return refs.map(([id,index,position])=>{
  const body=data.bodies[Number(index)];
  const fields=Object.entries(body);
  fields.splice(Number(position),0,['id',id]);
  return Object.fromEntries(fields) as PracticeQuestion;
 });
}
