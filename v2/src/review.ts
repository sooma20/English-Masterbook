import {MAX_STORED_TIME,rewardDay} from './calendar.ts';
import {createEmptyCard,fsrs,Rating,type Card,type Grade} from 'ts-fsrs';
export {Rating};
export type ReviewEvent={id:number;at:number;grade:Grade};
export type LegacyEvent={id:number;day:string;correct:boolean;kind:'card'|'quiz'};
const scheduler=fsrs();
export function validReviews(raw:unknown):ReviewEvent[]{
 if(!Array.isArray(raw))return [];
 return raw.filter((x):x is ReviewEvent=>!!x&&Number.isInteger(x.id)&&x.id>=0&&Number.isFinite(x.at)&&x.at>=0&&x.at<=MAX_STORED_TIME&&[1,2,3,4].includes(x.grade)).sort((a,b)=>a.at-b.at);
}
export function cardsFrom(log:ReviewEvent[],now=Infinity):Map<number,Card>{
 const cards=new Map<number,Card>();
 for(const e of log){if(e.at>now)continue;const nowDate=new Date(e.at);const card=cards.get(e.id)??createEmptyCard(nowDate);if(!card)throw new Error('FSRS failed to initialize a review card');cards.set(e.id,scheduler.next(card,nowDate,e.grade).card)}
 return cards;
}
export function appendCard(cards:Map<number,Card>,event:ReviewEvent){const next=new Map(cards),date=new Date(event.at);const card=next.get(event.id)??createEmptyCard(date);next.set(event.id,scheduler.next(card,date,event.grade).card);return next;}
export function queue(ids:number[],cards:Map<number,Card>,now:number,newLimit=10){
 ids=[...new Set(ids)];
 const due=ids.filter(id=>cards.has(id)&&cards.get(id)!.due.getTime()<=now).sort((a,b)=>cards.get(a)!.due.getTime()-cards.get(b)!.due.getTime());
 const fresh=ids.filter(id=>!cards.has(id)).slice(0,Math.max(0,newLimit));
 return {due,fresh,all:[...due,...fresh]};
}
export function localDay(d:Date=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function streak(days:string[],now=new Date()){
 const set=new Set(days),d=new Date(now);let n=0;if(!set.has(localDay(d)))d.setDate(d.getDate()-1);
 while(set.has(localDay(d))){n++;d.setDate(d.getDate()-1)}return n;
}
export function metrics(legacy:LegacyEvent[],reviews:ReviewEvent[],now=new Date(),zone?:string){
 const keys=new Set<string>(),today=new Set<number>(),days=new Set<string>();let xp=0,correct=0,total=0;
 for(const e of legacy){if(e.day>rewardDay(now,zone))continue;days.add(e.day);if(e.day===localDay(now))today.add(e.id);if(e.kind==='quiz'){total++;if(e.correct)correct++}
 const k=[e.id,e.day,e.kind].join(':');if(e.correct&&!keys.has(k)){keys.add(k);xp+=e.kind==='quiz'?10:5}}
 for(const e of reviews){if(e.at>now.getTime())continue;const day=localDay(new Date(e.at));days.add(day);if(day===localDay(now))today.add(e.id);const k=[e.id,rewardDay(new Date(e.at),zone),'card'].join(':');if(e.grade!==Rating.Again&&!keys.has(k)){keys.add(k);xp+=5}}
 return {xp,accuracy:total?Math.round(100*correct/total):null,today:today.size,streak:streak([...days],now)};
}
export function level(card:Card|undefined){if(!card)return 'new';if(card.reps>=3&&card.stability>=21)return 'established';return 'learning'}
