import additions from './general-question-index.json' with {type:'json'};
import metadata from './question-index.json' with {type:'json'};
import type {Skill} from '../placement/content.ts';
import type {CEFR} from '../curriculum/catalog.ts';
export type PracticeMeta={id:string;skill:Skill;level:CEFR;answer:number;optionCount:number;entryId?:number;topicId?:string};
function decode(row:(string|number|null)[]):PracticeMeta{
 const [id,skill,level,answer,optionCount,entryId,topicId]=row;
 return {id:String(id),skill:skill as Skill,level:level as CEFR,answer:Number(answer),optionCount:Number(optionCount),...(entryId===null?{}:{entryId:Number(entryId)}),...(topicId===null?{}:{topicId:String(topicId)})};
}
const v1=metadata[0].map(decode),v2=metadata[1].map(decode);
// V3 changes the text of one distractor, not the answer index or count.
const v3=v2.map(q=>({...q,id:q.id.replace(/^v2-/,'v3-')}));
// V4 retains the same answer indices, option counts and skill metadata.
const v4=v3.map(q=>({...q,id:q.id.replace(/^v3-/,'v4-')}));
export const currentPractice=[...v4,...additions.map(decode)];
export const practiceById=new Map([...v1,...v2,...v3,...currentPractice].map(q=>[q.id,q]));
