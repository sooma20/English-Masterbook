import test from 'node:test';
import assert from 'node:assert/strict';
import {validVoicePreference,deviceVoiceKey} from '../src/audio/voices.ts';
test('voice preferences remain bounded and retain the historical storage key',()=>{
 assert.equal(deviceVoiceKey,'em-device-voice-v1');
 assert.ok(validVoicePreference('em-kokoro:af_heart'));
 assert.ok(validVoicePreference(''));
 assert.equal(validVoicePreference(null),false);
 assert.equal(validVoicePreference('x'.repeat(513)),false);
});

import {voiceForAccent} from '../src/audio/kokoroCatalog.ts';
test('accent switch preserves voice gender and respects existing saved voices',()=>{
 assert.equal(voiceForAccent('em-kokoro:am_michael','en-US','en-GB'),'em-kokoro:bm_george');
 assert.equal(voiceForAccent('em-kokoro:bm_george','en-US','en-US'),'em-kokoro:am_michael');
 assert.equal(voiceForAccent('em-kokoro:af_heart','en-GB','en-GB'),'em-kokoro:bf_emma');
 assert.equal(voiceForAccent('em-kokoro:bf_emma','en-US','en-US'),'em-kokoro:af_heart');
 assert.equal(voiceForAccent('','en-GB','en-US'),'em-kokoro:af_heart');
 assert.equal(voiceForAccent('legacy','en-US','en-GB'),'em-kokoro:bf_emma');
});
