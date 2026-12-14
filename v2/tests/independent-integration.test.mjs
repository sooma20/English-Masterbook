import test from 'node:test';
import assert from 'node:assert/strict';
import {independentReading,independentListening,independentWriting} from '../src/skills/independent-content.ts';
import {independentCatalog,independentRouteId,independentFromRoute} from '../src/skills/catalog.ts';
import {normalizeRoute,parseRoute,routeHash} from '../src/design/navigation.ts';
import {searchLearning,visibleKind} from '../src/design/global-search.ts';
import {independentEvidence} from '../src/skills/progress.ts';
import {emptyLearningPlan,createDailyPlan,taskRoute,taskProgress,validLearningPlan,ensureDay} from '../src/learning-plan/engine.ts';
import {emptyPlacement} from '../src/placement/engine.ts';
import {parseBackup} from '../src/backup.ts';
test('every independent activity has exact bilingual metadata and a searchable validated route',()=>{
 const all=[...independentReading,...independentListening,...independentWriting];
 assert.deepEqual(independentCatalog,all.map(x=>({id:x.id,level:x.level,en:x.en,ar:x.ar,skill:x.skill??'writing'})));
 for(const q of all){const id=independentRouteId(q.id),r=normalizeRoute('assistant','',id);assert.equal(r.lessonId,id);assert.deepEqual(parseRoute(routeHash(r)),r);assert.equal(independentFromRoute(id).id,q.id);for(const query of [q.en,q.ar])assert.ok(searchLearning(query).some(h=>h.kind==='independent'&&h.id===id));}
 assert.equal(normalizeRoute('assistant','','skills-practice:unknown').lessonId,'');assert.ok(visibleKind('independent','independent'));assert.equal(visibleKind('templates','independent'),false);
});
test('direct weak comprehension evidence creates an exact daily task, preserving older plans and validating backups',()=>{
 const now=Date.now(),preferences={...emptyLearningPlan().preferences,minutes:10,level:'B1'};
 for(const items of [independentReading,independentListening]){
  const attempts=items.slice(0,4).map(q=>({id:q.id,choice:(q.answer+1)%3,at:now-1000}));
  const e={study:[],reviews:[],attempts:[],grammar:{},conversations:{},placement:emptyPlacement(),due:[],independent:attempts,skillPractice:independentEvidence(attempts,now)};
  const d=createDailyPlan(preferences,e,now),t=d.tasks.find(t=>t.kind==='independent');
  assert.ok(t);assert.equal(d.weak,items[0].skill);const q=items.find(q=>q.id===t.id);assert.equal(q.level,'B1');
  assert.equal(taskProgress(t,d,e,now).complete,false);
  e.independent=[...attempts,{id:q.id,choice:q.answer,at:d.from-1},{id:q.id,choice:(q.answer+1)%3,at:now}];
  assert.equal(taskProgress(t,d,e,now).complete,false);
  e.independent.push({id:q.id,choice:q.answer,at:now});assert.equal(taskProgress(t,d,e,now).complete,true);
  const state={enabled:true,preferences,days:[d]};assert.ok(validLearningPlan(state));assert.equal(ensureDay(state,e,now,true),state);
  assert.equal(taskRoute(t).id,independentRouteId(q.id));assert.deepEqual(parseBackup({format:'english-masterbook',schema:1,createdAt:new Date(now).toISOString(),data:{'em-learning-plan-v1':state}}).data['em-learning-plan-v1'],state);
 }
});
