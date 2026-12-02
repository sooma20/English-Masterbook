import test from 'node:test';
import assert from 'node:assert/strict';
import {appendCard,cardsFrom} from '../src/review.ts';
import {changeGrammar,validGrammar} from '../src/grammar/progress.ts';
import {changeConversation,validConversations} from '../src/conversations/progress.ts';
import {emptyPlacement,changePlacement,nextQuestion} from '../src/placement/engine.ts';
import {emptyActivity,projectActivity} from '../src/integration/activity.ts';
import {emptyAssistant} from '../src/assistant/engine.ts';
import {emptyLearningPlan} from '../src/learning-plan/engine.ts';
const now=Date.now(),yesterday=now-86400000;
const evidence=()=>({study:[],reviews:[],attempts:[],grammar:{},conversations:{},placement:emptyPlacement(),due:[]});
test('incremental FSRS matches full replay over 1000 ordered events',()=>{const log=Array.from({length:1000},(_,i)=>({id:i%50,at:yesterday+i*1000,grade:1+i%4}));let cards=new Map();for(const e of log)cards=appendCard(cards,e);assert.deepEqual(cards,cardsFrom(log));});
test('grammar and conversation record actual answer dates and preserve legacy unknown dates',()=>{let g=changeGrammar({},'be',{type:'study'},yesterday);g=changeGrammar(g,'be',{type:'answer',index:0,choice:0},yesterday);delete g.be.answeredAt;g=changeGrammar(g,'be',{type:'answer',index:1,choice:0},now);assert.deepEqual(g.be.answeredAt,[null,now]);assert.ok(validGrammar(g));let c=changeConversation({},'coffee',{type:'study'},yesterday);c=changeConversation(c,'coffee',{type:'answer',mode:'role0',index:0,choice:0},now);assert.deepEqual(c.coffee.role0.answeredAt,[now]);assert.ok(validConversations(c));});
test('placement start does not invent an active day; answers retain their actual dates',()=>{const e=evidence();e.placement=changePlacement(e.placement,{type:'start',seed:1},yesterday);assert.equal(projectActivity(emptyActivity(),e,emptyAssistant(),emptyLearningPlan(),now).events.length,0);const q=nextQuestion(e.placement.session);e.placement=changePlacement(e.placement,{type:'answer',id:q.id,choice:q.answer,expected:0},now);const a=projectActivity(emptyActivity(),e,emptyAssistant(),emptyLearningPlan(),now);assert.equal(a.events.length,1);assert.deepEqual(e.placement.session.answeredAt,[now]);});

test('earned lesson persists after subsequent wrong practice lowers current mastery',async()=>{const {units}=await import('../src/curriculum/catalog.ts'),{rememberLessons}=await import('../src/integration/activity.ts'),l=units[0].lessons[0],e=evidence();e.study=l.entryIds.map(id=>({id,at:now}));e.attempts=l.entryIds.map(id=>({id,at:now,mode:'choice',correct:true,lessonId:l.id}));const a=rememberLessons(emptyActivity(),e,now);assert.ok(a.completedLessons.includes(l.id));e.attempts.push(...Array.from({length:100},()=>({id:l.entryIds[0],at:now,mode:'choice',correct:false,lessonId:l.id})));assert.deepEqual(rememberLessons(a,e,now).completedLessons,a.completedLessons);});
