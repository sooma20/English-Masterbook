import {lazy,Suspense,useState} from 'react';
import {loadExamples} from '../curriculum/examples';
import {WelcomeHero,FeaturedListening} from './DashboardWidgets';
import {InlineAudioButton,InlineSpokenText} from '../audio/LiveAudioPlayer';
import {BookOpen,RefreshCw,Bookmark,CalendarDays,ArrowRight,GraduationCap,Headphones,MessageCircle,Pencil,CheckCircle2,ChevronRight} from 'lucide-react';
import {dailyWord} from './home';
import {entries} from '../data';
const wordById=new Map(entries.map(e=>[e.id,e]));
import {dayKey} from '../curriculum/progress';
import {dailyProgress,scheduled,taskRoute} from '../learning-plan/engine';
import {placementResult} from '../placement/engine';
import {planStatus} from './ui-model';
import {Panel,SectionHeader,Meter} from './Ui';
import type {AppController} from '../useApp';
const DailyExample=lazy(async()=>{await loadExamples();return import('./DailyExample').then(m=>({default:m.DailyExample}));});
function DailyExampleToggle({id,t}:{id:number;t:(ar:string,en:string)=>string}){
 const [visible,V]=useState(false);
 return <>{!visible?<button className="quick-action daily-example-toggle" onClick={()=>V(true)}>{t('عرض مثال الاستخدام','Show usage example')}</button>:<Suspense fallback={<p role="status">{t('جارٍ تحميل المثال…','Loading example…')}</p>}><DailyExample id={id} t={t}/></Suspense>}</>;
}

export function HomeOverview({app}:{app:AppController}){
 const {t,now,plan,stats,saved,toggle,go,learningPlan,learningEvidence,placement}=app;
 const word=dailyWord(new Date(now)),today=dayKey(new Date(now)),day=learningPlan.days.find(d=>d.day===today),daily=day?dailyProgress(day,learningEvidence,now):null;
 const status=planStatus(learningPlan.enabled,daily?.total,daily?.completed,scheduled(new Date(now),learningPlan.preferences)),latest=placement.history.at(-1),estimated=latest?placementResult(latest).level:null;
 const date=new Intl.DateTimeFormat(app.lang==='ar'?'ar-SA-u-ca-gregory-nu-latn':'en-GB',{weekday:'long',day:'numeric',month:'long'}).format(new Date(now));
 const labels={review:['المراجعة الذكية','Smart review'],vocabulary:['دراسة المفردات','Vocabulary study'],grammar:['القواعد','Grammar practice'],conversation:['المحادثة','Conversation practice'],practice:['تمارين المفردات','Vocabulary practice'],reading:['القراءة','Reading'],independent:['الفهم المستقل','Independent comprehension']} as const;
 return <div className="home-dashboard new-home-dashboard lx-home">
 <WelcomeHero app={app}/>
 <div className="lx-home-actions">
 <button className="lx-status-link" onClick={()=>go('review')}><RefreshCw size={20}/><span><strong>{plan.due.length} {t('مستحقة','due reviews')}</strong><small>{plan.fresh.length} {t('جديدة اليوم','new today')}</small></span><ChevronRight className="directional" size={18}/></button>
 <button className="lx-status-link" onClick={()=>go('placement')}><GraduationCap size={20}/><span><strong>{estimated??t('حدد مستواك','Find your level')}</strong><small>{t('المستوى التقديري','Estimated CEFR level')}</small></span><ChevronRight className="directional" size={18}/></button>
 </div>
 <Panel className="lx-today" label={t('مهام اليوم','Today’s tasks')}><SectionHeader title={t('مهام اليوم','Today’s tasks')} action={{label:t('خطتي','My plan'),onClick:()=>go('learning-plan')}}/><small className="lx-muted">{date}</small>
 {daily&&day?(daily.total>0?<><div className="lx-summary-line"><strong>{daily.completed}/{daily.total} {t('مكتملة','complete')}</strong><small>{day.preferences.minutes} {t('دقيقة مخططة','planned minutes')}</small></div><Meter value={daily.completed} total={daily.total} label={t('إنجاز الخطة','Plan completion')}/><div className="lx-task-list">{daily.tasks.map(task=>{const route=taskRoute(task,day.day);return <button key={task.kind} className="lx-task" onClick={()=>go(route.tab,route.scope,route.id,route.mode,route.reviewDay,route.entryId)}><span className={'ui-icon'+(task.complete?' lx-done':'')}>{task.complete?<CheckCircle2 size={20}/>:<CalendarDays size={20}/>}</span><span><strong>{route.entryId!==undefined?t('تدريب مخصص للكلمة','Targeted word practice'):t(labels[task.kind][0],labels[task.kind][1])}</strong>{route.entryId!==undefined&&<small lang="en" dir="ltr">{wordById.get(route.entryId)?.english}</small>}<small>{t(route.ar,route.en)} · {task.minutes} {t('د','min')}</small></span><small className="lx-task-count" dir="ltr">{task.count}/{task.target}</small><ChevronRight className="directional" size={17}/></button>})}</div></>:<p>{t('لا توجد مهام متاحة اليوم.','No tasks available today.')}</p>):<><p>{status==='inactive'?t('أنشئ خطة تناسب وقتك ومستواك.','Create a plan for your time and level.'):status==='rest'?t('يوم راحة — يمكنك متابعة التعلم متى أردت.','Rest day — you can still learn whenever you like.'):t('افتح خطتك لتجهيز مهام اليوم.','Open your plan to prepare today’s tasks.')}</p><button className="primary" onClick={()=>go('learning-plan')}>{status==='inactive'?t('إعداد الخطة','Set up plan'):t('فتح خطة اليوم','Open today’s plan')}</button></>}
 </Panel>
 <section className="lx-quick-practice" aria-label={t('تدريب سريع','Quick practice')}><SectionHeader title={t('تدريب سريع','Quick practice')} action={{label:t('كل المهارات','All skills'),onClick:()=>go('learn')}}/><div className="lx-quick-grid">{([{icon:Headphones,ar:'استماع',en:'Listening',action:()=>go('exercise','','','listening')},{icon:MessageCircle,ar:'محادثة',en:'Conversation',action:()=>go('conversations')},{icon:Pencil,ar:'كتابة',en:'Writing',action:()=>go('exercise','','','translation')}] as const).map(x=><button key={x.en} onClick={x.action}><x.icon size={24}/><strong>{t(x.ar,x.en)}</strong></button>)}</div><details className="lx-listen-preview"><summary>{t('استماع مباشر','Live listening preview')}</summary><FeaturedListening app={app}/></details></section>
 {word&&<Panel className="daily-word"><SectionHeader title={t('كلمة اليوم','Word of the day')}><div className="daily-word-actions"><InlineAudioButton text={word.english} t={t} className="icon-button audio" size={20} iconOnly/><button className="icon-button bookmark" aria-label={t('حفظ الكلمة','Save word')} aria-pressed={!!saved[word.id]} onClick={()=>toggle(word.id)}><Bookmark size={20} fill={saved[word.id]?'currentColor':'none'}/></button></div></SectionHeader><h3 lang="en" dir="ltr"><InlineSpokenText text={word.english}/></h3><p lang="ar" dir="rtl">{word.arabic}</p><DailyExampleToggle key={word.id} id={word.id} t={t}/></Panel>}
 <button className="ui-wide-link lx-progress-link" onClick={()=>go('progress')}><span className="ui-icon"><BookOpen size={22}/></span><span><strong>{t('تقدمك','Your progress')}</strong><small><b className="home-lesson-count" dir="ltr">{stats.completed}/{stats.lessons.length}</b> {t('درس مكتمل','lessons complete')} · <b dir="ltr">{stats.xp} XP</b></small></span><ArrowRight className="directional" size={18}/></button>
 </div>;
}
