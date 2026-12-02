import type {PlacementQuestion} from '../placement/content.ts';
import {practiceV1} from './bank-v1.ts';
import {practiceV2} from './bank-v2.ts';
export type PracticeQuestion=PlacementQuestion&{entryId?:number;topicId?:string};
export const practiceV3:PracticeQuestion[]=practiceV2.map(q=>({...q,id:q.id.replace(/^v2-/,'v3-'),options:q.id==='v2-word-59'?['السبب الجذري','مدة التوقف','معالجة']:[...q.options]}));
export const currentPractice=practiceV3;
export const practiceQuestions=[...practiceV1,...practiceV2,...practiceV3];
export const practiceById=new Map(practiceQuestions.map(q=>[q.id,q]));
