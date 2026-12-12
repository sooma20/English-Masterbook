import ids from './examples-ids.json' with {type:'json'};
export type Example={en:string;ar:string};
const known=new Set<number>(ids);
export const examples:Partial<Record<number,Example[]>>={};
let ready=false,pending:Promise<void>|undefined;
export function hasExamples(id:number){return known.has(id);}
export function examplesReady(){return ready;}
export function loadExamples():Promise<void>{
 if(ready)return Promise.resolve();
 if(!pending)pending=import('./examples-bank.json',{with:{type:'json'}}).then(({default:data})=>{
  const rows=data as Record<string,Example[]>;
  if(Object.keys(rows).length!==known.size||ids.some(id=>!Array.isArray(rows[String(id)])||rows[String(id)].length!==(id<594?2:3)||rows[String(id)].some(e=>typeof e.en!=='string'||!e.en.trim()||typeof e.ar!=='string'||!e.ar.trim())))throw Error('Invalid curriculum examples');
  Object.assign(examples,rows);ready=true;
 }).catch(error=>{pending=undefined;throw error;});
 return pending;
}
export function examplesFor(id:number):Example[]{
 if(!hasExamples(id))return [];
 if(!ready)throw Error('Curriculum examples have not been loaded');
 return examples[id]!;
}
