import test from 'node:test';
import assert from 'node:assert/strict';
import {createSpeechService,validateSpeech,speechSsml,NEURAL_VOICES} from '../server/neural-speech.mjs';

const good={text:'Hello & <world>',voice:'gb-1',rate:0.7};
const req=(body=good,method='POST',type='application/json')=>new Request('https://example.test/speech',{method,headers:{'Content-Type':type},...(method==='POST'?{body:JSON.stringify(body)}:{})});
function setup(overrides={}){
 const calls=[];
 const service=createSpeechService({key:'test-server-secret',region:'eastus',authorize:async()=> 'learner-1',reserveQuota:async()=>true,fetchImpl:async(url,options)=>{calls.push({url,options});return new Response(new Uint8Array([1,2,3]),{headers:{'Content-Type':'audio/mpeg'}});},...overrides});
 return {service,calls};
}
test('exactly three distinct neural voices in US and UK locales',()=>{
 assert.equal(Object.keys(NEURAL_VOICES).length,3);
 assert.equal(new Set(Object.values(NEURAL_VOICES).map(v=>v.name)).size,3);
 assert.deepEqual(new Set(Object.values(NEURAL_VOICES).map(v=>v.locale)),new Set(['en-US','en-GB']));
});
test('validates allowlist, length, control characters and speed',()=>{
 assert.deepEqual(validateSpeech(good),good);
 for(const bad of [null,[],{...good,text:''},{...good,text:'a'.repeat(501)},{...good,text:'a'+String.fromCharCode(0)},{...good,voice:'constructor'},{...good,voice:'ar-SA'},{...good,rate:NaN},{...good,rate:'1'},{...good,rate:2}])assert.equal(validateSpeech(bad),null);
});
test('SSML escapes injected markup and sets locale and rate',()=>{
 const xml=speechSsml({...good,text:'<break/> & "quoted"'});
 assert.match(xml,/en-GB-SoniaNeural/);
 assert.match(xml,/rate="-30%"/);
 assert.match(xml,/&lt;break\/&gt; &amp; &quot;quoted&quot;/);
 assert.ok(!xml.includes('<break/>'));
});
test('requires server credential, authentication and quota hooks',()=>{
 assert.throws(()=>createSpeechService({key:'secret',region:'eastus'}));
 assert.throws(()=>setup({region:'evil.example'}));
});
test('forwards valid authenticated request only to Azure and returns audio',async()=>{
 const {service,calls}=setup();
 const response=await service(req());
 assert.equal(response.status,200);
 assert.equal(response.headers.get('content-type'),'audio/mpeg');
 assert.equal(response.headers.get('cache-control'),'private, no-store');
 assert.deepEqual([...new Uint8Array(await response.arrayBuffer())],[1,2,3]);
 assert.equal(calls.length,1);
 assert.equal(calls[0].url,'https://eastus.tts.speech.microsoft.com/cognitiveservices/v1');
 assert.equal(calls[0].options.headers['Ocp-Apim-Subscription-Key'],'test-server-secret');
 assert.equal(calls[0].options.redirect,'error');
});
test('authorization fails closed, never calling upstream',async()=>{
 for(const authorize of [async()=>null,async()=>{throw Error('secret');}]){
  const {service,calls}=setup({authorize});const r=await service(req());assert.ok([401,503].includes(r.status));assert.equal(calls.length,0);assert.ok(!(await r.text()).includes('secret'));
 }
});
test('quota denial and outage fail closed',async()=>{
 for(const [reserveQuota,status] of [[async()=>false,429],[async()=>{throw Error();},503]]){
  const {service,calls}=setup({reserveQuota});assert.equal((await service(req())).status,status);assert.equal(calls.length,0);
 }
});
test('invalid, oversized and non-POST requests never reach provider',async()=>{
 const {service,calls}=setup();
 assert.equal((await service(req({...good,voice:'bad'}))).status,400);
 assert.equal((await service(req({...good,text:'a'.repeat(9000)}))).status,413);
 assert.equal((await service(req(good,'GET'))).status,405);
 assert.equal((await service(req(good,'POST','text/plain'))).status,415);
 assert.equal(calls.length,0);
});
test('provider errors are sanitized and non-audio is rejected',async()=>{
 for(const fetchImpl of [async()=>{throw Error('secret');},async()=>new Response('secret',{status:403}),async()=>new Response('not audio')]){
  const {service}=setup({fetchImpl});const r=await service(req());assert.equal(r.status,502);assert.ok(!(await r.text()).includes('secret'));
 }
});
