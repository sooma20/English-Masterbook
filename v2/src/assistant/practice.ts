import type {PlacementQuestion} from '../placement/content.ts';
import {practiceV1} from './bank-v1.ts';
import {practiceV2} from './bank-v2.ts';
export type PracticeQuestion=PlacementQuestion&{entryId?:number;topicId?:string};
export const currentPractice=practiceV2;
export const practiceQuestions=[...practiceV1,...practiceV2];
export const practiceById=new Map(practiceQuestions.map(q=>[q.id,q]));
