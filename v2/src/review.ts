import {MAX_STORED_TIME,rewardDay,shiftDay} from './calendar.ts';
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
export function appendCard(cards:Map<number,Card>,event:ReviewEvent){const next=new Map(cards),date=new Date(event.at);const card=next.get(event.id)??createEmptyCard(date);if(!card)throw new Error('FSRS failed to initialize a review card');next.set(event.id,scheduler.next(card,date,event.grade).card);return next;}
export function queue(ids:number[],cards:Map<number,Card>,now:number,newLimit=10){
 ids=[...new Set(ids)];
 const due=ids.filter(id=>cards.has(id)&&cards.get(id)!.due.getTime()<=now).sort((a,b)=>cards.get(a)!.due.getTime()-cards.get(b)!.due.getTime());
 const fresh=ids.filter(id=>!cards.has(id)).slice(0,Math.max(0,newLimit));
 return {due,fresh,all:[...due,...fresh]};
}
// Only elapsed reviews consume the daily new-card allowance. Keep future events in storage.
export function newReviewsToday(log:readonly ReviewEvent[],now:number,zone?:string){
 const first=new Map<number,number>();
 for(const e of log){if(e.at>now)continue;const at=first.get(e.id);if(at===undefined||e.at<at)first.set(e.id,e.at);}
 const day=rewardDay(new Date(now),zone);
 let count=0;for(const at of first.values())if(rewardDay(new Date(at),zone)===day)count++;
 return count;
}
export function localDay(d:Date=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function streak(days:string[],now=new Date(),zone?:string){
 const set=new Set(days);let day=rewardDay(now,zone),n=0;if(!set.has(day))day=shiftDay(day,-1);
 while(set.has(day)){n++;day=shiftDay(day,-1)}return n;
}
export function metrics(legacy:LegacyEvent[],reviews:ReviewEvent[],now=new Date(),zone?:string){
 const keys=new Set<string>(),today=new Set<number>(),days=new Set<string>(),todayKey=rewardDay(now,zone),nowMs=now.getTime();let xp=0,correct=0,total=0;
 for(const e of legacy){if(e.day>todayKey)continue;days.add(e.day);if(e.day===todayKey)today.add(e.id);if(e.kind==='quiz'){total++;if(e.correct)correct++}
 const k=[e.id,e.day,e.kind].join(':');if(e.correct&&!keys.has(k)){keys.add(k);xp+=e.kind==='quiz'?10:5}}
 for(const e of reviews){if(e.at>nowMs)continue;const day=rewardDay(new Date(e.at),zone);days.add(day);if(day===todayKey)today.add(e.id);const k=[e.id,day,'card'].join(':');if(e.grade!==Rating.Again&&!keys.has(k)){keys.add(k);xp+=5}}
 return {xp,accuracy:total?Math.round(100*correct/total):null,today:today.size,streak:streak([...days],now,zone)};
}
export function level(card:Card|undefined){if(!card)return 'new';if(card.reps>=3&&card.stability>=21)return 'established';return 'learning'}
