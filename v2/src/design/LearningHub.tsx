import {BookOpen,GraduationCap,MessageCircle,Brain,CircleHelp,Target,Bot,Bookmark,RefreshCw,CalendarDays,ChevronLeft} from 'lucide-react';
import {paths,pool,type AppController} from '../useApp';
import {grammarStats} from '../grammar/progress';
import {conversationStats} from '../conversations/progress';
import {placementResult} from '../placement/engine';
import {learningDestinations} from './ui-model';
import {Panel,SectionHeader,FeatureTile} from './Ui';
const icons={reading:BookOpen,library:BookOpen,grammar:GraduationCap,conversations:MessageCircle,exercise:Brain,quiz:CircleHelp,placement:Target,assistant:Bot,favorites:Bookmark};
export function LearningHub({app}:{app:AppController}){
 const {t,go,cards,grammar,conversations,placement,saved,assistant,plan}=app;
 const gs=grammarStats(grammar),cs=conversationStats(conversations),latest=placement.history.at(-1),level=latest?placementResult(latest).level:null;
 const meta={reading:app.integration.reading+'/'+10+' '+t('مكتمل','complete'),library:pool('').length+' '+t('عنصر نشط','active entries'),grammar:gs.completed+'/'+gs.total+' '+t('مكتمل','complete'),conversations:cs.completed+'/'+cs.total+' '+t('مكتمل','complete'),exercise:t('٧ أنماط','7 modes'),quiz:t('ابدأ اختباراً','Start a quiz'),placement:placement.session?t('اختبار جارٍ','Test in progress'):level??t('لم يتم التقييم','Not assessed'),assistant:assistant.quiz?t('تمرين جارٍ','Practice in progress'):t('دون اتصال','Offline'),favorites:Object.values(saved).filter(Boolean).length+' '+t('محفوظ','saved')};
 return <div className="learn-hub"><Panel className="ui-intro"><h2>{t('تعلّم بطريقتك','Learn your way')}</h2><p>{t('اختر مهارة أو تابع مسارًا من المنهج. يمكنك الوصول إلى جميع أدوات التعلم هنا.','Choose a skill or continue a curriculum path. All learning tools are here.')}</p><div className="ui-shortcuts"><button className="quick-action" onClick={()=>go('review')}><RefreshCw size={19}/>{t('المراجعة الذكية','Smart review')}<span className="ui-meta">{plan.due.length}</span></button><button className="quick-action" onClick={()=>go('learning-plan')}><CalendarDays size={19}/>{t('خطتي التعليمية','My plan')}</button></div></Panel>
 <SectionHeader title={t('أقسام التعلم','Learning tools')} action={{label:t('بحث','Search'),onClick:()=>go('search')}}/>
 <div className="ui-feature-grid">{learningDestinations.map(d=><FeatureTile key={d.id} icon={icons[d.id]} title={t(d.ar,d.en)} description={t(d.descriptionAr,d.descriptionEn)} meta={meta[d.id]} onClick={()=>go(d.id)}/>)}</div>
 <div id="home-paths" className="paths-heading"><h2>{t('مسارات التعلم','Learning paths')}</h2><GraduationCap size={24}/></div><p className="paths-subtitle">{t('اختر المسار الذي تريد تطويره','Choose your learning path')}</p><div className="paths-list">{paths.map(([key,a,e,Icon,color,bg])=>{const items=pool(key),done=items.filter(v=>cards.has(v.id)).length,pct=items.length?Math.round(done/items.length*100):0;return <button className="path-card" key={key} onClick={()=>go('path',key)}><div className="path-row"><span className="path-icon" style={{'--path-color':color,'--path-bg':bg} as import('react').CSSProperties}><Icon size={25}/></span><span className="path-label"><strong>{t(a,e)}</strong><small>{t(e,a)} · {items.length}</small></span><ChevronLeft className="path-chevron" size={19}/></div><div className="path-progress"><progress aria-label={t('نسبة العناصر التي بدأت مراجعتها','Reviewed entry coverage')} max={Math.max(1,items.length)} value={done}/><small>{pct}%</small></div></button>})}</div>
 </div>;
}
