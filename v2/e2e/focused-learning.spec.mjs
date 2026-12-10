import {test,expect} from '@playwright/test';
test.beforeEach(async({page})=>{await page.addInitScript(()=>{if(location.protocol==='http:'&&!localStorage.getItem('em-language'))localStorage.setItem('em-language',JSON.stringify('en'));});});
test('focused lesson saves study and position together, resumes, then offers scoped practice',async({page})=>{
 await page.goto('/#/lesson?lesson=verbs-0-1');await expect(page.locator('.lx-lesson-position')).toContainText('Entry 1/6');
 await page.getByRole('button',{name:'Study & next',exact:true}).click();
 await expect(page.locator('.lx-lesson-position')).toContainText('Entry 2/6');
 expect(await page.evaluate(()=>({study:JSON.parse(localStorage.getItem('em-study-v1')).map(x=>x.id),position:JSON.parse(localStorage.getItem('em-lesson-positions-v1'))['verbs-0-1']}))).toEqual({study:[0],position:1});
 await page.reload();await expect(page.locator('.lx-lesson-position')).toContainText('Entry 2/6');
 for(let i=1;i<5;i++){await page.getByRole('button',{name:'Study & next',exact:true}).click();await expect(page.locator('.lx-lesson-position')).toContainText('Entry '+(i+2)+'/6');}
 await page.getByRole('button',{name:'Finish study',exact:true}).click();
 await expect(page.locator('.lx-lesson-summary')).toContainText('You studied all lesson entries');
 await expect(page.locator('.lx-lesson-summary')).toContainText('6/6 entries studied');
 await expect(page.locator('.lx-lesson-summary')).toContainText('Lesson completion also depends on exercise results');
 await page.getByRole('button',{name:'Start lesson exercises',exact:true}).click();await expect(page).toHaveURL(/exercise.*lesson=verbs-0-1/);await expect(page.locator('.exercise-card')).toBeVisible();
});
test('failed position write does not record a study event or advance',async({page})=>{
 await page.addInitScript(()=>{if(location.protocol==='http:')localStorage.setItem('em-lesson-positions-v1','BROKEN');});
 await page.goto('/#/lesson?lesson=verbs-0-1');await expect(page.locator('.lx-lesson-position')).toContainText('Entry 1/6');
 await page.getByRole('button',{name:'Study & next',exact:true}).click();
 await expect(page.getByText(/Cannot save: invalid data/)).toBeVisible();
 await expect(page.locator('.lx-lesson-position')).toContainText('Entry 1/6');
 expect(await page.evaluate(()=>({study:JSON.parse(localStorage.getItem('em-study-v1')??'[]'),position:localStorage.getItem('em-lesson-positions-v1')}))).toEqual({study:[],position:'BROKEN'});
});
test('finite practice separates skipped attempts, provides exact retry and supports mixed mode',async({page})=>{
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=translation');
 await page.getByRole('button',{name:'5 questions',exact:true}).click();
 await expect(page.locator('.lx-session-progress')).toContainText('Question 1/5');
 const prompt=await page.locator('.exercise-card h2').innerText();
 await page.getByRole('textbox',{name:'Answer in English'}).fill('xyz wrong answer');await page.getByRole('button',{name:'Check',exact:true}).click();
 await expect(page.locator('.incorrect-result')).toBeVisible();
 for(let i=1;i<5;i++){await page.getByRole('button',{name:'Next question',exact:true}).click();await expect(page.locator('.lx-session-progress')).toContainText('Question '+(i+1)+'/5');}
 await page.getByRole('button',{name:'Show results',exact:true}).click();await expect(page.locator('.lx-session-results')).toBeVisible();
 await expect(page.locator('.lx-session-score strong')).toHaveText('0%');await expect(page.locator('.lx-result-counts strong')).toHaveText(['0','1','4']);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('em-exercises-v1')).length)).toBe(1);
 await page.getByRole('button',{name:'Retry missed questions',exact:true}).click();
 await expect(page.locator('.lx-session-progress')).toContainText('Question 1/5');await expect(page.locator('.exercise-card h2')).toHaveText(prompt);
 await page.getByRole('button',{name:'15 questions',exact:true}).click();await page.getByRole('button',{name:'Mixed practice',exact:true}).click();
 await expect(page.locator('.lx-session-progress')).toContainText('Question 1/15');await expect(page.getByRole('button',{name:'Mixed practice',exact:true})).toHaveAttribute('aria-pressed','true');
});

test('dedicated listening and writing screens offer relevant modes without changing scoped exercises',async({page})=>{
 await page.goto('/#/exercise?mode=listening');
 await expect(page.getByRole('heading',{name:'Listening studio',exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Listening',exact:true})).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Dictation',exact:true}).click();
 await expect(page.locator('.exercise-card button.audio')).toBeVisible();
 await expect(page.getByRole('button',{name:'Translation',exact:true})).toHaveCount(0);
 await page.getByRole('button',{name:'All exercises',exact:true}).click();
 await expect(page.getByRole('button',{name:'Mixed practice',exact:true})).toBeVisible();
 await page.goto('/#/exercise?mode=translation');
 await expect(page.getByRole('heading',{name:'Writing studio',exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Translation',exact:true})).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Sentence order',exact:true}).click();
 await expect(page.getByRole('group',{name:'Available words'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Listening',exact:true})).toHaveCount(0);
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=translation');
 await expect(page.getByRole('button',{name:'Mixed practice',exact:true})).toBeVisible();
});

test('grammar studio searches and filters actual lesson records',async({page})=>{
 await page.goto('/#/grammar');
 await expect(page.getByRole('heading',{name:'Grammar studio',exact:true})).toBeVisible();
 await page.getByRole('textbox',{name:'Search grammar'}).fill('Present Perfect');
 await expect(page.locator('.grammar-topic').filter({hasText:'Present Perfect'}).first()).toBeVisible();
 await page.getByRole('group',{name:'Lesson status'}).getByRole('button',{name:'Completed',exact:true}).click();
 await expect(page.getByText('No matching lessons.',{exact:true})).toBeVisible();
 await page.getByRole('group',{name:'Lesson status'}).getByRole('button',{name:'All',exact:true}).click();
 await page.locator('.grammar-topic').filter({hasText:'Present Perfect'}).first().click();
 await expect(page.locator('.grammar-rule')).toBeVisible();
});
test('reading studio supports search, larger text and post-answer translation',async({page})=>{
 await page.goto('/#/reading');
 await expect(page.getByRole('heading',{name:'Reading studio',exact:true})).toBeVisible();
 await page.getByRole('textbox',{name:'Search passages'}).fill('coffee');
 await page.getByRole('button',{name:/Ordering coffee/}).click();
 await expect(page.locator('.lx-reading-translation')).toHaveCount(0);
 await page.getByRole('button',{name:'Larger text',exact:true}).click();
 await expect(page.locator('.lx-reading-passage')).toHaveClass(/lx-large-text/);
 await page.getByRole('button',{name:'A small coffee',exact:true}).click();
 await page.getByRole('button',{name:'Show translation',exact:true}).click();
 await expect(page.locator('.lx-reading-translation').first()).toBeVisible();
 await page.getByRole('button',{name:'Practice again',exact:true}).click();
 await expect(page.locator('.lx-reading-translation')).toHaveCount(0);
 await page.getByRole('button',{name:'Other passages',exact:true}).click();
 await page.getByRole('group',{name:'Passage status'}).getByRole('button',{name:'Completed',exact:true}).click();
 await expect(page.getByRole('button',{name:/Ordering coffee/})).toBeVisible();
});

test('plan views retain preferences and show schedule and report separately',async({page})=>{
 await page.goto('/#/learning-plan');
 const views=page.getByRole('group',{name:'Plan view'});
 await expect(views.getByRole('button',{name:'Today',exact:true})).toHaveAttribute('aria-pressed','true');
 await views.getByRole('button',{name:'Schedule',exact:true}).click();
 await expect(page.locator('.lp-schedule')).toHaveCount(7);
 await expect(page.getByRole('heading',{name:'Plan preferences'})).toHaveCount(0);
 await views.getByRole('button',{name:'Report',exact:true}).click();
 await expect(page.locator('.lp-report-row')).toHaveCount(7);
 await views.getByRole('button',{name:'Today',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Plan preferences'})).toBeVisible();
});
test('smart review displays real queue and only logs a revealed rating',async({page})=>{
 await page.goto('/#/review?lesson=verbs-0-1');
 await expect(page.locator('.lx-review-counts strong')).toHaveText(['0','6','0']);
 await expect(page.getByRole('button',{name:'Good',exact:true})).toHaveCount(0);
 await page.getByRole('button',{name:'Reveal meaning',exact:true}).click();
 await page.getByRole('button',{name:'Good',exact:true}).click();
 await expect(page.locator('.lx-review-counts strong')).toHaveText(['0','5','1']);
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('em-reviews-v1')??'[]').length)).toBe(1);
});

test('progress views separate path and exercise analysis without hiding the overview metrics',async({page})=>{
 await page.goto('/#/progress');const views=page.getByRole('group',{name:'Progress view'});
 await expect(page.locator('.progress-primary .metrics')).toBeVisible();
 await views.getByRole('button',{name:'Paths',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Paths and units',exact:true})).toBeVisible();
 await expect(page.locator('.progress-primary .metrics')).toHaveCount(0);
 await views.getByRole('button',{name:'Practice',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Exercise breakdown',exact:true})).toBeVisible();
 await views.getByRole('button',{name:'Overview',exact:true}).click();
 await expect(page.locator('.progress-module-grid')).toBeVisible();
});
test('library alphabetical order and removable filters preserve existing pagination',async({page})=>{
 await page.goto('/#/library');await page.getByLabel('Sort vocabulary').selectOption('az');
 await expect(page.locator('.word-card')).toHaveCount(30);
 const words=await page.locator('.word-card h3').allTextContents();
 expect(words).toEqual([...words].sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base'})));
 const filters=page.getByRole('button',{name:'Filters',exact:true});
 await filters.click();await expect(filters).toHaveAttribute('aria-expanded','true');
 await expect(page.getByLabel('Level',{exact:true})).toBeVisible();
 await page.getByLabel('Level',{exact:true}).selectOption('A1');
 await expect(page.getByRole('button',{name:'Remove level filter'})).toBeVisible();
 await page.getByRole('button',{name:'Remove level filter'}).click();
 await expect(page.getByLabel('Level',{exact:true})).toHaveValue('');
});
test('settings shortcuts focus existing sections without changing route',async({page})=>{
 await page.goto('/#/settings');
 const privacy=page.getByRole('navigation',{name:'Settings sections'}).getByRole('button',{name:'Privacy',exact:true});
 await expect(privacy).toBeVisible();
 await privacy.scrollIntoViewIfNeeded();
 // Real pointer interaction: the fixed navigation must not intercept the shortcut.
 await privacy.click();
 await expect(page.locator('#settings-privacy')).toBeFocused();
 await expect(page.getByRole('button',{name:'Backup and restore',exact:true})).toBeVisible();
 await expect(page).toHaveURL(/#\/settings$/);
});

test('selected answers stay visible in light and dark themes, without leaking placement correctness',async({page})=>{
 for(const theme of ['light','dark']){
  await page.goto('/#/reading?lesson=coffee');
  await page.evaluate(theme=>localStorage.setItem('em-theme-v1',JSON.stringify(theme)),theme);
  await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
  const choices=page.locator('.reading-page .option');
  const right=choices.filter({hasText:'A small coffee'});
  const wrong=choices.filter({hasNotText:'A small coffee'}).first();
  await wrong.click();await expect(wrong).toHaveAttribute('aria-pressed','true');await expect(wrong).toHaveClass(/wrong/);
  await expect(wrong.locator('.lx-answer-selected')).toBeVisible();await expect(right).toHaveClass(/right/);
  await expect(right).toHaveAttribute('aria-pressed','false');
  expect(await wrong.evaluate(el=>getComputedStyle(el).backgroundColor)).not.toBe(await right.evaluate(el=>getComputedStyle(el).backgroundColor));
  await page.getByRole('button',{name:'Practice again',exact:true}).click();
  await expect(choices.locator('.lx-answer-selected')).toHaveCount(0);
  await right.click();await expect(right).toHaveAttribute('aria-pressed','true');await expect(right.locator('.lx-answer-selected')).toBeVisible();
  await page.goto('/#/exercise?lesson=verbs-0-1&mode=choice');
  const option=page.locator('.exercise-card .option').first();await option.click();
  await expect(option).toHaveAttribute('aria-pressed','true');await expect(option.locator('.lx-answer-selected')).toBeVisible();await expect(option).toHaveClass(/right|wrong/);
  await page.getByRole('button',{name:'Next question',exact:true}).click();await expect(page.locator('.exercise-card .lx-answer-selected')).toHaveCount(0);
 }
 await page.goto('/#/placement');await page.getByRole('button',{name:'Start test',exact:true}).click();
 const options=page.locator('.placement-question .option'),first=options.first(),second=options.nth(1);
 const neutral=await second.evaluate(el=>getComputedStyle(el).backgroundColor);
 await first.click();await expect(first).toHaveAttribute('aria-pressed','true');await expect(first.locator('.lx-answer-selected')).toBeVisible();
 const selectedColor=await first.evaluate(el=>{const probe=document.createElement('span');probe.style.backgroundColor='var(--brand-soft)';el.appendChild(probe);const value=getComputedStyle(probe).backgroundColor;probe.remove();return value;});
 expect(selectedColor).not.toBe(neutral);
 await expect(first).toHaveCSS('background-color',selectedColor);
 await expect(second).toHaveCSS('background-color',neutral);
 await expect(options.filter({has:page.locator('.lx-answer-selected')})).toHaveCount(1);
 await expect(page.locator('.placement-question .option.right,.placement-question .option.wrong')).toHaveCount(0);
 await second.click();await expect(first).toHaveAttribute('aria-pressed','false');await expect(second).toHaveAttribute('aria-pressed','true');
 await expect(first).toHaveCSS('background-color',neutral);await expect(second).toHaveCSS('background-color',selectedColor);
 await expect(first.locator('.lx-answer-selected')).toHaveCount(0);await expect(second.locator('.lx-answer-selected')).toBeVisible();
 await expect(page.getByRole('button',{name:'Confirm and continue',exact:true})).toBeEnabled();
});

// Arabic-interface regression: English punctuation must not inherit RTL.
test('English learning content stays LTR and left aligned in the Arabic interface',async({page})=>{
 test.setTimeout(90000);
 await page.goto('/#/home');await page.evaluate(()=>localStorage.setItem('em-language',JSON.stringify('ar')));await page.reload();
 await expect(page.locator('html')).toHaveAttribute('dir','rtl');
 const check=async(locator,dir,alignment)=>{await expect(locator).toBeVisible();await expect(locator).toHaveCSS('direction',dir);await expect.poll(()=>locator.evaluate(el=>{const s=getComputedStyle(el);return s.textAlign==='start'?(s.direction==='rtl'?'right':'left'):s.textAlign;})).toBe(alignment);};
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=situation');
 const answer=page.locator('.exercise-card .option').first();
 await check(page.locator('.exercise-card h2'),'rtl','right');
 await check(answer,'ltr','left');await expect(answer).toHaveAttribute('lang','en');
 await answer.click();await expect(answer).toHaveAttribute('aria-pressed','true');await expect(answer.locator('.lx-answer-selected')).toHaveCSS('direction','rtl');
 await check(page.locator('.exercise-result>p'),'ltr','left');
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=choice');
 await check(page.locator('.exercise-card h2'),'ltr','left');await check(page.locator('.exercise-card .option').first(),'rtl','right');
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=translation');await check(page.locator('.exercise-input'),'ltr','left');
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=order');await expect(page.locator('.exercise-order').first()).toHaveCSS('direction','ltr');
 await page.goto('/#/reading?lesson=coffee');await check(page.locator('.reading-page .option').first(),'ltr','left');await check(page.locator('.lx-reading-passage p').first(),'ltr','left');
 await page.goto('/#/grammar?lesson=be');await check(page.locator('.grammar-formula'),'ltr','left');await check(page.locator('.grammar-rule p[lang=ar]').first(),'rtl','right');
 await page.goto('/#/conversations?lesson=coffee');await check(page.locator('.conversation-bubble p[lang=en]').first(),'ltr','left');
 await page.goto('/#/lesson?lesson=verbs-0-1');await check(page.locator('.lesson-card h2'),'ltr','left');await check(page.locator('.lesson-examples p[lang=en]').first(),'ltr','left');
 await page.goto('/#/library');await check(page.locator('.word-card h3').first(),'ltr','left');await check(page.locator('.word-card p[lang=ar]').first(),'rtl','right');
 await page.goto('/#/placement');await page.getByRole('button',{name:'ابدأ الاختبار',exact:true}).click();await check(page.locator('.placement-question .option').first(),'ltr','left');
 await expect(page.locator('html')).toHaveAttribute('dir','rtl');
});

test('mistake center shows recorded failures, filters periods and opens related lesson practice',async({page})=>{
 await page.addInitScript(()=>{if(location.protocol==='http:'){const n=Date.now();localStorage.setItem('em-exercises-v1',JSON.stringify([{id:0,mode:'translation',at:n-10000,correct:false,lessonId:'verbs-0-1',version:3},{id:0,mode:'translation',at:n-5000,correct:false,lessonId:'verbs-0-1',version:3},{id:1,mode:'choice',at:n-10*86400000,correct:false,lessonId:'verbs-0-1',version:3},{id:2,mode:'choice',at:n+86400000,correct:false,lessonId:'verbs-0-1',version:3}]));}});
 await page.goto('/#/review');await page.getByRole('button',{name:/Mistake center/}).click();
 const panel=page.locator('.lx-mistakes-body');await expect(panel).toBeVisible();await expect(panel.locator('.lx-mistakes-row')).toHaveCount(1);await expect(panel.locator('.lx-mistakes-row strong')).toHaveText('Check');
 await expect(panel.getByText('2 incorrect / 2 attempts',{exact:true})).toBeVisible();await panel.getByRole('button',{name:'30 days',exact:true}).click();await expect(panel.locator('.lx-mistakes-row')).toHaveCount(2);
 await panel.getByRole('button',{name:'Targeted practice',exact:true}).first().click();await expect(page).toHaveURL(/exercise.*lesson=verbs-0-1.*mode=translation/);await expect(page.locator('.exercise-card')).toBeVisible();
});

test('new incorrect answers retain bounded local details after reload and show them in Mistake Center',async({page})=>{
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=translation');
 await page.getByRole('textbox',{name:'Answer in English'}).fill('xyz incorrect answer');await page.getByRole('button',{name:'Check',exact:true}).click();await expect(page.locator('.incorrect-result')).toBeVisible();
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('em-exercises-v1')).at(-1));
 expect(saved.correct).toBe(false);expect(saved.detail.input).toBe('xyz incorrect answer');expect(saved.detail.model).toBeTruthy();
 await page.reload();await page.goto('/#/review');await page.getByRole('button',{name:/Mistake center/}).click();
 const panel=page.locator('.lx-mistakes-body');await panel.getByText('Last captured mistake details',{exact:true}).click();
 await expect(panel.getByText('xyz incorrect answer',{exact:true})).toBeVisible();await expect(panel.getByText(saved.detail.model,{exact:true}).last()).toBeVisible();
});

test('library word evidence separates modes, shows limited samples and recommends related practice',async({page})=>{
 await page.addInitScript(()=>{if(location.protocol==='http:'){const n=Date.now();localStorage.setItem('em-exercises-v1',JSON.stringify([{id:0,mode:'choice',at:n-5000,correct:true,lessonId:'verbs-0-1'},{id:0,mode:'translation',at:n-4000,correct:true,lessonId:'verbs-0-1'},{id:0,mode:'translation',at:n-3000,correct:false,lessonId:'verbs-0-1'},{id:0,mode:'translation',at:n-2000,correct:false,lessonId:'verbs-0-1'},{id:0,mode:'translation',at:n+86400000,correct:true,lessonId:'verbs-0-1'}]));}});
 await page.goto('/#/library');const card=page.locator('.word-card').filter({has:page.getByRole('heading',{name:'Check',exact:true})}).first();
 await card.getByText('Practice evidence', {exact:true}).click();const body=card.locator('.lx-word-evidence-body');await expect(body).toBeVisible();
 const translation=body.locator('[data-mode=translation]');await expect(translation).toContainText('1/3');await expect(translation).toContainText('33%');
 await expect(body.locator('[data-mode=choice]')).toContainText('Limited evidence');await expect(body.locator('[data-mode=listening]')).toContainText('Not tested');
 await body.getByRole('button',{name:'Targeted practice: Translation',exact:true}).click();await expect(page).toHaveURL(/exercise.*lesson=verbs-0-1.*mode=translation.*entry=0/);
});

test('targeted retry stays on exact entry across reload, records actual lesson and returns to review',async({page})=>{
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=translation&entry=0');
 await expect(page.getByRole('heading',{name:'Targeted word practice'})).toBeVisible();
 await expect(page.locator('.lx-session-progress')).toContainText('Question 1/5');
 await page.reload();await expect(page.getByRole('heading',{name:'Targeted word practice'})).toBeVisible();
 for(let i=0;i<5;i++){
  await page.getByRole('textbox',{name:'Answer in English'}).fill('Check');await page.getByRole('button',{name:'Check',exact:true}).click();
  await expect(page.locator('.exercise-result')).toContainText('Correct');
  await page.getByRole('button',{name:i===4?'Show results':'Next question',exact:true}).click();
 }
 await expect(page.locator('.lx-session-score strong')).toHaveText('100%');
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('em-exercises-v1')).map(({id,mode,lessonId,correct})=>({id,mode,lessonId,correct})));
 expect(saved).toEqual(Array.from({length:5},()=>({id:0,mode:'translation',lessonId:'verbs-0-1',correct:true})));
 await page.getByRole('button',{name:'Back to review',exact:true}).click();await expect(page).toHaveURL(/#\/review$/);
 await page.goto('/#/exercise?lesson=verbs-0-1&mode=translation&entry=6');await expect(page).toHaveURL(/#\/home$/);
});

test('daily plan opens the assigned targeted word and exact mode',async({page})=>{
 await page.addInitScript(()=>{if(location.protocol==='http:'&&!localStorage.getItem('em-learning-plan-v1')){
  const n=Date.now(),d=new Date(n);d.setHours(0,0,0,0);const from=d.getTime(),day=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');d.setDate(d.getDate()+1);
  const preferences={minutes:10,days:7,focus:'balanced',level:'A1'};
  localStorage.setItem('em-learning-plan-v1',JSON.stringify({enabled:true,preferences,days:[{day,from,until:d.getTime(),preferences,level:'A1',weak:null,tasks:[{kind:'practice',id:'verbs-0-1',target:1,minutes:10,ids:[0],mode:'translation'}]}]}));
 }});
 await page.goto('/#/learning-plan');const task=page.locator('.lp-task').filter({hasText:'Answer one targeted word exercise correctly'});
 await expect(task).toBeVisible();await expect(task.getByText('Check',{exact:true})).toBeVisible();
 await task.getByRole('button',{name:'Open task'}).click();await expect(page).toHaveURL(/exercise.*lesson=verbs-0-1.*mode=translation.*entry=0/);
 await expect(page.getByRole('heading',{name:'Targeted word practice'})).toBeVisible();
 await page.getByRole('textbox',{name:'Answer in English'}).fill('Check');await page.getByRole('button',{name:'Check',exact:true}).click();
 await page.goto('/#/learning-plan');await expect(page.locator('.lp-task.lp-done')).toHaveCount(1);
});
