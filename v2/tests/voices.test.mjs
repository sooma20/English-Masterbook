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
