import test from 'node:test';
import assert from 'node:assert/strict';
import {kokoroVoices,kokoroURI,kokoroVoice,isKokoroURI} from '../src/audio/kokoroCatalog.ts';
import {pronunciationOptions,effectivePronunciation} from '../src/audio/pronunciationOptions.ts';
test('four distinct American and British Kokoro identities replace device and Azure voices',()=>{
 const old=[{voiceURI:'device',name:'Device',lang:'en-US',localService:true,default:true}];
 const result=pronunciationOptions(old,'device','en-US',true);
 assert.deepEqual(result.map(x=>x.voice.voiceURI),['em-kokoro:af_heart','em-kokoro:am_michael','em-kokoro:bf_emma','em-kokoro:bm_george']);
 assert.equal(new Set(kokoroVoices.map(v=>v.id)).size,4);
 assert.deepEqual(result.map(v=>v.locale),['en-US','en-US','en-GB','en-GB']);
 assert.equal(effectivePronunciation(old,'em-neural:us-1','en-GB',true).voiceURI,'em-kokoro:bf_emma');
});
test('legacy URI migration selects accent default; exact Kokoro IDs remain stable',()=>{
 assert.equal(kokoroVoice('device','en-US'),'af_heart');
 assert.equal(kokoroVoice('em-neural:gb-1','en-GB'),'bf_emma');
 assert.equal(kokoroVoice(kokoroURI('bm_george'),'en-US'),'bm_george');
 assert.equal(isKokoroURI('em-neural:us-1'),false);
});
