import test from 'node:test';
import assert from 'node:assert/strict';
import {createMemoryAudioCache,createNeuralDriver,configureNeuralSpeech,neuralConfig,neuralSlot,neuralURI} from '../src/audio/neuralSpeech.ts';
import {pronunciationOptions,effectivePronunciation} from '../src/audio/pronunciationOptions.ts';
const settings={endpoint:'https://speech.example.test/api/speech',getSessionToken:async()=> 'session-token'};
const local={voiceURI:'device',name:'Device',lang:'en-US',localService:true,default:true};
const browser={voiceURI:'remote',name:'Browser',lang:'en-US',localService:false,default:false};
const audio=()=>new Response(new Uint8Array([1,2,3]),{headers:{'Content-Type':'audio/mpeg'}});
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function harness(config=settings,overrides={}){
 const events=[],calls=[],media=[],revoked=[];
 const driver=createNeuralDriver(config,'us-1',{
  fetcher:async(url,options)=>{calls.push({url,options});return audio();},
  media:()=>{const a={play:async()=>{a.onplaying?.();},pause:()=>{},removeAttribute:()=>{},load:()=>{}};media.push(a);return a;},
  makeURL:()=> 'blob:mock-'+media.length,dropURL:url=>revoked.push(url),timeoutMs:1000,...overrides
 });
 const speak=(text='Hello',rate=1)=>driver.speak(text,rate,{start:()=>events.push('start'),boundary:()=>events.push('boundary'),end:()=>events.push('end'),error:()=>events.push('error')});
 return {driver,speak,events,calls,media,revoked};
}
test('neural configuration requires HTTPS, remains disabled by default and uses reserved slot IDs',()=>{
 configureNeuralSpeech(undefined);
 assert.equal(neuralConfig(),undefined);assert.equal(neuralSlot(neuralURI('gb-1')),'gb-1');assert.equal(neuralSlot('device'),undefined);
 for(const endpoint of ['http://example.test','https://user:pass@example.test','https://example.test/?token=x'])assert.throws(()=>configureNeuralSpeech({...settings,endpoint}));
});
test('catalog preserves native choices until configured and falls back to device offline',()=>{
 configureNeuralSpeech(undefined);
 try{
  assert.equal(pronunciationOptions([local,browser],'','en-US',true)[1].voice.voiceURI,'remote');
  configureNeuralSpeech(settings);
  const options=pronunciationOptions([local,browser],'','en-US',true);
  assert.equal(options.length,4);assert.deepEqual(options.slice(1).map(s=>s.voice.voiceURI),['em-neural:us-1','em-neural:gb-1','em-neural:online-extra']);
  assert.equal(effectivePronunciation([local],neuralURI('gb-1'),'en-US',false).voiceURI,'device');
  assert.equal(pronunciationOptions([local],'','en-US',false).slice(1).every(s=>!s.available),true);
 }finally{configureNeuralSpeech(undefined);}
});
test('memory cache evicts least recently used, respects byte bounds and clears',()=>{
 const c=createMemoryAudioCache(2,4),b=new Blob(['12']);
 c.put('a',b);c.put('b',b);c.get('a');c.put('c',b);
 assert.equal(c.get('b'),undefined);assert.equal(c.get('a'),b);c.put('too-large',new Blob(['12345']));assert.equal(c.get('too-large'),undefined);c.clear();assert.equal(c.get('a'),undefined);
});
test('authenticated MP3 playback uses exact rate and real playing/end events',async()=>{
 const h=harness();try{h.speak('Hello',.7);await tick();
 assert.deepEqual(h.events,['start']);assert.equal(h.calls[0].options.headers.Authorization,'Bearer session-token');assert.equal(h.calls[0].options.credentials,'omit');assert.equal(h.calls[0].options.redirect,'error');
 assert.deepEqual(JSON.parse(h.calls[0].options.body),{text:'Hello',voice:'us-1',rate:.7});
 h.media[0].onended();assert.deepEqual(h.events,['start','end']);assert.equal(h.revoked.length,1);
 }finally{h.driver.cancel();}
});
test('cancelled pending request cannot start late playback',async()=>{
 let release;const h=harness({...settings,getSessionToken:()=>new Promise(r=>{release=r;})});
 h.speak();h.driver.cancel();release('late');await tick();assert.equal(h.calls.length,0);assert.deepEqual(h.events,[]);assert.equal(h.media.length,0);
});
test('HTTP failures produce error and never play',async()=>{
 const h=harness(settings,{fetcher:async()=>new Response('denied',{status:429})});
 try{h.speak();await tick();assert.deepEqual(h.events,['error']);assert.equal(h.media.length,0);}finally{h.driver.cancel();}
});
test('cache defaults off and opt-in cache avoids duplicate synthesis',async()=>{
 for(const enabled of [false,true]){
  const h=harness({...settings,cache:enabled});try{
   h.speak();await tick();h.media[0].onended();h.speak();await tick();h.media[1].onended();assert.equal(h.calls.length,enabled?1:2);
   h.driver.clearCache();h.speak();await tick();assert.equal(h.calls.length,enabled?2:3);
  }finally{h.driver.cancel();}
 }
});
test('timeout cancels a stalled credential request and ignores late resolution',async()=>{
 let release;const h=harness({...settings,getSessionToken:()=>new Promise(r=>{release=r;})},{timeoutMs:10});
 try{h.speak();await new Promise(r=>setTimeout(r,30));assert.deepEqual(h.events,['error']);release('late');await tick();assert.equal(h.calls.length,0);}finally{h.driver.cancel();}
});
