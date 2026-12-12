import {generalEntries} from './general-expansion.ts';
import {practicalEntries} from './practical-expansion.ts';
import {qualityEntries} from './quality-expansion.ts';
import {legacyWordTypes,contextLabels} from './word-metadata.ts';
import {expansion} from './expansion.ts';
const newTypes=new Map([...expansion,...qualityEntries,...practicalEntries,...generalEntries].map(e=>[e.id,e.wordType]));
import {entries} from '../data.ts';
import {examplesFor} from './examples-data.ts';
export {examples,hasExamples,loadExamples,examplesReady,type Example} from './examples-data.ts';
const entryIndex=new Map(entries.map(e=>[e.id,e]));
export function wordType(id:number):string{return newTypes.get(id)??legacyWordTypes[id]??'Unclassified';}
export function studyEntry(id:number){const entry=entryIndex.get(id);return entry?{...entry,wordType:wordType(id),context:contextLabels[id],get examples(){return examplesFor(id);}}:undefined;}
export function resumeIndex(ids:number[],value:unknown){return typeof value==='number'&&Number.isInteger(value)&&value>=0&&value<ids.length?value:0;}
