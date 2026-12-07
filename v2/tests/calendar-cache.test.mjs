import test from 'node:test';
import assert from 'node:assert/strict';
import {rewardDay} from '../src/calendar.ts';
test('cached reward dates preserve exact timezone and day boundaries',()=>{
 const cases=[
 ['2026-12-06T20:59:59.999Z','Asia/Riyadh','2026-12-06'],
 ['2026-12-06T21:00:00.000Z','Asia/Riyadh','2026-12-07'],
 ['2026-12-06T21:00:00.000Z','America/New_York','2026-12-06'],
 ['2026-03-08T04:59:59.999Z','America/New_York','2026-03-07'],
 ['2026-03-08T05:00:00.000Z','America/New_York','2026-03-08'],
 ['2026-11-01T03:59:59.999Z','America/New_York','2026-10-31'],
 ['2026-11-01T04:00:00.000Z','America/New_York','2026-11-01'],
 ];
 for(let i=0;i<3;i++)for(const [iso,zone,day] of cases)assert.equal(rewardDay(new Date(iso),zone),day);
 assert.throws(()=>rewardDay(new Date(NaN),'Asia/Riyadh'),RangeError);
 assert.throws(()=>rewardDay(new Date(),'Invalid/Timezone'),RangeError);
});
test('large history and eviction preserve date equivalence with Intl',()=>{
 const zone='Pacific/Auckland',fmt=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',calendar:'gregory',numberingSystem:'latn'}),start=Date.UTC(2025,0,1);
 const expected=d=>{const p=fmt.formatToParts(d);return ['year','month','day'].map(k=>p.find(v=>v.type===k)?.value).join('-');};
 for(let i=0;i<8300;i++){const d=new Date(start+i*3600000);assert.equal(rewardDay(d,zone),expected(d));}
 for(const i of [0,1,100,8192,8299]){const d=new Date(start+i*3600000);assert.equal(rewardDay(d,zone),expected(d));}
});
