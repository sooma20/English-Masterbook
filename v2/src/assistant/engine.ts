import {MAX_STORED_TIME} from '../calendar.ts';
import {templateRows} from './templates.ts';
export {writingTemplates} from './templates.ts';
import {entries} from '../data.ts';
import {studyEntry} from '../curriculum/examples.ts';
import {units,levels,type CEFR} from '../curriculum/catalog.ts';
import {grammarTopics} from '../grammar/content.ts';
import {conversations} from '../conversations/content.ts';
import {skillNames,skills} from '../placement/content.ts';
import {currentPractice,practiceById} from './practice.ts';
import {placementResult} from '../placement/engine.ts';
import {profile,type Evidence,type Preferences} from '../learning-plan/engine.ts';
import {normalizeRoute,type Tab} from '../design/navigation.ts';
export const assistantKey='em-assistant-v1';
export const assistantModes=['correct','word','grammar','writing','conversation','analysis','advice'] as const;
export type AssistantMode=typeof assistantModes[number];
export type Pair={ar:string;en:string};
export type Destination={tab:Tab;scope:string;id:string;label:Pair};
export type Reply={title:Pair;body:Pair;examples:{en:string;ar:string}[];links:Destination[];copy?:string};
export type Exchange={mode:AssistantMode;input:string;at:number;reply:Reply};
export type Quiz={ids:string[];answers:number[];at:number;answeredAt?:number[];finishedAt?:number};
export type AssistantState={history:Exchange[];quiz:Quiz|null;results:Quiz[]};
export const emptyAssistant=():AssistantState=>({history:[],quiz:null,results:[]});
export const maxHistory=40,maxInput=500,quizSize=5;
const pair=(ar:string,en:string):Pair=>({ar,en});
const link=(tab:Tab,label:Pair,scope='',id=''):Destination=>({tab,scope,id,label});
const reply=(title:Pair,body:Pair,examples:Reply['examples']=[],links:Destination[]=[],copy?:string):Reply=>({title,body,examples,links,...(copy?{copy}:{})});
const norm=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[\u064b-\u065f\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/[.!?؟،,;:]+$/g,'').trim().replace(/\s+/g,' ');
const lessonByEntry=new Map(units.flatMap(u=>u.lessons.flatMap(l=>l.entryIds.map(id=>[id,{u,l}] as const))));
const vocab=entries.filter(e=>lessonByEntry.has(e.id));
function findText<T>(items:T[],query:string,fields:(x:T)=>string[]){const q=norm(query);if(!q)return [];return items.map(x=>({x,score:Math.max(...fields(x).map(f=>{const n=norm(f);return n===q?3:n.includes(q)?2:0;}))})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.x);}
function correction(input:string):Reply{
 const g=grammarTopics.find(x=>norm(x.mistake.wrong)===norm(input));
 if(g)return reply(pair('تصحيح من المنهج','Curriculum correction'),pair(g.mistake.ar,g.mistake.en),[{en:g.mistake.right,ar:'الجملة المصححة / Corrected sentence'}],[link('grammar',pair(g.ar,g.en),'',g.id)],g.mistake.right);
 // Deliberately narrow, whole-sentence rules. Do not rewrite ambiguous free text.
 const rules:{rx:RegExp;fix:(m:RegExpMatchArray)=>string;ar:string;en:string;id:string}[]=[
 {rx:/^(he|she|it) have (finished|sent|completed|received|checked|arrived)([.!]?)$/i,fix:m=>m[1]+' has '+m[2]+(m[3]||'.'),ar:'نستخدم has مع he/she/it في المضارع التام.',en:'Use has with he/she/it in the present perfect.',id:'present-perfect'},
 {rx:/^(I|you|we|they) has (finished|sent|completed|received|checked|arrived)([.!]?)$/i,fix:m=>m[1]+' have '+m[2]+(m[3]||'.'),ar:'نستخدم have مع I/you/we/they.',en:'Use have with I/you/we/they.',id:'present-perfect'},
 {rx:/^(I|you|we|they|he|she|it) (am|is|are) (work|wait|check|test|read|eat) now([.!]?)$/i,fix:m=>m[1]+' '+(/^i$/i.test(m[1])?'am':/^(he|she|it)$/i.test(m[1])?'is':'are')+' '+m[3]+'ing now'+(m[4]||'.'),ar:'نستخدم be مع الفعل المنتهي بـ ing لوصف نشاط جارٍ.',en:'Use be plus the -ing form for an activity in progress.',id:'present-continuous'},
 {rx:/^(I|we|you|they|he|she) (am|are|is) (a) (engineer|accountant|architect|operator)([.!]?)$/i,fix:m=>m[1]+' '+(/^i$/i.test(m[1])?'am':/^(he|she)$/i.test(m[1])?'is':'are')+' an '+m[4]+(m[5]||'.'),ar:'نستخدم an قبل الصوت الصائت.',en:'Use an before a vowel sound.',id:'articles'},
 {rx:/^Please send (I|he|she|we|they) the file([.!]?)$/i,fix:m=>'Please send '+({i:'me',he:'him',she:'her',we:'us',they:'them'} as Record<string,string>)[m[1].toLowerCase()]+' the file'+(m[2]||'.'),ar:'نستخدم ضمير المفعول بعد send.',en:'Use the object pronoun after send.',id:'pronouns'},
 {rx:/^(This|That) (room|device|server) is more (fast|small|large|cheap) than (that|this) one([.!]?)$/i,fix:m=>m[1]+' '+m[2]+' is '+({fast:'faster',small:'smaller',large:'larger',cheap:'cheaper'} as Record<string,string>)[m[3].toLowerCase()]+' than '+m[4]+' one'+(m[5]||'.'),ar:'نستخدم صيغة المقارنة er مع هذه الصفات القصيرة.',en:'Use the -er comparative for these short adjectives.',id:'comparatives'},

 {rx:/^(I|you|we|they) (is) (ready|busy|here|late|available|at work)([.!?]?)$/i,fix:m=>m[1]+' '+(/^i$/i.test(m[1])?'am':'are')+' '+m[3]+(m[4]||'.'),ar:'نستخدم am مع I وare مع you/we/they.',en:'Use am with I and are with you/we/they.',id:'be'},
 {rx:/^(he|she|it) are (ready|busy|here|late|available|at work)([.!?]?)$/i,fix:m=>m[1]+' is '+m[2]+(m[3]||'.'),ar:'نستخدم is مع المفرد الغائب.',en:'Use is with he, she or it.',id:'be'},
 {rx:/^(the issue|the problem) (still )?persist([.!]?)$/i,fix:m=>m[1]+' '+(m[2]??'')+'persists'+(m[3]||'.'),ar:'الفاعل مفرد، لذا نضيف s في المضارع البسيط.',en:'The subject is singular, so add -s in the present simple.',id:'present-simple'},
 {rx:/^(he|she|it) (work|check|need|like|help|start|stop|call|send|test)( (?:here|every day|at work|the logs|the file|help|early|late|the system))([.!]?)$/i,fix:m=>m[1]+' '+m[2]+'s'+m[3]+(m[4]||'.'),ar:'في الإثبات بالمضارع البسيط نضيف s مع he/she/it.',en:'Add -s with he/she/it in the affirmative present simple.',id:'present-simple'},
 {rx:/^(did (?:you|he|she|they|we)) (checked|tested|called|fixed|sent|went)( [a-z0-9 '’-]+)?(\??)$/i,fix:m=>m[1]+' '+(({checked:'check',tested:'test',called:'call',fixed:'fix',sent:'send',went:'go'} as Record<string,string>)[m[2].toLowerCase()]??m[2])+(m[3]??'')+'?',ar:'بعد did يأتي الفعل الأساسي.',en:'Use the base verb after did.',id:'past-simple'},
 {rx:/^((?:I|you|we|they|he|she|it) (?:will|can|should|must)) (works|checks|calls|sends|tests|helps|starts|stops)( [a-z0-9 '’-]+)?([.!]?)$/i,fix:m=>m[1]+' '+m[2].slice(0,-1)+(m[3]??'')+(m[4]||'.'),ar:'بعد الفعل الناقص نستخدم الفعل الأساسي دون s.',en:'After a modal, use the base verb without -s.',id:'modal-verbs'}
 ];
 for(const rule of rules){const m=input.trim().match(rule.rx);if(m){const corrected=rule.fix(m),topic=grammarTopics.find(x=>x.id===rule.id);return reply(pair('تصحيح مقترح','Suggested correction'),pair(rule.ar,rule.en),[{en:corrected,ar:'الجملة المقترحة / Suggested sentence'}],topic?[link('grammar',pair(topic.ar,topic.en),'',topic.id)]:[],corrected);}}
 return reply(pair('لا توجد قاعدة مطابقة','No matching rule'),pair('لم أكتشف خطأ ضمن القواعد المحلية المحدودة. هذا لا يعني أن الجملة صحيحة. راجع قسم القواعد أو جرّب جملة قصيرة واحدة.','No error matched the limited local rules. This does not establish correctness. Review grammar or try one short sentence.'),[],[link('grammar',pair('فتح القواعد','Open grammar'))]);
}
export function errorSummary(e:Evidence,now:number){
 const recent=e.attempts.filter(a=>a.at<=now&&a.at>=now-7*86400000);
 const practice=(e.skillPractice??[]).filter(a=>a.at<=now&&a.at>=now-7*86400000);const counts=new Map<number,number>();for(const a of practice)if(!a.correct&&a.entryId!==undefined&&lessonByEntry.has(a.entryId))counts.set(a.entryId,(counts.get(a.entryId)??0)+1);for(const a of recent)if(!a.correct&&lessonByEntry.has(a.id))counts.set(a.id,(counts.get(a.id)??0)+1);
 const words=[...counts].sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,5);
 const grammar=grammarTopics.flatMap(g=>{const record=e.grammar[g.id];const answers=record&&record.updatedAt<=now?record.answers:[];const wrong=answers.filter((a,i)=>a!==g.questions[i]?.answer).length+practice.filter(a=>!a.correct&&a.topicId===g.id).length;return wrong?[{id:g.id,wrong}]:[];}).sort((a,b)=>b.wrong-a.wrong).slice(0,3);
 const latest=e.placement.history.filter(r=>r.finishedAt<=now).at(-1);return {attempts:recent.length,wrong:recent.filter(a=>!a.correct).length,practice:practice.length,practiceWrong:practice.filter(a=>!a.correct).length,words,grammar,placement:latest?placementResult(latest):null};
}
export function answerAssistant(mode:AssistantMode,input:string,e:Evidence,p:Preferences,now:number):Reply{
 if(mode==='correct')return correction(input);
 if(mode==='word'){const found=findText(vocab,input,x=>[x.english,x.arabic]);const v=found[0],s=v?studyEntry(v.id):undefined;if(!s)return reply(pair('لا توجد كلمة مطابقة','No matching word'),pair('ابحث عن كلمة أو عبارة موجودة في المكتبة.','Search for a word or phrase in the library.'),[],[link('library',pair('المكتبة','Library'))]);const exact=found.filter(x=>norm(x.english)===norm(input));if(exact.length>1){const senses=exact.map(x=>studyEntry(x.id)!);return reply(pair(s.english,s.english),pair('للكلمة أكثر من سياق في المنهج. اختر المعنى المناسب.','This word has more than one curriculum context. Choose the appropriate sense.'),senses.map(x=>({en:x.context?.en??x.english,ar:x.arabic+' · '+(x.context?.ar??x.category)})),senses.map(x=>{const loc=lessonByEntry.get(x.id)!;return link('lesson',pair(x.context?.ar??loc.u.ar,x.context?.en??loc.u.en),loc.u.category,loc.l.id);}),s.english);}const loc=lessonByEntry.get(s.id)!;return reply(pair(s.english,s.english),pair(s.arabic+' · '+s.wordType,s.arabic+' · '+s.wordType),s.examples,[link('lesson',pair(loc.u.ar,loc.u.en),loc.u.category,loc.l.id)],s.english);}
 if(mode==='grammar'){const g=findText(grammarTopics,input,x=>[x.id.replace(/-/g,' '),x.en,x.ar])[0];if(!g)return reply(pair('اختر قاعدة من المنهج','Choose a grammar topic'),pair('اكتب اسم القاعدة بالعربية أو الإنجليزية.','Enter a grammar topic in Arabic or English.'),[],[link('grammar',pair('جميع القواعد','All grammar topics'))]);return reply(pair(g.ar,g.en),pair(g.explainAr+'\n'+g.formula,g.explainEn+'\n'+g.formula),g.examples,[link('grammar',pair(g.ar,g.en),'',g.id)]);}
 if(mode==='writing'){const x=templateRows.find(x=>x.id===input);if(!x)return reply(pair('اختر نوع المراسلة','Select a writing template'),pair('اختر قالباً جاهزاً، ثم استبدل الحقول بين الأقواس بتفاصيلك الحقيقية.','Choose a template, then replace bracketed fields with your actual details.'));return reply(x.label,pair(x.ar,'Editable template. Replace all bracketed fields and verify facts before sending.'),[],[],'Subject: '+x.subject+'\n\n'+x.body);}
 if(mode==='conversation'){const c=findText(conversations,input,x=>[x.en,x.ar,x.id.replace(/-/g,' ')])[0];if(!c)return reply(pair('اختر محادثة','Choose a conversation'),pair('يمكنك اختيار سيناريو من المحادثات الموجودة.','Select an existing dialogue scenario.'),[],[link('conversations',pair('المحادثات','Conversations'))]);return reply(pair(c.ar,c.en),pair('استمع إلى نموذج الحوار ثم جرّب أحد الأدوار في الدرس.','Listen to the model dialogue, then practice either role in the lesson.'),c.lines.map(l=>({en:l.en,ar:l.ar})),[link('conversations',pair(c.ar,c.en),'',c.id)]);}
 const stats=errorSummary(e,now),pr=profile(p,e,now);
 if(mode==='analysis'){const examples=stats.words.flatMap(([id,n])=>{const w=studyEntry(id);return w?[{en:w.english+' ('+n+')',ar:w.arabic+' — إجابات خاطئة / wrong answers'}]:[];});const links=stats.grammar.flatMap(x=>{const g=grammarTopics.find(t=>t.id===x.id);return g?[link('grammar',pair(g.ar+' ('+x.wrong+')',g.en+' ('+x.wrong+')'),'',g.id)]:[];}).map(x=>({...x,scope:''}));return reply(pair('تحليل أخطائك','Your error analysis'),pair('آخر 7 أيام: '+stats.attempts+' محاولة مفردات، '+stats.wrong+' خاطئة. التدريب المخصص والقراءة: '+stats.practice+' إجابة، '+stats.practiceWrong+' خاطئة. تشمل القواعد المحاولات الحالية والتدريب المخصص. لا يكفي غياب الأخطاء لإثبات الإتقان.','Last 7 days: '+stats.attempts+' vocabulary attempts, '+stats.wrong+' incorrect. Personal practice and reading: '+stats.practice+' answers, '+stats.practiceWrong+' incorrect. Grammar links include current attempts and personalized practice. No errors does not prove mastery.'),examples,[...links,link('progress',pair('لوحة التقدم','Progress'))]);}
 const priority:readonly [string,string]=pr.weak?skillNames[pr.weak]:['تعلم متوازن','Balanced learning'];
 return reply(pair('توصياتك الشخصية','Your learning recommendations'),pair('المستوى المقترح: '+pr.level+' · الأولوية: '+priority[0]+' · المراجعات المستحقة: '+e.due.length+'. '+(pr.source==='starter'?'ابدأ باختبار المستوى أو المستوى A1.':'تابع خطتك اليومية.'),'Suggested level: '+pr.level+' · Priority: '+priority[1]+' · Due reviews: '+e.due.length+'. '+(pr.source==='starter'?'Take the placement test or start at A1.':'Continue your daily plan.')),[],[link('learning-plan',pair('خطتي التعليمية','My learning plan')),link('review',pair('المراجعة الذكية','Smart review')),link('placement',pair('اختبار المستوى','Placement test')),...(pr.weak==='reading'?[link('reading',pair('تدريب القراءة','Reading practice'))]:pr.weak==='grammar'?[link('grammar',pair('القواعد','Grammar'))]:pr.weak==='communication'||pr.weak==='listening'?[link('conversations',pair('المحادثات','Conversations'))]:[])]);
}
export function makeAssistantQuiz(e:Evidence,p:Preferences,now:number,previous:readonly Quiz[]=[]):Quiz{
 const pr=profile(p,e,now),errors=errorSummary(e,now),wrongWords=new Set(errors.words.map(w=>w[0])),wrongGrammar=new Set(errors.grammar.map(g=>g.id)),seen=new Set(previous.slice(-2).flatMap(q=>q.ids));
 const wrong=(q:typeof currentPractice[number])=>Number(q.entryId!==undefined&&wrongWords.has(q.entryId)||q.topicId!==undefined&&wrongGrammar.has(q.topicId));
 const ordered=currentPractice.slice().sort((a,b)=>wrong(b)-wrong(a)||Number(b.skill===pr.weak)-Number(a.skill===pr.weak)||Number(seen.has(a.id))-Number(seen.has(b.id))||Math.abs(levels.indexOf(a.level)-levels.indexOf(pr.skillLevel(a.skill)))-Math.abs(levels.indexOf(b.level)-levels.indexOf(pr.skillLevel(b.skill)))||a.id.localeCompare(b.id));
 const chosen:typeof currentPractice=[];
 const add=(q:typeof currentPractice[number]|undefined)=>{if(q&&chosen.length<quizSize&&!chosen.some(x=>x.id===q.id))chosen.push(q);};
 if(pr.weak){ordered.filter(q=>q.skill===pr.weak).slice(0,2).forEach(add);}
 ordered.filter(q=>wrong(q)>0).slice(0,2).forEach(add);
 for(const skill of skills){if(!chosen.some(q=>q.skill===skill))add(ordered.find(q=>q.skill===skill));}
 ordered.forEach(add);
 return {ids:chosen.map(q=>q.id),answers:[],at:now,answeredAt:[]};
}
export function quizScore(q:Quiz){return q.answers.filter((a,i)=>a===practiceById.get(q.ids[i])?.answer).length;}
const obj=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x);
const str=(x:unknown,n:number):x is string=>typeof x==='string'&&x.length<=n&&x.trim().length>0;
const validPair=(x:unknown):x is Pair=>obj(x)&&str(x.ar,6000)&&str(x.en,6000);
const time=(x:unknown):x is number=>typeof x==='number'&&Number.isFinite(x)&&x>=0&&x<=MAX_STORED_TIME;
function validLink(x:unknown){if(!obj(x)||!str(x.tab,40)||typeof x.scope!=='string'||typeof x.id!=='string'||!validPair(x.label))return false;const r=normalizeRoute(x.tab,x.scope,x.id);return r.tab===x.tab&&r.scope===x.scope&&r.lessonId===x.id;}
function validReply(x:unknown){return obj(x)&&validPair(x.title)&&validPair(x.body)&&Array.isArray(x.examples)&&x.examples.length<=10&&x.examples.every(validPair)&&Array.isArray(x.links)&&x.links.length<=6&&x.links.every(validLink)&&(x.copy===undefined||str(x.copy,6000));}
function validQuiz(x:unknown,finished:boolean):x is Quiz{if(!obj(x)||!time(x.at)||!Array.isArray(x.ids)||x.ids.length!==quizSize||new Set(x.ids).size!==quizSize||!x.ids.every(id=>typeof id==='string'&&practiceById.has(id))||!Array.isArray(x.answers)||x.answers.length>(finished?quizSize:quizSize-1)||(finished&&x.answers.length!==quizSize))return false;if(x.answeredAt!==undefined&&(!Array.isArray(x.answeredAt)||x.answeredAt.length!==x.answers.length||!x.answeredAt.every((a,i,all)=>time(a)&&a>=(x.at as number)&&(i===0||a>=all[i-1]))))return false;if(x.finishedAt!==undefined&&(!finished||!time(x.finishedAt)||x.finishedAt<(x.at as number)||(Array.isArray(x.answeredAt)&&x.finishedAt<(x.answeredAt.at(-1)??0))))return false;const ids=x.ids as string[];return x.answers.every((a,i)=>Number.isInteger(a)&&a>=0&&a<practiceById.get(ids[i])!.options.length);}
export function validAssistant(x:unknown):x is AssistantState{return obj(x)&&Array.isArray(x.history)&&x.history.length<=maxHistory&&x.history.every(h=>obj(h)&&assistantModes.some(m=>m===h.mode)&&str(h.input,maxInput)&&time(h.at)&&validReply(h.reply))&&(x.quiz===null||validQuiz(x.quiz,false))&&Array.isArray(x.results)&&x.results.length<=20&&x.results.every(q=>validQuiz(q,true));}
export function addExchange(s:AssistantState,mode:AssistantMode,input:string,e:Evidence,p:Preferences,now:number):AssistantState{const clean=input.trim();if(!assistantModes.includes(mode)||!str(clean,maxInput)||!time(now))return s;const h={mode,input:clean,at:now,reply:answerAssistant(mode,clean,e,p,now)};return {...s,history:[...s.history,h].slice(-maxHistory)};}
export function startQuiz(s:AssistantState,e:Evidence,p:Preferences,now:number){return s.quiz||!time(now)?s:{...s,quiz:makeAssistantQuiz(e,p,now,s.results)};}
export function submitQuiz(s:AssistantState,id:string,index:number,choice:number,now=Date.now()):AssistantState{const q=s.quiz;if(!q||!time(now)||now<q.at||now<(q.answeredAt?.at(-1)??0)||q.answers.length!==index||q.ids[index]!==id||!Number.isInteger(choice)||choice<0||choice>=(practiceById.get(id)?.options.length??0))return s;const next={...q,answers:[...q.answers,choice],...(q.answeredAt?{answeredAt:[...q.answeredAt,now]}:{})};return next.answers.length===quizSize?{...s,quiz:null,results:[...s.results,{...next,finishedAt:now}].slice(-20)}:{...s,quiz:next};}
