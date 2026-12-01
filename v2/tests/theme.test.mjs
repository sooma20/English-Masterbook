import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const css=await readFile(new URL('../src/style.css',import.meta.url),'utf8');
function tokens(selector){return Object.fromEntries([...css.matchAll(selector)].flatMap(m=>[...m[1].matchAll(/--([\w-]+):\s*(#[0-9a-f]{6}|#[0-9a-f]{3})(?=\s*[;}])/gi)].map(v=>[v[1],v[2]])));}
const light=tokens(/:root\{([^{}]*)\}/g),dark={...light,...tokens(/:root\[data-theme=dark\]\{([^{}]*)\}/g)};
function luminance(hex){assert.ok(hex,'missing color token');let value=hex.slice(1);if(value.length===3)value=[...value].map(c=>c+c).join('');return [0,2,4].reduce((sum,p,i)=>{const x=parseInt(value.slice(p,p+2),16)/255;return sum+(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)*[.2126,.7152,.0722][i]},0)}
const pairs=[['ink','bg'],['ink','surface'],['muted','surface-raised'],['brand','brand-soft'],['on-brand','brand-dark'],['success-ink','success-bg'],['warning-ink','warning-bg'],['danger-ink','danger-bg'],['easy-ink','easy-bg'],['activity-ink','activity-bg'],['activity-active-ink','activity-active']];
test('dark theme text and state tokens meet 4.5:1 contrast',()=>{for(const [fg,bg] of pairs){const a=luminance(dark[fg]),b=luminance(dark[bg]),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);assert.ok(ratio>=4.5,fg+'/'+bg+': '+ratio);}});
test('dark theme has a single root palette without blanket component overrides',()=>{assert.equal([...css.matchAll(/:root\[data-theme=dark\]\{/g)].length,1);assert.ok(!css.includes('[data-theme=dark] :is(button,input,select,section,article'));});
