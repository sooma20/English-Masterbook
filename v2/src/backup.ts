import {independentKey,validIndependent} from './skills/progress.ts';
import {calendarKey,validZone,MAX_STORED_TIME} from './calendar.ts';
import {grammarStats,type GrammarProgress} from './grammar/progress.ts';
import {conversationStats,type ConversationProgress} from './conversations/progress.ts';
import {readingCorrect} from './integration/evidence.ts';
import {activityKey,validActivity,type ActivityState} from './integration/activity.ts';
import {assistantKey,validAssistant} from './assistant/engine.ts';
import {learningPlanKey,validLearningPlan} from './learning-plan/engine.ts';
import {placementKey,validPlacement} from './placement/engine.ts';
import {conversationKey,validConversations} from './conversations/progress.ts';
import {grammarKey,validGrammar} from './grammar/progress.ts';
import {validLastLesson} from './design/home.ts';
import {entries} from './data.ts';
import {units} from './curriculum/catalog.ts';
import {validReviews,cardsFrom} from './review.ts';
import {validAttempts} from './exercises/engine.ts';
import {validStudy,validGoals} from './curriculum/progress.ts';
export const keys=['masterbook-known','em-events-v2','em-reviews-v1','em-exercises-v1','em-study-v1','em-goals-v1','em-lesson-positions-v1','em-language','em-accent','em-rate','em-theme-v1','em-last-lesson-v1',grammarKey,conversationKey,placementKey,learningPlanKey,assistantKey,activityKey,calendarKey,independentKey] as const;
type Key=typeof keys[number];
type Store=Pick<Storage,'getItem'|'setItem'|'removeItem'>;
export type Backup={format:'english-masterbook';schema:1;createdAt:string;data:Partial<Record<Key,unknown>>};
const ids=new Set(entries.map(e=>e.id)),lessons=new Map(units.flatMap(u=>u.lessons.map(l=>[l.id,l.entryIds] as const)));
const object=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
const timestamp=(v:unknown)=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=MAX_STORED_TIME;
function day(v:unknown){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v;}
export function validValue(k:Key,v:unknown):boolean{
 switch(k){
 case 'em-independent-skills-v1':return validIndependent(v);
 case 'em-calendar-zone-v1':return validZone(v);
 case 'masterbook-known':return object(v)&&Object.entries(v).every(([id,b])=>String(Number(id))===id&&ids.has(Number(id))&&typeof b==='boolean');
 case 'em-events-v2':return Array.isArray(v)&&v.every(e=>object(e)&&ids.has(e.id as number)&&day(e.day)&&typeof e.correct==='boolean'&&(e.kind==='card'||e.kind==='quiz'));
 case 'em-reviews-v1':return Array.isArray(v)&&validReviews(v).length===v.length&&v.every(e=>ids.has(e.id)&&timestamp(e.at));
 case 'em-exercises-v1':return Array.isArray(v)&&validAttempts(v).length===v.length&&v.every(e=>timestamp(e.at)&&(e.lessonId===''||lessons.get(e.lessonId)?.includes(e.id)));
 case 'em-study-v1':return Array.isArray(v)&&validStudy(v).length===v.length&&v.every(e=>timestamp(e.at));
 case 'em-goals-v1':return object(v)&&validGoals(v).daily===v.daily&&validGoals(v).weekly===v.weekly;
 case 'em-lesson-positions-v1':return object(v)&&Object.entries(v).every(([id,n])=>typeof n==='number'&&Number.isInteger(n)&&n>=0&&n<(lessons.get(id)?.length??0));
 case 'em-learning-activity-v1':return validActivity(v);
 case 'em-assistant-v1':return validAssistant(v);
 case 'em-learning-plan-v1':return validLearningPlan(v);
 case 'em-placement-v1':return validPlacement(v);
 case 'em-conversations-v1':return validConversations(v);
 case 'em-grammar-v1':return validGrammar(v);
 case 'em-language':return v==='ar'||v==='en';
 case 'em-accent':return v==='en-US'||v==='en-GB';
 case 'em-last-lesson-v1':return validLastLesson(v);
 case 'em-theme-v1':return v==='system'||v==='light'||v==='dark';
 case 'em-rate':return v===0.7||v===1;
 }
}
export function parseBackup(raw:unknown):Backup{
 if(!object(raw)||raw.format!=='english-masterbook'||raw.schema!==1||typeof raw.createdAt!=='string'||!Number.isFinite(Date.parse(raw.createdAt))||!object(raw.data))throw Error('Invalid backup format');
 const data:Backup['data']={};
 for(const [k,v] of Object.entries(raw.data)){if(!keys.includes(k as Key)||!validValue(k as Key,v))throw Error('Invalid backup field: '+k);data[k as Key]=v;}
 if(!Object.keys(data).length)throw Error('Empty backup');
 if(data['em-reviews-v1'])cardsFrom(validReviews(data['em-reviews-v1']));
 return {format:'english-masterbook',schema:1,createdAt:raw.createdAt,data};
}
export function exportBackup(store:Store):Backup{
 const data:Backup['data']={};for(const k of keys){const raw=store.getItem(k);if(raw!==null)data[k]=JSON.parse(raw);}
 if(!Object.keys(data).length)data['em-language']='ar';
 return parseBackup({format:'english-masterbook',schema:1,createdAt:new Date().toISOString(),data});
}
export function restoreBackup(store:Store,raw:unknown){
 const backup=parseBackup(raw),previous=new Map(keys.map(k=>[k,store.getItem(k)]));
 try{for(const k of keys){if(Object.prototype.hasOwnProperty.call(backup.data,k))store.setItem(k,JSON.stringify(backup.data[k]));else store.removeItem(k);}}
 catch(e){let failed=false;for(const [k,v] of previous){try{if(v===null)store.removeItem(k);else store.setItem(k,v);}catch{failed=true;}}if(failed)throw Error('Restore and rollback failed');throw e;}
}

// Missing corroboration is diagnostic, not a reason to erase historical awards.
export function backupConsistencyWarnings(backup:Backup){const a=backup.data[activityKey] as ActivityState|undefined;if(!a)return [];const grammar=new Set(grammarStats((backup.data[grammarKey]??{}) as GrammarProgress).rows.filter(r=>r.complete).map(r=>r.id)),conversation=new Set(conversationStats((backup.data[conversationKey]??{}) as ConversationProgress).rows.filter(r=>r.complete).map(r=>r.id)),reading=new Set(a.reading.filter(readingCorrect).map(r=>r.id));return [...new Set(a.events.filter(e=>e.done&&(e.kind==='grammar'&&!grammar.has(e.id)||e.kind==='conversation'&&!conversation.has(e.id)||e.kind==='reading'&&!reading.has(e.id))).map(e=>e.kind+':'+e.id))];}
