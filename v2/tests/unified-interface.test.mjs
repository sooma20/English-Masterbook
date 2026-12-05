import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../../',import.meta.url);
test('unified shell does not import the classic layout and archive is outside the build',async()=>{
 const app=await readFile(new URL('v2/src/App.tsx',root),'utf8');assert.match(app,/className="app-layout modern-layout"/);assert.doesNotMatch(app,/ClassicHeader|useLayoutMode|layout-preference/);
 const workflow=await readFile(new URL('.github/workflows/pages-preview.yml',root),'utf8');assert.match(workflow,/path: v2\/dist/);
 for(const path of ['index.html','v2/src/design/ClassicHomeOverview.tsx','v2/src/design/ClassicShell.tsx','v2/src/design/layoutMode.ts']){await assert.rejects(access(new URL(path,root)));const bytes=await readFile(new URL('archive/phase-4/'+path,root));assert.ok(bytes.length>0);}
});
