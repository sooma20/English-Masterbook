import {ClassicHomeOverview} from './design/ClassicHomeOverview';
import {lazy} from 'react';
import {GraduationCap,ChevronLeft,ChartNoAxesColumn,Target} from 'lucide-react';
import {entries} from './data';
import {paths,pool,byId,activeEntries,type AppController} from './useApp';
import {ActivityPanel} from './integration/ActivityPanel';
import {HomeOverview} from './design/HomeOverview';
import {LearningHub} from './design/LearningHub';
import {GrammarSummary,ConversationSummary,PlacementSummary,LearningPlanSummary,AssistantSummary} from './design/Summaries';
const ProgressPage=lazy(()=>import('./curriculum/ProgressPage').then(m=>({default:m.ProgressPage})));
export function DashboardPages({app,classic=false}:{app:AppController;classic?:boolean}){
 const {tab, t,lastLesson,positions,now,plan,stats,goals,m,established,saved,speak,toggle,go,grammar,conversations,placement,learningPlan,learningEvidence,cards,attempts,setGoals,cat,reviews,legacy,weak}=app;
 return <>
{tab==='home'&&(classic?<ClassicHomeOverview app={app}/>:<HomeOverview app={app}/>)}
{tab==='learn'&&<LearningHub app={app}/>}
{tab==='progress'&&<><ActivityPanel integration={app.integration} t={t}/><GrammarSummary progress={grammar} t={t} open={()=>go('grammar')}/><ConversationSummary progress={conversations} t={t} open={()=>go('conversations')}/><PlacementSummary state={placement} t={t} open={()=>go('placement')}/><LearningPlanSummary state={learningPlan} evidence={learningEvidence} now={now} t={t} open={()=>go('learning-plan')}/><AssistantSummary t={t} open={()=>go('assistant')}/><ProgressPage stats={stats} goals={goals} setGoals={setGoals} t={t} cat={cat} open={(c,id)=>go('lesson',c,id)}/><section className="page-intro"><h2 className="icon-heading"><GraduationCap size={24} aria-hidden="true"/>{t('تقدم التعلم','Learning progress')}</h2><p>{t('التمارين','Exercises')}: {attempts.length} · {t('الدقة','Accuracy')}: {attempts.length?Math.round(100*attempts.filter(a=>a.correct).length/attempts.length)+'%':'—'}</p><p>{t('جديدة','New')}: {activeEntries.filter(e=>!cards.has(e.id)).length} · {t('قيد التعلم','Learning')}: {activeEntries.filter(e=>cards.has(e.id)).length-established} · {t('مستقرة','Established')}: {established}</p><progress max={activeEntries.length} value={established}/><small>{t('إحصاءات العناصر النشطة فقط؛ تبقى العناصر المؤرشفة محفوظة في المكتبة.','Active entries only; archived entries remain saved in the library.')}</small><small>{t('مستقرة: ثلاث مراجعات على الأقل وثبات مقدر 21 يومًا أو أكثر. ليست شهادة إتقان.','Established: at least three reviews and estimated stability of 21 days or more. Not certified mastery.')}</small><p>{reviews.length} {t('مراجعة مسجلة','logged reviews')} · {legacy.filter(e=>e.kind==='quiz').length} {t('محاولة اختبار','quiz attempts')}</p></section><section><h2 className="icon-heading"><ChartNoAxesColumn size={22} aria-hidden="true"/>{t('التقدم حسب الفئة','Category progress')}</h2>{paths.map(([c])=>{const items=entries.filter(e=>e.category===c),done=items.filter(e=>cards.has(e.id)).length;return <div key={c} className="category"><p>{cat(c)} <span>{done}/{items.length}</span></p><progress max={items.length} value={done}/></div>})}</section><section><h2 className="icon-heading"><Target size={22} aria-hidden="true"/>{t('كلمات تحتاج انتباهك','Words needing attention')}</h2>{weak.length?weak.map(e=><p key={e.id}><b lang="en">{byId.get(e.id)?.english}</b> · {e.forgot} {t('محاولات غير ناجحة','unsuccessful attempts')}</p>):<p>{t('لا توجد محاولات غير ناجحة مسجلة بعد.','No unsuccessful attempts logged yet.')}</p>}</section></>}
 </>;
}
