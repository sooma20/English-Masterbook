import {MAX_STORED_TIME} from '../calendar.ts';
import {practiceById} from '../assistant/practice-index.ts';
import type {AssistantState} from '../assistant/engine.ts';
import {conversationById} from '../conversations/content.ts';
import type {Skill} from '../placement/content.ts';
export type ReadingAttempt={id:string;choice:number;at:number};
export type SkillEvidence={skill:Skill;correct:boolean;at:number;entryId?:number;topicId?:string};
export function readingCorrect(a:ReadingAttempt){return conversationById.get(a.id)?.questions[0]?.answer===a.choice;}
export function validReading(a:unknown):a is ReadingAttempt{if(!a||typeof a!=='object')return false;const v=a as ReadingAttempt,q=conversationById.get(v.id)?.questions[0];return !!q&&Number.isInteger(v.choice)&&v.choice>=0&&v.choice<q.options.length&&Number.isFinite(v.at)&&v.at>=0&&v.at<=MAX_STORED_TIME;}
export function skillEvidence(assistant:AssistantState,reading:readonly ReadingAttempt[],now:number):SkillEvidence[]{
 const quizzes=[...assistant.results,...(assistant.quiz?[assistant.quiz]:[])];
 return [...quizzes.flatMap(q=>q.answers.flatMap((a,i)=>{const item=practiceById.get(q.ids[i]),at=q.answeredAt?.[i]??q.at;return item&&at<=now?[{skill:item.skill,correct:a===item.answer,at,entryId:item.entryId,topicId:item.topicId}]:[];})),...reading.filter(a=>a.at<=now).map(a=>({skill:'reading' as const,correct:readingCorrect(a),at:a.at}))];
}
