import {independentReading,independentListening,independentWriting} from '../skills/independent-content.ts';
import {independentRouteId} from '../skills/catalog.ts';
import {grammarTopics} from '../grammar/content.ts';
import {conversations} from '../conversations/content.ts';
import {templateRows,templateRouteId} from '../assistant/templates.ts';
import {normalize} from './library.ts';
import type {Tab} from './navigation.ts';
export const searchKinds=['all','vocabulary','paths','lessons','grammar','conversations','templates','independent'] as const;
export type SearchKind=typeof searchKinds[number];
export type LearningHit={kind:'grammar'|'conversations'|'templates'|'independent';id:string;ar:string;en:string;detailAr:string;detailEn:string;tab:Tab;level?:string};
const rows=[
 ...[...independentReading,...independentListening,...independentWriting].map(x=>({kind:'independent' as const,id:independentRouteId(x.id),ar:x.ar,en:x.en,detailAr:'skill' in x?(x.skill==='reading'?'قراءة مستقلة':'استماع مستقل'):'كتابة حرة',detailEn:'skill' in x?(x.skill==='reading'?'Independent reading':'Independent listening'):'Free writing',tab:'assistant' as const,level:x.level,text:[x.id,x.en,x.ar,x.level,x.prompt,...('skill' in x?[x.skill,x.passage,x.audio,x.translation,x.skill==='reading'?'قراءة مستقلة':'استماع مستقل']:[x.instruction,'free writing كتابة حرة'])].join(' ')})),
 ...grammarTopics.map(g=>({kind:'grammar' as const,id:g.id,ar:g.ar,en:g.en,detailAr:g.explainAr,detailEn:g.explainEn,tab:'grammar' as const,level:g.level,text:[g.id,g.en,g.ar,g.formula,g.explainAr,g.explainEn,...g.examples.flatMap(x=>[x.en,x.ar])].join(' ')})),
 ...conversations.map(c=>({kind:'conversations' as const,id:c.id,ar:c.ar,en:c.en,detailAr:c.category==='work'?'محادثة مهنية':'محادثة يومية',detailEn:c.category==='work'?'Professional dialogue':'Daily dialogue',tab:'conversations' as const,level:c.level,text:[c.id,c.en,c.ar,...c.lines.flatMap(x=>[x.en,x.ar]),...c.vocabulary.flatMap(x=>[x.en,x.ar])].join(' ')})),
 ...templateRows.map(x=>({kind:'templates' as const,id:templateRouteId(x.id),ar:x.label.ar,en:x.label.en,detailAr:x.ar,detailEn:x.subject,tab:'assistant' as const,text:[x.id,x.label.ar,x.label.en,x.subject,x.body,x.ar,'email writing correspondence مراسلات بريد إلكتروني'].join(' ')}))
].map(x=>({...x,haystack:normalize(x.text),labels:[normalize(x.ar),normalize(x.en)]}));
export function searchLearning(query:string):LearningHit[]{const q=normalize(query);if(!q)return [];const terms=q.split(/\s+/);return rows.filter(x=>terms.every(t=>x.haystack.includes(t))).map(x=>({hit:x,rank:x.labels.includes(q)?3:x.labels.some(l=>l.startsWith(q))?2:x.labels.some(l=>l.includes(q))?1:0})).sort((a,b)=>b.rank-a.rank).map(({hit:{text,haystack,labels,...hit}})=>hit);}
export function visibleKind(selected:SearchKind,kind:Exclude<SearchKind,'all'>){return selected==='all'||selected===kind;}
