import test from 'node:test';
import assert from 'node:assert/strict';
import {navigation,activeNav,learningGroups,desktopNavigationParent,titles,normalizeRoute,routeHash,parseRoute} from '../src/design/navigation.ts';
test('all main destinations are unique and selected correctly',()=>{assert.equal(navigation.length,5);assert.equal(new Set(navigation.map(n=>n[0])).size,5);for(const [id,ar,en] of navigation){assert.equal(activeNav(id),id);assert.ok(ar&&en);}});
test('nested pages highlight their parent destination',()=>{assert.equal(activeNav('path'),'learn');assert.equal(activeNav('lesson'),'learn');assert.equal(activeNav('exercise'),'learn');assert.equal(activeNav('backup'),undefined);assert.equal(activeNav('settings'),undefined);});
test('all routes have bilingual page titles and valid navigation parents',()=>{assert.equal(Object.keys(titles).length,20);for(const [id,pair] of Object.entries(titles)){assert.equal(pair.length,2);assert.ok(pair.every(s=>s.trim()));assert.ok(['settings','backup'].includes(id)?activeNav(id)===undefined:navigation.some(n=>n[0]===activeNav(id)));}});

test('direct lesson links infer correct path and round-trip',()=>{const route=normalizeRoute('lesson','','verbs-0-1');assert.equal(route.scope,'الأفعال');assert.deepEqual(parseRoute(routeHash(route)),route);assert.equal(parseRoute('#/lesson?lesson=unknown').tab,'home');});
test('search and favorites highlight the learning hub',()=>{for(const tab of ['search','favorites']){assert.equal(activeNav(tab),'learn');assert.equal(parseRoute('#/'+tab).tab,tab);}});
test('invalid routes safely fall back without creating invalid lessons',()=>{for(const h of ['#/unknown','#/path','#/lesson','#/exercise?lesson=bad'])assert.equal(parseRoute(h).tab,'home');assert.equal(parseRoute('#/review').tab,'review');});

test('five bilingual skill groups cover every learning destination and keep direct listening route',()=>{
 assert.equal(learningGroups.length,5);assert.equal(new Set(learningGroups.map(g=>g.id)).size,5);
 const items=learningGroups.flatMap(g=>g.items);assert.equal(items.length,10);
 const base=items.filter(x=>!x.mode).map(x=>x.tab);
 assert.equal(new Set(base).size,9);assert.deepEqual([...base].sort(),['library','favorites','grammar','reading','conversations','assistant','exercise','quiz','placement'].sort());
 for(const g of learningGroups){assert.ok(g.ar&&g.en);for(const x of g.items){const route=normalizeRoute(x.tab,'','',x.mode);assert.equal(route.tab,x.tab);assert.deepEqual(parseRoute(routeHash(route)),route);assert.equal(activeNav(x.tab),'learn');assert.equal(desktopNavigationParent(x.tab),'learn');}}
 assert.equal(parseRoute('#/exercise?mode=listening').mode,'listening');assert.equal(desktopNavigationParent('backup'),'settings');assert.equal(desktopNavigationParent('settings'),'settings');
});

test('speaking deep links accept only known conversation identifiers and highlight Learn',()=>{const route=normalizeRoute('speaking','','coffee');assert.equal(route.lessonId,'coffee');assert.equal(activeNav('speaking'),'learn');assert.deepEqual(parseRoute(routeHash(route)),route);assert.equal(parseRoute('#/speaking?lesson=unknown').lessonId,'');});

test('targeted exercise routes preserve entry zero, require a valid mode and lesson membership and never broaden invalid targets',()=>{
 const route=normalizeRoute('exercise','','verbs-0-1','translation',undefined,0);
 assert.deepEqual(route,{tab:'exercise',scope:'الأفعال',lessonId:'verbs-0-1',mode:'translation',entryId:0});
 assert.deepEqual(parseRoute(routeHash(route)),route);
 assert.deepEqual(parseRoute('#/exercise?lesson=verbs-0-1&mode=translation'),normalizeRoute('exercise','','verbs-0-1','translation'));
 for(const h of ['#/exercise?lesson=verbs-0-1&mode=translation&entry=6','#/exercise?mode=translation&entry=0','#/exercise?lesson=verbs-0-1&entry=0','#/exercise?lesson=verbs-0-1&mode=bad&entry=0','#/exercise?lesson=verbs-0-1&mode=translation&entry=','#/exercise?lesson=verbs-0-1&mode=translation&entry=00','#/exercise?lesson=verbs-0-1&mode=translation&entry=-1','#/review?entry=0'])assert.equal(parseRoute(h).tab,'home',h);
});
