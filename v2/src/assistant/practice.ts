import {practiceV1} from './bank-v1.ts';
import {units} from '../curriculum/catalog.ts';
import {studyEntry} from '../curriculum/examples.ts';
import {grammarTopics} from '../grammar/content.ts';
import {conversations} from '../conversations/content.ts';
import type {PlacementQuestion} from '../placement/content.ts';
export type PracticeQuestion=PlacementQuestion&{entryId?:number;topicId?:string};
const bank:PracticeQuestion[]=[];
for(const u of units)for(const l of u.lessons)for(const id of l.entryIds){
 const word=studyEntry(id);if(!word)continue;
 const distractors=[...new Set(l.entryIds.filter(x=>x!==id).map(x=>studyEntry(x)?.arabic).filter((x):x is string=>!!x&&x!==word.arabic))].slice(0,2);
 if(distractors.length<2)continue;
 const options=[...distractors],answer=id%3;options.splice(answer,0,word.arabic);
 bank.push({id:'word-'+id,entryId:id,skill:'vocabulary',level:u.level,prompt:'Choose the meaning: '+word.english,options,answer});
}
for(const g of grammarTopics)g.questions.forEach((q,i)=>bank.push({...q,id:'grammar-'+g.id+'-'+i,topicId:g.id,skill:'grammar',level:g.level}));
for(const c of conversations){
 const script=c.lines.map(l=>l.en).join('\n');
 const q=c.questions[0];
 bank.push({id:'reading-'+c.id,level:c.level,skill:'reading',prompt:q.prompt,options:q.options,answer:q.answer,passage:script});
 bank.push({id:'listening-'+c.id,level:c.level,skill:'listening',prompt:q.prompt,options:q.options,answer:q.answer,audio:script.replace(/\n/g,' ')});
 c.lines.slice(1).forEach((l,i)=>bank.push({id:'reply-'+c.id+'-'+i,level:c.level,skill:'communication',prompt:'Choose the next reply in the model dialogue: '+c.lines[i].en,options:l.options,answer:l.answer}));
}
export const currentPractice=bank.map(q=>({...q,id:'v2-'+q.id}));
export const practiceQuestions=[...practiceV1,...currentPractice];
export const practiceById=new Map(practiceQuestions.map(q=>[q.id,q]));
