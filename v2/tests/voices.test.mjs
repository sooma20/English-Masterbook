import test from 'node:test';
import assert from 'node:assert/strict';
import {recommendedVoices,resolveVoice,localEnglishVoices,validVoicePreference,remoteEnglishVoices,hybridVoiceOptions,resolveHybridVoice} from '../src/audio/voices.ts';
const voice=(id,lang='en-US',name=id,localService=true,def=false)=>({voiceURI:id,name,lang,localService,default:def});
const voices=[voice('us-1','en-US','Samantha'),voice('us-2','en-US','Ava Enhanced'),voice('us-3','en-US','Alex'),voice('gb-1','en-GB','Daniel Enhanced'),voice('gb-2','en-GB','Kate Premium'),voice('remote','en-US','Remote Neural',false),voice('ar','ar-SA','Arabic'),voice('us-2','en-US','Ava Enhanced')];
test('four distinct local voices prefer enhanced US and GB choices',()=>{const result=recommendedVoices(voices);assert.equal(result.length,4);assert.equal(new Set(result.map(v=>v.voiceURI)).size,4);assert.deepEqual(result.map(v=>v.voiceURI),['us-2','us-3','gb-1','gb-2']);assert.ok(result.every(v=>v.localService));});
test('never invent a fourth voice or use remote voices when fewer local voices exist',()=>{assert.deepEqual(recommendedVoices([voice('one'),voice('one'),voice('remote','en-US','Remote',false)]).map(v=>v.voiceURI),['one']);assert.equal(localEnglishVoices([voice('fr','fr-FR'),voice('remote','en-US','Remote',false)]).length,0);});
test('saved selection survives ordering and is used irrespective of fallback accent',()=>{assert.ok(recommendedVoices(voices,'us-1').some(v=>v.voiceURI==='us-1'));assert.equal(resolveVoice(voices,'gb-2','en-US').voiceURI,'gb-2');assert.equal(resolveVoice(voices,'missing','en-GB').voiceURI,'gb-1');assert.equal(resolveVoice([],'missing','en-GB'),undefined);});
test('selection identifiers are bounded and malformed preferences rejected',()=>{assert.ok(validVoicePreference('com.apple.voice'));assert.ok(validVoicePreference(''));assert.equal(validVoicePreference(null),false);assert.equal(validVoicePreference('x'.repeat(513)),false);});

const remote=[voice('r-us-1','en-US','US Natural',false),voice('r-us-2','en-US','US Second',false),voice('r-gb','en-GB','UK Neural',false),voice('r-gb','en-GB','UK Neural',false),voice('fr-remote','fr-FR','French',false)];
test('hybrid catalogue exposes one confirmed local and three distinct remote voices in both accents',()=>{const all=[...voices.filter(v=>v.localService),...remote];const result=hybridVoiceOptions(all,'','en-GB',true);assert.equal(result.length,4);assert.deepEqual(result.map(s=>s.online),[false,true,true,true]);assert.ok(result.every(s=>s.available));assert.equal(result[0].voice.voiceURI,'gb-1');assert.equal(result[1].voice.voiceURI,'r-us-1');assert.equal(result[2].voice.voiceURI,'r-gb');assert.equal(result[3].voice.voiceURI,'r-us-2');assert.equal(remoteEnglishVoices(remote).length,3);assert.ok(result.slice(1).every(s=>s.voice.localService===false));});
test('offline and missing browser voices are never represented as available remote voices',()=>{const all=[...voices.filter(v=>v.localService),...remote];assert.deepEqual(hybridVoiceOptions(all,'r-gb','en-US',false).map(s=>s.available),[true,false,false,false]);assert.deepEqual(hybridVoiceOptions([],'','en-GB',true).map(s=>s.available),[false,false,false,false]);assert.equal(hybridVoiceOptions([remote[2],voice('r-gb-2','en-GB','Another British',false)],'','en-US',true)[3].locale,'en-GB');});
test('selected remote is used only online, offline fallback is local, preview never substitutes a remote sample',()=>{const all=[...voices.filter(v=>v.localService),...remote];assert.equal(resolveHybridVoice(all,'r-gb','en-US',true).voiceURI,'r-gb');assert.equal(resolveHybridVoice(all,'r-gb','en-US',false).voiceURI,'us-2');assert.equal(resolveHybridVoice(all,'r-gb','en-US',false,true),undefined);assert.equal(resolveHybridVoice(all,'missing','en-GB',true,true),undefined);assert.equal(resolveHybridVoice(remote,'r-gb','en-US',false),undefined);assert.equal(resolveHybridVoice(all,'gb-2','en-US',true,true).voiceURI,'gb-2');assert.equal(resolveHybridVoice(all,'','en-US',true).voiceURI,'us-2');});

test('visible online slot names remain stable across selection and saved voices outside the recommended set remain available',()=>{
 const all=[...remote,voice('r-us-3','en-US','Third US',false),voice('r-gb-2','en-GB','Second British',false)];
 const prior=hybridVoiceOptions(all,'','en-US',true);
 const ids=prior.map(s=>s.voice?.voiceURI);
 assert.equal(new Set(ids.slice(1)).size,3);
 // All actually displayed choices must stay in the same slots, irrespective of name sorting.
 for(const slot of prior.filter(s=>s.online&&s.available)){
  assert.deepEqual(hybridVoiceOptions(all,slot.voice.voiceURI,'en-US',true).map(s=>s.voice?.voiceURI),ids);
 }
 // Explicitly verify selected voices not initially displayed are recovered without duplication.
 for(const candidate of remoteEnglishVoices(all).filter(v=>!ids.includes(v.voiceURI))){
  const slots=hybridVoiceOptions(all,candidate.voiceURI,'en-US',true);
  assert.ok(slots.some(s=>s.voice?.voiceURI===candidate.voiceURI&&s.available));
  assert.equal(new Set(slots.slice(1).map(s=>s.voice?.voiceURI)).size,3);
  assert.equal(slots[1].locale,'en-US');assert.equal(slots[2].locale,'en-GB');
 }
});
