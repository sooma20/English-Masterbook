import {units,levels} from '../curriculum/catalog.ts';
import {studyEntry} from '../curriculum/examples.ts';

type Entry=NonNullable<ReturnType<typeof studyEntry>>;
type Random=()=>number;
const unitById=new Map(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds.map(id=>[id,u] as const))));
const active=[...unitById.keys()].map(studyEntry).filter((e):e is Entry=>!!e);
const byCategory=new Map<string,Entry[]>();
for(const e of active){const group=byCategory.get(e.category)??[];group.push(e);byCategory.set(e.category,group);}

// Local deterministic randomness for regression tests; production uses Math.random.
export function seededRandom(seed:number):Random{
 let state=seed>>>0;
 return ()=>{state=(state+0x6D2B79F5)>>>0;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
}
export function shuffle<T>(items:readonly T[],rng:Random=Math.random):T[]{
 const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;
}
export function optionKey(text:string){
 return text.normalize('NFKC').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/[.,!?;:،؟؛]/g,'').replace(/[’‘]/g,"'").trim().replace(/\s+/g,' ');
}
function aliases(text:string){return new Set(text.split(/[/،;؛]/).map(optionKey).filter(Boolean));}
function overlap(a:string,b:string){const left=aliases(a);return [...aliases(b)].some(x=>left.has(x));}
// Known near-equivalent legacy terms may admit more than one translation.
const ambiguousGroups=[[2,3,4],[50,55]]; 
function ambiguous(a:Entry,b:Entry){
 return a.id===b.id||overlap(a.english,b.english)||overlap(a.arabic,b.arabic)||ambiguousGroups.some(g=>g.includes(a.id)&&g.includes(b.id));
}
function kind(type:string){return type.toLowerCase().split(/[ /]/)[0];}
export function sameQuestionDomain(a:Entry,b:Entry){return a.category===b.category&&unitById.has(b.id);}
export function relatedEntries(target:Entry,rng:Random=Math.random):Entry[]{
 const u=unitById.get(target.id);
 const ranked=(byCategory.get(target.category)??[]).filter(e=>!ambiguous(target,e)).map(e=>{
  const v=unitById.get(e.id);
  const distance=u&&v?Math.abs(levels.indexOf(u.level)-levels.indexOf(v.level)):4;
  const score=(u&&u===v?8:0)+(kind(target.wordType)===kind(e.wordType)?5:0)+(target.context&&e.context?.en===target.context.en?3:0)+Math.max(0,3-distance);
  return {e,score:score+rng()*9};
 });
 return ranked.sort((a,b)=>b.score-a.score||a.e.id-b.e.id).map(x=>x.e);
}
export function vocabularyOptions(target:Entry,rng:Random=Math.random):Entry[]{
 const selected=[target];
 for(const e of relatedEntries(target,rng)){
  if(selected.some(s=>ambiguous(s,e)))continue;
  selected.push(e);if(selected.length===4)break;
 }
 return shuffle(selected,rng);
}
export function exampleOptions(target:Entry,example:{en:string;ar:string},rng:Random=Math.random):string[]{
 const selected=[example];
 for(const e of relatedEntries(target,rng)){
  const ex=shuffle(e.examples,rng).find(x=>selected.every(s=>!overlap(s.en,x.en)&&!overlap(s.ar,x.ar)));
  if(!ex)continue;selected.push(ex);if(selected.length===4)break;
 }
 return shuffle(selected.map(s=>s.en),rng);
}
