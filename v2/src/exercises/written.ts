import {shuffle} from './distractors.ts';
type Random=()=>number;
type Example={en:string;ar:string};
type Target={english:string;wordType:string;examples:Example[]};
// Preserve apostrophes, hyphens and decimal separators. Ignore sentence punctuation
// and case, without joining two words or accepting omitted negation.
export function writtenKey(s:string){
 return s.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'")
  .replace(/(?<!\d)[.,]|[.,](?!\d)|[!?;:،؟؛]/g,' ')
  .trim().replace(/\s+/g,' ');
}
const tokens=(s:string)=>[...s.matchAll(/[a-z0-9]+(?:['’\-][a-z0-9]+)*/gi)].map(m=>({text:m[0],start:m.index!,end:m.index!+m[0].length}));
const stop=new Set('a an the i you he she it we they me him her us them my your his its our their am is are was were be been being have has had do does did to of in on at for from with by and or but as if than that this these those not no can could will would should must may might please very then here there'.split(' '));
const irregular:Record<string,string[]>={find:['found'],send:['sent'],receive:['received'],write:['wrote','written'],read:['read'],take:['took','taken'],go:['went','gone'],make:['made'],get:['got','gotten'],leave:['left'],keep:['kept'],give:['gave','given'],meet:['met'],buy:['bought'],think:['thought'],know:['knew','known'],run:['ran','running'],see:['saw','seen'],bring:['brought'],tell:['told'],hold:['held'],pay:['paid'],say:['said']};
export function targetForms(word:string,type:string){
 const w=writtenKey(word);const out=new Set([w]);
 if(!/^[a-z]+$/.test(w))return out;
 const endingY=/[^aeiou]y$/.test(w),sibilant=/(s|x|z|ch|sh|o)$/.test(w);
 if(/^(noun|verb)/i.test(type)){out.add(endingY?w.slice(0,-1)+'ies':w+(sibilant?'es':'s'));}
 if(/^verb/i.test(type)){
  out.add(endingY?w.slice(0,-1)+'ied':w+(w.endsWith('e')?'d':'ed'));
  out.add((w.endsWith('ie')?w.slice(0,-2)+'y':w.endsWith('e')&&!w.endsWith('ee')?w.slice(0,-1):w)+'ing');
  for(const f of irregular[w]??[])out.add(f);
 }
 return out;
}
export function makeBlank(target:Target,rng:Random=Math.random){
 const phrase=tokens(target.english).map(x=>writtenKey(x.text));
 const forms=targetForms(target.english,target.wordType);
 const exact:{example:Example;start:number;end:number}[]=[],fallback:typeof exact=[];
 for(const example of target.examples){
  const words=tokens(example.en);if(words.length<2)continue;
  for(let i=0;i<words.length;i++){
   const w=words[i],key=writtenKey(w.text);
   if(phrase.length>1&&phrase.length<words.length&&phrase.every((v,j)=>writtenKey(words[i+j]?.text??'')===v))exact.push({example,start:w.start,end:words[i+phrase.length-1].end});
   else if(phrase.length===1&&forms.has(key))exact.push({example,start:w.start,end:w.end});
   if(key.length>=3&&!stop.has(key))fallback.push({example,start:w.start,end:w.end});
  }
 }
 const pool=exact.length?exact:fallback;if(!pool.length)return;
 const pick=pool[Math.floor(rng()*pool.length)],{example,start,end}=pick;
 return {prompt:example.en.slice(0,start)+'____'+example.en.slice(end),answer:example.en.slice(start,end),hint:example.ar,blankFocus:exact.length?'target' as const:'context' as const};
}
export function scrambledWords(sentence:string,rng:Random=Math.random){
 const words=sentence.trim().split(/\s+/),out=shuffle(words,rng);
 // A shuffle may leave the sentence unchanged. Swap two nonidentical tokens.
 if(writtenKey(out.join(' '))===writtenKey(sentence)){
  const j=out.findIndex(w=>writtenKey(w)!==writtenKey(out[0]));if(j<0)return undefined;
  [out[0],out[j]]=[out[j],out[0]];
 }
 return out;
}
export type WordDifference={kind:'match'|'missing'|'extra'|'replace';expected?:string;actual?:string};
export function compareWords(expected:string,actual:string):WordDifference[]{
 // Bounded by the exercise input limit. No speech or text is sent off-device.
 const a=writtenKey(expected).split(' ').filter(Boolean).slice(0,100),b=writtenKey(actual).split(' ').filter(Boolean).slice(0,100);
 const dp=Array.from({length:a.length+1},()=>Array<number>(b.length+1).fill(0));
 for(let i=0;i<=a.length;i++)dp[i][0]=i;for(let j=0;j<=b.length;j++)dp[0][j]=j;
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+Number(a[i-1]!==b[j-1]));
 const out:WordDifference[]=[];let i=a.length,j=b.length;
 while(i||j){
  if(i&&j&&a[i-1]===b[j-1]){out.push({kind:'match',expected:a[--i],actual:b[--j]});continue;}
  if(i&&j&&dp[i][j]===dp[i-1][j-1]+1){out.push({kind:'replace',expected:a[--i],actual:b[--j]});continue;}
  if(i&&dp[i][j]===dp[i-1][j]+1){out.push({kind:'missing',expected:a[--i]});continue;}
  out.push({kind:'extra',actual:b[--j]});
 }
 return out.reverse();
}
