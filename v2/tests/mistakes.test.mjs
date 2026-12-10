import test from 'node:test';
import assert from 'node:assert/strict';
import {mistakeSummary} from '../src/mistakes/summary.ts';
import {emptyPlacement} from '../src/placement/engine.ts';
const now=Date.now(),day=86400000,empty=()=>({study:[],reviews:[],attempts:[],grammar:{},conversations:{},placement:emptyPlacement(),due:[]});
const attempt=(id,mode,at,correct)=>({id,mode,at,correct,lessonId:''});
test('mistakes group actual outcomes per word and mode without treating latest correct as mastery',()=>{
 const e=empty();e.attempts=[attempt(0,'translation',now-100,false),attempt(0,'translation',now-50,true),attempt(0,'choice',now-20,false),attempt(1,'choice',now-10*day,false),attempt(2,'choice',now+1,false),attempt(3,'choice',now,true),attempt(999,'choice',now,false)];
 const before=JSON.stringify(e),s=mistakeSummary(e,now,7);assert.equal(s.rows.length,2);assert.equal(s.wrong,2);assert.equal(s.latestWrong,1);assert.equal(s.rows[0].mode,'choice');assert.equal(s.rows[1].latestCorrect,true);assert.equal(s.rows[1].attempts,2);assert.equal(s.rows[1].lesson,'verbs-0-1');assert.equal(mistakeSummary(e,now,30).wrong,3);assert.equal(JSON.stringify(e),before);
});
test('mistake summary does not invent missing history or count future skill evidence',()=>{
 const e=empty();assert.deepEqual(mistakeSummary(e,now,7),{rows:[],skillRows:[],wrong:0,latestWrong:0});
 e.skillPractice=[{skill:'reading',correct:false,at:now},{skill:'reading',correct:true,at:now},{skill:'reading',correct:false,at:now+1}];
 assert.deepEqual(mistakeSummary(e,now,7).skillRows,[{skill:'reading',attempts:2,wrong:1}]);
});

test('latest captured details stay separate from latest result and never invent legacy answers',()=>{
 const e=empty();const d={schema:1,prompt:'يفحص',input:'wrong',model:'Check'};
 e.attempts=[{...attempt(0,'translation',now-200,false),detail:d},attempt(0,'translation',now-100,false),attempt(0,'translation',now,true),attempt(1,'choice',now,false)];
 const s=mistakeSummary(e,now,7);const row=s.rows.find(g=>g.id===0);assert.equal(row.latestCorrect,true);assert.deepEqual(row.lastDetail,d);assert.equal(row.detailAt,now-200);assert.equal(s.rows.find(g=>g.id===1).lastDetail,undefined);
});
