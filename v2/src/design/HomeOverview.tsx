import {lazy,Suspense,useState} from 'react';
import {loadExamples} from '../curriculum/examples';
import {WelcomeHero,DashboardVoices,FeaturedListening,DashboardProgress} from './DashboardWidgets';
import {InlineAudioButton,InlineSpokenText} from '../audio/LiveAudioPlayer';
import {BookOpen,RefreshCw,Target,Volume2,Bookmark,CalendarDays,ArrowRight,GraduationCap,Brain} from 'lucide-react';
import {dailyWord,nextLesson} from './home';
import {dayKey} from '../curriculum/progress';
import {dailyProgress,scheduled} from '../learning-plan/engine';
import {placementResult} from '../placement/engine';
import {planStatus} from './ui-model';
import {Panel,SectionHeader,Meter,Metric} from './Ui';
import type {AppController} from '../useApp';
const DailyExample=lazy(async()=>{await loadExamples();return import('./DailyExample').then(m=>({default:m.DailyExample}));});
function DailyExampleToggle({id,t}:{id:number;t:(ar:string,en:string)=>string}){
 const [visible,V]=useState(false);
 return <>{!visible?<button className="quick-action daily-example-toggle" onClick={()=>V(true)}>{t('عرض مثال الاستخدام','Show usage example')}</button>:<Suspense fallback={<p role="status">{t('جارٍ تحميل المثال…','Loading example…')}</p>}><DailyExample id={id} t={t}/></Suspense>}</>;
}
export function HomeOverview({app}:{app:AppController}){
 const {t,lastLesson,positions,now,plan,stats,goals,saved,speak,toggle,go,learningPlan,learningEvidence,placement}=app;
 const last=nextLesson(lastLesson,positions,stats.lessons),word=dailyWord(new Date(now)),day=learningPlan.days.find(d=>d.day===dayKey(new Date(now))),daily=day?dailyProgress(day,learningEvidence,now):null;
 const status=planStatus(learningPlan.enabled,daily?.total,daily?.completed,scheduled(new Date(now),learningPlan.preferences)),latest=placement.history.at(-1),estimated=latest?placementResult(latest).level:null;
 const date=new Intl.DateTimeFormat(app.lang==='ar'?'ar-SA-u-ca-gregory-nu-latn':'en-GB',{weekday:'long',day:'numeric',month:'long'}).format(new Date(now));
 const title=status==='complete'?t('أكملت خطة اليوم','Today’s plan complete'):status==='rest'?t('يوم راحة','Rest day'):status==='inactive'?t('أنشئ خطتك الشخصية','Create your personal plan'):t('خطتك لهذا اليوم','Your plan for today');
 return <div className="home-dashboard new-home-dashboard">
 <WelcomeHero app={app}/>
 <SectionHeader title={t("تعلمك اليوم","Your learning today")}/><div className="dashboard-continuation">
 <Panel className="today-panel"><div className="today-top"><small><CalendarDays size={17} aria-hidden="true"/> {date}</small><span>{t('خطة التعلم','Learning plan')}</span></div><h2>{title}</h2>
 {status==='active'||status==='complete'?<><div className="today-count"><strong dir="ltr">{daily!.completed}<span>/{daily!.total}</span></strong><small>{t('مهام مكتملة','tasks complete')}</small></div><Meter value={daily!.completed} total={daily!.total} label={t('إنجاز الخطة','Plan completion')}/><p>{day!.level} · {day!.preferences.minutes} {t('دقيقة مخططة','planned minutes')}</p></>:<p>{status==='rest'?t('يمكنك المراجعة أو استكشاف المحتوى.','Review or explore if you like.'):status==='empty'?t('لا توجد مهام متاحة في خطة اليوم.','No tasks are available in today’s plan.'):status==='pending'?t('افتح خطتك لتجهيز مهام اليوم.','Open your plan to prepare today’s tasks.'):t('حدد مستواك ووقتك المتاح واحصل على مهام تناسبك.','Set your level and available time for a personalized schedule.')}</p>}
 <button type="button" className="today-cta" onClick={()=>go('learning-plan')}>{status==='inactive'?t('إعداد الخطة','Set up plan'):t('فتح خطة اليوم','Open today’s plan')}<ArrowRight className="directional" size={18}/></button></Panel>
 <div className="ui-metrics-grid"><Metric icon={RefreshCw} label={t('مراجعات مستحقة','Due reviews')} value={plan.due.length} detail={plan.fresh.length+' '+t('جديدة','new')} onClick={()=>go('review')}/><Metric icon={Target} label={t('هدف المفردات','Vocabulary goal')} value={stats.today+'/'+goals.daily} detail={t('عناصر اليوم','Today’s entries')} onClick={()=>go('progress')}/><Metric icon={GraduationCap} label={t('المستوى التقديري','Estimated level')} value={estimated??'—'} detail={placement.session?t('اختبار جارٍ','Test in progress'):estimated?t('آخر تقييم','Latest assessment'):t('ابدأ التقييم','Take a test')} onClick={()=>go('placement')}/></div>
 <Panel className="resume-panel"><SectionHeader title={t('درسُك التالي','Your next lesson')}/>{last?<><div className="resume-detail"><span className="ui-icon"><BookOpen size={23}/></span><div><h3>{t(last.unit.ar,last.unit.en)}</h3><small>{last.unit.level} · {t('الدرس','Lesson')} {last.number} · <b dir="ltr">{last.position+1}/{last.lesson.entryIds.length}</b></small></div></div><Meter value={last.position+1} total={last.lesson.entryIds.length} label={t('موضعك في الدرس','Lesson position')}/></>:<p>{t('أكملت جميع دروس المفردات الحالية. تابع المراجعة أو استكشف مركز التعلم.','All current vocabulary lessons are complete. Continue reviewing or explore the learning hub.')}</p>}</Panel>
 </div>
 <SectionHeader title={t("تقدمك وتدريبك","Progress and practice")}/><div className="dashboard-main-grid"><DashboardProgress app={app}/><FeaturedListening app={app}/><DashboardVoices app={app}/></div>
 <div className="home-practice-group">
 {word&&<Panel className="daily-word"><SectionHeader title={t('كلمة اليوم','Word of the day')}><div className="daily-word-actions"><InlineAudioButton text={word.english} t={t} className="icon-button audio" size={20} iconOnly/><button className="icon-button bookmark" aria-label={t('حفظ الكلمة','Save word')} aria-pressed={!!saved[word.id]} onClick={()=>toggle(word.id)}><Bookmark size={20} fill={saved[word.id]?'currentColor':'none'}/></button></div></SectionHeader><h3 lang="en" dir="ltr"><InlineSpokenText text={word.english}/></h3><p lang="ar" dir="rtl">{word.arabic}</p><DailyExampleToggle key={word.id} id={word.id} t={t}/></Panel>}
 </div><button className="ui-wide-link" onClick={()=>go('learn')}><span className="ui-icon"><BookOpen size={22}/></span><span><strong>{t('مركز التعلم','Learning hub')}</strong><small>{t('القواعد، المحادثات، المساعد والمسارات','Grammar, conversations, assistant and paths')}</small></span><ArrowRight className="directional" size={18}/></button>
 </div>;
}
