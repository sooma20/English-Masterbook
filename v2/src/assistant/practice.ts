import additions from './general-questions.json' with {type:'json'};
import type {PlacementQuestion} from '../placement/content.ts';
import {practiceV1} from './bank-v1.ts';
import {practiceV2} from './bank-v2.ts';
export type PracticeQuestion=PlacementQuestion&{entryId?:number;topicId?:string};
export const practiceV3:PracticeQuestion[]=practiceV2.map(q=>({...q,id:q.id.replace(/^v2-/,'v3-'),options:q.id==='v2-word-59'?['السبب الجذري','مدة التوقف','معالجة']:[...q.options]}));
// V4 removes equivalent Arabic distractors from the two conditional connectors.
export const practiceV4:PracticeQuestion[]=practiceV3.map(q=>({...q,id:q.id.replace(/^v3-/,'v4-'),options:q.id==='v3-word-540'?['شريطة أن','على الرغم من أن','على أساس أن']:q.id==='v3-word-541'?['على النقيض','رهناً بـ','على أساس أن']:[...q.options]}));
export const practiceAdditions=additions as PracticeQuestion[];
export const currentPractice=[...practiceV4,...practiceAdditions];
export const practiceQuestions=[...practiceV1,...practiceV2,...practiceV3,...practiceV4,...practiceAdditions];
export const practiceById=new Map(practiceQuestions.map(q=>[q.id,q]));
