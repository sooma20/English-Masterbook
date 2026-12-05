import {InlineAudioProvider} from './audio/LiveAudioPlayer';
import {lazy,Suspense,useEffect,useRef} from 'react';
import {AppHeader,BottomNav,DesktopNav} from './design/AppShell';
import {PwaStatus} from './design/PwaStatus';
import {BackupReminder} from './design/BackupReminder';
import {DashboardPages} from './DashboardPages';
import {FeaturePages} from './FeaturePages';
import {useApp} from './useApp';
import {dataStore} from './storage';
import {loadExamples} from './curriculum/examples';
const VocabularyPages=lazy(()=>import('./VocabularyPages').then(m=>({default:m.VocabularyPages})));
const VocabularyWithExamples=lazy(async()=>{await loadExamples();return import('./VocabularyPages').then(m=>({default:m.VocabularyPages}));});
export function App(){
 const app=useApp(),{tab,t,stats,learningStreak,go,error}=app;
 const openSearch=()=>{go('search');requestAnimationFrame(()=>document.querySelector<HTMLInputElement>('.search-field input')?.focus())};
 const searchRef=useRef(openSearch);searchRef.current=openSearch;
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchRef.current();}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[]);
 const priorRoute=useRef('');useEffect(()=>{const route=tab+':'+app.scope+':'+app.lessonId;if(priorRoute.current&&priorRoute.current!==route&&tab!=='search')document.getElementById('page-title')?.focus({preventScroll:true});priorRoute.current=route;},[tab,app.scope,app.lessonId]);
 return <InlineAudioProvider player={app.audio}><main data-route={tab} className="app-layout modern-layout"><AppHeader tab={tab} t={t} xp={stats.xp} streak={learningStreak} level={stats.level} due={app.plan.due.length} go={go} search={openSearch}/>
 <DesktopNav tab={tab} t={t} go={go}/>
 <PwaStatus t={t} settings={tab==='settings'}/>
 {(!dataStore.writable||dataStore.unavailable)&&<section role="alert" className="error"><p>{dataStore.unavailable?t('التخزين المحلي غير متاح.','Local storage is unavailable.'):t('النافذة للقراءة فقط: أغلق النوافذ الأخرى وأعد التحميل. إذا استمرت الرسالة، استخدم متصفحاً يدعم Web Locks.','Read-only window: close other windows and reload. If this persists, use a browser supporting Web Locks.')}</p><button className="quick-action" onClick={()=>window.location.reload()}>{t('إعادة التحميل','Reload')}</button></section>}
 {dataStore.invalidKeys.length>0&&<section role="alert" className="error"><p>{t('تم اكتشاف بيانات تالفة. لم تُحذف؛ احفظ نسخة الاسترداد قبل المتابعة.','Invalid data detected. It has not been deleted; save a recovery copy before proceeding.')}</p><small dir="ltr">{dataStore.invalidKeys.join(', ')}</small><button className="quick-action" onClick={()=>go('backup')}>{t('حماية البيانات','Data protection')}</button></section>}
 {dataStore.pending&&<section role="alert" className="error"><p>{t('توجد معاملة تخزين معلقة. احتفظ بنسخة الاسترداد وأغلق النوافذ الأخرى ثم أعد التحميل.','A storage transaction is pending. Save a recovery copy, close other windows, then reload.')}</p><button className="quick-action" onClick={()=>go('backup')}>{t('حماية البيانات','Data protection')}</button></section>}
 {error&&<p role="alert" className="error">{error}</p>}
 <div className="app-content" id="main-content">{tab==='home'&&<BackupReminder app={app}/>}<Suspense fallback={<section className="empty-state" role="status">{t('جارٍ تحميل القسم','Loading section…')}</section>}>
 {(tab==='home'||tab==='learn'||tab==='progress')&&<DashboardPages app={app}/>}
 {['path','review','quiz'].includes(tab)&&<VocabularyPages app={app}/>}
 {['lesson','exercise','library','favorites','search'].includes(tab)&&<VocabularyWithExamples app={app}/>}
 <FeaturePages app={app}/>
 </Suspense></div>
 <BottomNav tab={tab} t={t} go={go}/></main></InlineAudioProvider>;
}
