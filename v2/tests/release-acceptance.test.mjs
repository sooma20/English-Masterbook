import test from 'node:test';
import assert from 'node:assert/strict';
import {DataStore,transactionKey} from '../src/storage.ts';
import {changeGrammar} from '../src/grammar/progress.ts';
import {changeConversation} from '../src/conversations/progress.ts';
import {emptyPlacement,changePlacement,nextQuestion} from '../src/placement/engine.ts';
import {emptyLearningPlan,ensureDay} from '../src/learning-plan/engine.ts';
import {emptyAssistant,startQuiz,submitQuiz} from '../src/assistant/engine.ts';
import {emptyActivity,projectActivity,addReading} from '../src/integration/activity.ts';
import {parseBackup} from '../src/backup.ts';
import {Rating} from '../src/review.ts';
const make=(initial={})=>{const m=new Map(Object.entries(initial));return {m,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
function fixtures(at){
 const grammar=changeGrammar({},'be',{type:'study'},at),conversations=changeConversation({},'coffee',{type:'study'},at);
 let placement=changePlacement(emptyPlacement(),{type:'start',seed:42},at);const q=nextQuestion(placement.session);placement=changePlacement(placement,{type:'answer',id:q.id,choice:q.answer,expected:0},at);
 const study=[{id:0,at}],reviews=[{id:0,at,grade:Rating.Good}],attempts=[{id:0,at,mode:'choice',correct:true,lessonId:''}];
 const evidence={study,reviews,attempts,grammar,conversations,placement,due:[]};
 const plan=ensureDay({...emptyLearningPlan(),enabled:true},evidence,at,true);
 let assistant=startQuiz(emptyAssistant(),evidence,plan.preferences,at);assistant=submitQuiz(assistant,assistant.quiz.ids[0],0,0,at);
 const activity=projectActivity(addReading(emptyActivity(),{id:'coffee',choice:0,at},'Asia/Riyadh'),evidence,assistant,plan,at,'Asia/Riyadh');
 return {'em-study-v1':study,'em-reviews-v1':reviews,'em-exercises-v1':attempts,'em-grammar-v1':grammar,'em-conversations-v1':conversations,'em-placement-v1':placement,'em-learning-plan-v1':plan,'em-assistant-v1':assistant,'em-learning-activity-v1':activity,'em-calendar-zone-v1':'Asia/Riyadh'};
}
test('all learning models retain backup and raw storage under actual Date.now shifts of plus/minus 48h',()=>{
 const at=Date.UTC(2026,10,1,5,30),originalNow=Date.now;
 try{
  Date.now=()=>at;const data=fixtures(at),raw=Object.fromEntries(Object.entries(data).map(([k,v])=>[k,JSON.stringify(v)])),s=make(raw);
  const backup=new DataStore(s,true).export();assert.deepEqual(backup.data,data);
  for(const offset of [-172800000,0,172800000]){
   Date.now=()=>at+offset;const d=new DataStore(s,true);assert.deepEqual(d.invalidKeys,[]);assert.deepEqual(d.export().data,data);assert.deepEqual(parseBackup(backup).data,data);
   const restored=new DataStore(make(),true);restored.restore(backup);assert.deepEqual(restored.export().data,data);assert.deepEqual(Object.fromEntries(s.m),raw);
  }
 }finally{Date.now=originalNow;}
});
test('every learning source and activity pair rolls back at journal, source, activity and journal removal failure points',()=>{
 const at=Date.now(),data=fixtures(at),activity=data['em-learning-activity-v1'];
 for(const [key,value] of Object.entries(data).filter(([k])=>k!=='em-learning-activity-v1'&&k!=='em-calendar-zone-v1')){
  for(const point of [transactionKey,key,'em-learning-activity-v1','remove-journal']){
   const s=make({other:'keep'}),d=new DataStore(s,true),set=s.setItem,remove=s.removeItem;let failed=false;
   s.setItem=(k,v)=>{if(!failed&&k===point){failed=true;throw Error('full');}set(k,v);};
   s.removeItem=k=>{if(!failed&&k===transactionKey&&point==='remove-journal'){failed=true;throw Error('full');}remove(k);};
   assert.throws(()=>d.writeBatch({[key]:value,'em-learning-activity-v1':activity}),key+' '+point);assert.ok(failed);
   const recovered=new DataStore(s,true);assert.equal(recovered.read(key,null),null);assert.equal(recovered.read('em-learning-activity-v1',null),null);assert.equal(s.getItem(transactionKey),null);assert.equal(s.getItem('other'),'keep');
   recovered.writeBatch({[key]:value,'em-learning-activity-v1':activity});assert.deepEqual(recovered.read(key,null),value);assert.deepEqual(recovered.read('em-learning-activity-v1',null),activity);
  }
 }
});
