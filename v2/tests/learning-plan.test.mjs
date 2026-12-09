import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyLearningPlan,validLearningPlan,validPreferences,createDailyPlan,ensureDay,dailyProgress,taskProgress,weeklyReport,nextWeek,taskRoute,profile,learningPlanKey} from '../src/learning-plan/engine.ts';
import {emptyPlacement,changePlacement,nextQuestion} from '../src/placement/engine.ts';
import {grammarById,grammarQuestions} from '../src/grammar/content.ts';
import {units} from '../src/curriculum/catalog.ts';
import {moduleSkillEvidence} from '../src/integration/evidence.ts';
import {changeGrammar,validGrammar} from '../src/grammar/progress.ts';
import {conversationById} from '../src/conversations/content.ts';
import {changeConversation,questionsFor,validConversations} from '../src/conversations/progress.ts';
import {normalizeRoute,activeNav,parseRoute,routeHash} from '../src/design/navigation.ts';
import {parseBackup,exportBackup,restoreBackup} from '../src/backup.ts';
const now=Date.now(),empty=()=>({study:[],reviews:[],attempts:[],grammar:{},conversations:{},placement:emptyPlacement(),due:[]});
const prefs=()=>emptyLearningPlan().preferences;
function finishPlacement(choose){let p=changePlacement(emptyPlacement(),{type:'start',seed:23},now);while(p.session){const q=nextQuestion(p.session);p=changePlacement(p,{type:'answer',id:q.id,choice:choose(q),expected:p.session.answers.length},now);}return p;}
function grammarFinish(id,at){let p=changeGrammar({},id,{type:'study'},at);for(const [i,q] of grammarById.get(id).questions.entries())p=changeGrammar(p,id,{type:'answer',index:i,choice:q.answer},at);return p;}
function conversationFinish(id,at){let p=changeConversation({},id,{type:'study'},at);for(const mode of ['role0','quiz'])for(const [index,q] of questionsFor(id,mode).entries())p=changeConversation(p,id,{type:'answer',mode,index,choice:q.answer},at);return p;}
function store(initial={}){const m=new Map(Object.entries(initial));return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};}
test('unassessed learners have a conservative starter plan and selectable duration, frequency and focus',()=>{const e=empty(),p=prefs();assert.equal(profile(p,e,now).level,'A1');assert.equal(profile(p,e,now).weak,null);for(const minutes of [10,15,20,25,30,45]){const d=createDailyPlan({...p,minutes},e,now);assert.equal(d.tasks.reduce((n,t)=>n+t.minutes,0),minutes);assert.ok(d.tasks.length<=Math.floor(minutes/5));assert.ok(validLearningPlan({enabled:true,preferences:p,days:[d]}));}assert.equal(validPreferences({...p,minutes:11}),false);assert.equal(validPreferences({...p,days:4}),false);});
test('placement and real practice adapt the level, priority and exact practice mode',()=>{const e=empty();e.placement=finishPlacement(q=>q.answer);assert.equal(profile(prefs(),e,now).level,'C1');e.attempts=Array.from({length:4},(_,i)=>({id:i,at:now,mode:'listening',correct:false,lessonId:''}));const p={...prefs(),minutes:10},d=createDailyPlan(p,e,now);assert.equal(d.weak,'listening');assert.equal(d.tasks[0].kind,'practice');assert.equal(d.tasks[0].mode,'listening');assert.equal(profile({...p,level:'A2'},e,now).level,'A2');});
test('daily assignments remain stable, are created only after activation and respect rest days',()=>{const e=empty(),s=emptyLearningPlan();assert.equal(ensureDay(s,e,now,true),s);const active={...s,enabled:true},first=ensureDay(active,e,now,true);assert.equal(first.days.length,1);const altered={...first,preferences:{...first.preferences,minutes:45}};assert.equal(ensureDay(altered,e,now,true),altered);const rest=new Date(now);while(rest.getDay()!==5)rest.setDate(rest.getDate()+1);assert.equal(ensureDay(active,e,rest.getTime()),active);assert.equal(ensureDay(active,e,rest.getTime(),true).days.length,1);for(const days of [3,5,7])assert.equal(nextWeek({...prefs(),days},now).filter(x=>x.scheduled).length,days);});
test('review and vocabulary count distinct assigned evidence within the day; practice requires exact mode and lesson',()=>{const e=empty();e.due=[0,1,1,2];const d=createDailyPlan(prefs(),e,now),review=d.tasks.find(t=>t.kind==='review'),vocab=d.tasks.find(t=>t.kind==='vocabulary'),practice=d.tasks.find(t=>t.kind==='practice');assert.ok(review&&vocab&&practice);assert.equal(dailyProgress(d,e,now).completed,0);e.reviews=[{id:review.ids[0],at:now,grade:3},{id:review.ids[0],at:now,grade:3},{id:review.ids[1],at:d.from-1,grade:3}];assert.equal(taskProgress(review,d,e,now).count,1);e.study=vocab.ids.map(id=>({id,at:now}));assert.ok(taskProgress(vocab,d,e,now).complete);e.attempts=[{id:practice.ids[0],mode:'dictation',at:now,correct:true,lessonId:practice.id}];assert.equal(taskProgress(practice,d,e,now).complete,false);e.attempts.push({id:practice.ids[0],mode:practice.mode,at:now,correct:true,lessonId:practice.id});assert.ok(taskProgress(practice,d,e,now).complete);});
test('grammar and conversation completion timestamps persist after retry and old records remain valid',()=>{const e=empty(),d=createDailyPlan(prefs(),e,now),g=d.tasks.find(t=>t.kind==='grammar'),c=d.tasks.find(t=>t.kind==='conversation');assert.ok(g&&c);e.grammar=grammarFinish(g.id,now);e.conversations=conversationFinish(c.id,now);assert.ok(validGrammar(e.grammar));assert.ok(validConversations(e.conversations));assert.equal(e.grammar[g.id].completedAt,now);assert.equal(e.conversations[c.id].completedAt,now);assert.ok(taskProgress(g,d,e,now).complete);assert.ok(taskProgress(c,d,e,now).complete);e.grammar=changeGrammar(e.grammar,g.id,{type:'retry'},now);e.conversations=changeConversation(e.conversations,c.id,{type:'retry',mode:'quiz'},now);assert.ok(taskProgress(g,d,e,now).complete&&taskProgress(c,d,e,now).complete);delete e.grammar[g.id].completedAt;delete e.conversations[c.id].completedAt;assert.ok(validGrammar(e.grammar)&&validConversations(e.conversations));assert.equal(taskProgress(g,d,e,now).complete,false);assert.equal(taskProgress(c,d,e,now).complete,false);const next=createDailyPlan(prefs(),e,now);assert.notEqual(next.tasks.find(t=>t.kind==='grammar')?.id,g.id);assert.notEqual(next.tasks.find(t=>t.kind==='conversation')?.id,c.id);});
test('weekly report counts only generated plans and labels estimated completed activity minutes',()=>{const e=empty(),s=ensureDay({...emptyLearningPlan(),enabled:true},e,now,true),d=s.days[0],v=d.tasks.find(t=>t.kind==='vocabulary');e.study=v.ids.map(id=>({id,at:now}));const report=weeklyReport(s,e,now);assert.equal(report.days.length,7);assert.equal(report.plannedDays,1);assert.equal(report.done,1);assert.equal(report.minutes,v.minutes);assert.equal(report.planned,d.tasks.length);});
test('all daily task recommendations open actual valid routes',()=>{const e=empty();e.due=[0,1,2];for(const level of ['A1','A2','B1','B2','C1'])for(const focus of ['balanced','daily','work']){const d=createDailyPlan({...prefs(),level,focus},e,now);for(const task of d.tasks){const x=taskRoute(task),r=normalizeRoute(x.tab,x.scope,x.id);assert.equal(r.tab,x.tab);assert.equal(r.lessonId,x.id);assert.deepEqual(parseRoute(routeHash(r)),r);}}assert.equal(activeNav('learning-plan'),'learning-plan');assert.equal(parseRoute('#/learning-plan').tab,'learning-plan');});
test('validated learning plans round-trip through backups and malformed plans cannot overwrite data',()=>{const p=ensureDay({...emptyLearningPlan(),enabled:true},empty(),now,true),a=store({[learningPlanKey]:JSON.stringify(p),'em-grammar-v1':'{}','em-conversations-v1':'{}','masterbook-known':'{"0":true}'}),b=store({other:'keep'});restoreBackup(b,exportBackup(a));assert.deepEqual(JSON.parse(b.getItem(learningPlanKey)),p);assert.equal(b.getItem('other'),'keep');const old={format:'english-masterbook',schema:1,createdAt:new Date(now).toISOString(),data:{'em-language':'ar'}};assert.doesNotThrow(()=>parseBackup(old));const broken=JSON.parse(JSON.stringify(p));broken.days[0].tasks[0].id='unknown';assert.equal(validLearningPlan(broken),false);assert.throws(()=>restoreBackup(b,{...old,data:{[learningPlanKey]:broken}}));assert.deepEqual(JSON.parse(b.getItem(learningPlanKey)),p);});

test('new daily vocabulary assignments prioritize unseen words within the selected lesson; future evidence is ignored',()=>{
 const e=empty(),yesterday=new Date(now);yesterday.setDate(yesterday.getDate()-1);
 const ids=units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds));
 e.study=ids.filter(id=>id!==4&&id!==5).map(id=>({id,at:yesterday.getTime()}));
 e.study.push({id:5,at:now+60000});
 e.reviews=[{id:4,at:yesterday.getTime(),grade:3}];
 const plan=createDailyPlan({...prefs(),level:'A1',minutes:25},e,now),v=plan.tasks.find(t=>t.kind==='vocabulary');
 assert.equal(v.id,'verbs-0-1');assert.deepEqual(v.ids,[5,0,1,2,3,4]);assert.equal(v.target,6);
 const state={...emptyLearningPlan(),enabled:true,days:[plan]};e.study.push({id:5,at:now});
 assert.equal(ensureDay(state,e,now,true),state);
 assert.ok(validLearningPlan(state));
});
test('module evidence uses historical editions and ignores missing or future timestamps',()=>{
 const old=grammarQuestions('be',1),current=grammarQuestions('present-simple',2),role=questionsFor('coffee','role0',1);
 const grammar={
  be:{studied:true,answers:[old[0].answer,(old[1].answer+1)%old[1].options.length,old[2].answer],bank:1,best:2,attempts:1,updatedAt:now+1,answeredAt:[now-1,null,now+1]},
  'present-simple':{studied:true,answers:[(current[0].answer+1)%current[0].options.length],bank:2,best:0,attempts:0,updatedAt:now,answeredAt:[now]}
 };
 const conversations={coffee:{studied:true,updatedAt:now,role0:{answers:[role[0].answer],bank:1,best:0,attempts:0,answeredAt:[now]},role1:{answers:[],best:0,attempts:0},quiz:{answers:[],best:0,attempts:0}}};
 assert.deepEqual(moduleSkillEvidence(grammar,conversations,now),[
  {skill:'grammar',correct:true,at:now-1,topicId:'be'},
  {skill:'grammar',correct:false,at:now,topicId:'present-simple'},
  {skill:'communication',correct:true,at:now}
 ]);
 const before=JSON.stringify({grammar,conversations});moduleSkillEvidence(grammar,conversations,now);assert.equal(JSON.stringify({grammar,conversations}),before);
});

test('new daily plans target repeated unresolved errors and retain exact saved scope',()=>{
 const e=empty(),p={...prefs(),level:'A1',minutes:25};
 const a={id:0,mode:'translation',at:now-1000,correct:false,lessonId:'verbs-0-1'};
 e.attempts=[a,{...a,at:now-500},{...a,id:1,at:now+100}];
 const plan=createDailyPlan(p,e,now),task=plan.tasks.find(t=>t.kind==='practice');
 assert.equal(task.id,'verbs-0-1');assert.deepEqual(task.ids,[0]);assert.equal(task.mode,'translation');
 const route=taskRoute(task,plan.day);assert.equal(route.entryId,0);
 const normalized=normalizeRoute(route.tab,route.scope,route.id,route.mode,route.reviewDay,route.entryId);
 assert.equal(normalized.entryId,0);assert.deepEqual(parseRoute(routeHash(normalized)),normalized);
 const state={...emptyLearningPlan(),enabled:true,preferences:p,days:[plan]};
 assert.ok(validLearningPlan(state));assert.equal(taskProgress(task,plan,e,now).complete,false);
 e.attempts.push({...a,id:1,at:now,correct:true});assert.equal(taskProgress(task,plan,e,now).complete,false);
 e.attempts.push({...a,mode:'choice',at:now,correct:true});assert.equal(taskProgress(task,plan,e,now).complete,false);
 e.attempts.push({...a,at:now,correct:true});assert.equal(taskProgress(task,plan,e,now).complete,true);
 assert.equal(ensureDay(state,e,now,true),state);
 const src=store({[learningPlanKey]:JSON.stringify(state)}),dst=store();restoreBackup(dst,exportBackup(src));assert.deepEqual(JSON.parse(dst.getItem(learningPlanKey)),state);
});
