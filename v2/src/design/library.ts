import {entries} from '../data.ts';
import {units,type CEFR} from '../curriculum/catalog.ts';
import {studyEntry} from '../curriculum/examples.ts';
export type LearningState='new'|'learning'|'established';
const pathNames:Record<string,string>={'الأفعال':'Essential Verbs الأفعال الأساسية','الدعم الفني':'Technical Support','الشبكات':'Networking الشبكات والاتصالات','المشاريع':'Project Management إدارة المشاريع','المراسلات':'Business Correspondence المراسلات المهنية','الروابط اللغوية':'English Connectors','البرمجة':'Programming البرمجة والتطوير','السفر والحياة':'Travel & Daily Life السفر والحياة اليومية','الجمل العملية':'Practical Sentences',"المحادثة اليومية":"Daily Conversation المحادثة اليومية","إنجليزية السفر":"Travel English إنجليزية السفر","مقابلات العمل":"Job Interviews مقابلات العمل","كتابة البريد المهني":"Professional Email Writing كتابة البريد المهني"};
const entryUnits=new Map(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds.map(id=>[id,u] as const))));
export const normalize=(v:string)=>v.normalize('NFKC').toLowerCase().replace(/[\u064B-\u065F\u0670]/g,'').replace(/[أإآ]/g,'ا').trim();
export const matches=(text:string,query:string)=>{const haystack=normalize(text);return normalize(query).split(/\s+/).every(w=>haystack.includes(w));};
let index:ReturnType<typeof makeIndex>|undefined;
function makeIndex(){return entries.map(e=>({...e,level:entryUnits.get(e.id)?.level??'',text:normalize([e.english,e.arabic,e.category,pathNames[e.category]??'',studyEntry(e.id)?.context?.en??'',studyEntry(e.id)?.context?.ar??'',...(studyEntry(e.id)?.examples.flatMap(ex=>[ex.en,ex.ar])??[])].join(' '))}));}
export function filterEntries(f:{query:string;category:string;level:CEFR|'';state:LearningState|'';favorites:boolean;saved:Record<number,boolean>;stateOf:(id:number)=>LearningState}){const terms=normalize(f.query).split(/\s+/);return (index??=makeIndex()).filter(e=>(!f.favorites||f.saved[e.id])&&(!f.category||e.category===f.category)&&(!f.level||e.level===f.level)&&(!f.state||f.stateOf(e.id)===f.state)&&terms.every(w=>e.text.includes(w)));}
function buildCurriculumIndex(){
 const paths=[...new Set(units.map(u=>u.category))].map(c=>({category:c,text:normalize(c+' '+(pathNames[c]??'')+' '+units.filter(u=>u.category===c).map(u=>u.en+' '+u.ar).join(' '))}));
 const lessons=units.flatMap(u=>u.lessons.map((l,i)=>({unit:u,lesson:l,number:i+1}))).map(item=>{const {unit:u,lesson:l,number}=item;return {item,text:normalize([u.category,pathNames[u.category]??'',u.en,u.ar,u.level,l.id,'Lesson '+number,'الدرس '+number,...l.entryIds.map(id=>{const e=studyEntry(id);return e?e.english+' '+e.arabic:''})].join(' '))};});
 return {paths,lessons};
}
let curriculumIndex:ReturnType<typeof buildCurriculumIndex>|undefined;
export function searchCurriculum(query:string){
 if(!query.trim())return {paths:[],lessons:[]};
 const terms=normalize(query).split(/\s+/),idx=curriculumIndex??=buildCurriculumIndex();
 return {paths:idx.paths.filter(x=>terms.every(w=>x.text.includes(w))).map(x=>x.category),lessons:idx.lessons.filter(x=>terms.every(w=>x.text.includes(w))).map(x=>({...x.item}))};
}
export function entryLevel(id:number){return entryUnits.get(id)?.level??'';}

export function rankVocabulary<T extends {english:string;arabic:string}>(items:readonly T[],query:string):T[]{const q=normalize(query);const score=(x:T)=>{const values=[normalize(x.english),normalize(x.arabic)];return values.includes(q)?3:values.some(v=>v.startsWith(q))?2:values.some(v=>v.includes(q))?1:0;};return [...items].sort((a,b)=>score(b)-score(a));}
