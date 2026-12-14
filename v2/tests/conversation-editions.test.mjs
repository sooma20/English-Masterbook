import test from 'node:test';
import assert from 'node:assert/strict';
import {conversationsV1 as conversations} from '../src/conversations/content.ts';
import {dialogueLines,roleDistractorsV2} from '../src/conversations/role-bank.ts';
import {attemptBank,questionsFor,changeConversation,validConversations,conversationStats} from '../src/conversations/progress.ts';
import {optionKey} from '../src/exercises/distractors.ts';
// Editorial domain vocabulary: independently check each authored wrong reply.
const domain={
 coffee:/coffee|tea|cup|milk|water|cash|pay|order|riyal/i,
 'first-day':/name|meet|interview|office|department|reception|training/i,
 hotel:/reservation|room|booking|breakfast|parking|checkout|stay/i,
 'phone-support':/computer|keyboard|screen|power|software|monitor|network/i,
 'flight-change':/flight|booking|airport|seat|friday|saturday|thursday|ticket|fee/i,
 'remote-diagnosis':/workstation|connection|software|logs|network|adapter|password|hardware/i,
 refund:/refund|replacement|delivery|finance|customer service/i,
 'project-meeting':/deployment|project|installation|integration|account|blocker|timeline|training|coordination/i,
 'service-negotiation':/contract|rate|maintenance|visits|fee|proposal|cap|service/i,
 'incident-review':/outage|failure|workload|validation|rollout|rollback|deployment|reproduction|root cause|approval/i
};
test('edition 2 contains contextual alternatives for all 60 turns with exactly one model reply',()=>{
 assert.deepEqual(Object.keys(roleDistractorsV2).sort(),conversations.map(c=>c.id).sort());
 for(const c of conversations){
  const lines=dialogueLines(c.id);
  assert.equal(lines.length,6);
  for(const [i,l] of lines.entries()){
   const old=c.lines[i];
   assert.equal(l.en,old.en);assert.equal(l.answer,old.answer);assert.equal(l.speaker,old.speaker);
   assert.equal(l.options.length,3);assert.equal(new Set(l.options.map(optionKey)).size,3);
   assert.equal(l.options.filter(o=>optionKey(o)===optionKey(l.en)).length,1);
   assert.equal(l.options[l.answer],l.en);
   for(const [j,o] of l.options.entries())if(j!==l.answer)assert.match(o,domain[c.id],c.id+' turn '+i);
  }
  assert.deepEqual(dialogueLines(c.id,1),c.lines);
 }
});
test('legacy attempts resume the original edition while retries start edition 2 without losing best scores',()=>{
 const id='coffee',now=Date.now();
 let p=changeConversation({},id,{type:'study'},now);
 const first=questionsFor(id,'role0',1)[0];
 p=changeConversation(p,id,{type:'answer',mode:'role0',index:0,choice:(first.answer+1)%3},now);
 delete p[id].role0.bank; // a stored v1 attempt predating edition metadata
 assert.ok(validConversations(p));assert.equal(attemptBank(p[id].role0),1);
 for(let i=1;i<3;i++)p=changeConversation(p,id,{type:'answer',mode:'role0',index:i,choice:questionsFor(id,'role0',1)[i].answer},now);
 assert.equal(p[id].role0.bank,1);assert.equal(p[id].role0.best,2);
 const old=JSON.parse(JSON.stringify(p));
 p=changeConversation(p,id,{type:'retry',mode:'role0'},now);
 assert.equal(p[id].role0.bank,2);assert.equal(p[id].role0.best,old[id].role0.best);
 assert.equal(p[id].role0.attempts,old[id].role0.attempts);
 assert.ok(validConversations(p));assert.ok(!validConversations({...p,[id]:{...p[id],role0:{...p[id].role0,bank:99}}}));
 for(let i=0;i<3;i++)p=changeConversation(p,id,{type:'answer',mode:'role0',index:i,choice:questionsFor(id,'role0',2)[i].answer},now);
 assert.equal(p[id].role0.best,3);
 assert.equal(conversationStats(p).roles,1);
});
