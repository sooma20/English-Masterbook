import {useState,useRef} from 'react';
import {ArrowRight,ArrowLeft,Bookmark,CheckCircle2,BookOpen,RefreshCw} from 'lucide-react';
import {InlineAudioButton,InlineSpokenText} from '../audio/LiveAudioPlayer';
import {Panel,Meter} from './Ui';
import {resumeLesson} from './home';
import type {AppController} from '../useApp';
export function FocusedLesson({app}:{app:AppController}){
 const {lesson,studied,position,positions,Positions,persist,study,t,scope,cat,saved,toggle,markStudied,go,stats,audio}=app;
 const [summary,Summary]=useState(false);const advancing=useRef(false);
 if(!lesson||!studied)return null;
 const total=lesson.entryIds.length,last=position===total-1,coverage=stats.lessons.find(l=>l.id===lesson.id),covered=coverage?.covered??0,unit=resumeLesson(lesson.id,positions)?.unit;
 function move(n:number){if(!lesson||n<0||n>=lesson.entryIds.length)return;if(persist('em-lesson-positions-v1',{...positions,[lesson.id]:n})){audio.stop();Positions({...positions,[lesson.id]:n});Summary(false);window.scrollTo(0,0);}}
 function advance(){
  if(advancing.current||!lesson||!studied)return;advancing.current=true;
  try{if(markStudied(studied.id,last?undefined:position+1)){audio.stop();if(last)Summary(true);window.scrollTo(0,0);}}finally{advancing.current=false;}
 }
 return <div className="lx-lesson">
 <div className="lx-lesson-top"><button className="back-path" onClick={()=>go('path',scope)}>{t('العودة للمسار','Back to path')}</button><small>{unit?.level} · {unit?t(unit.ar,unit.en):cat(scope)}</small></div>
 <Panel className="lx-lesson-position"><div className="lx-summary-line"><strong>{summary?t('ملخص الدراسة','Study summary'):t('العنصر','Entry')+' '+(position+1)+'/'+total}</strong><small dir="auto">{covered}/{total} {t('مدروسة','studied')}</small></div><Meter value={covered} total={total} label={t('تغطية الدرس','Lesson coverage')}/></Panel>
 {summary?<Panel className="lx-lesson-summary"><CheckCircle2 size={40} aria-hidden="true"/><h2>{covered===total?t('أنهيت دراسة عناصر الدرس','You studied all lesson entries'):t('وصلت إلى نهاية عناصر الدرس','You reached the end of the lesson')}</h2><p>{covered}/{total} {t('عناصر مدروسة','entries studied')}</p><p>{covered===total?t('الخطوة التالية: التمرين. إكمال الدرس يعتمد أيضاً على نتائج التدريب.','Next: practice. Lesson completion also depends on exercise results.'):t('يمكنك العودة لدراسة العناصر المتبقية قبل التدريب.','You can return to study the remaining entries before practice.')}</p><button className="primary" onClick={()=>go('exercise',scope,lesson.id)}>{t('ابدأ تمارين الدرس','Start lesson exercises')}<ArrowRight className="directional" size={18}/></button><button className="quick-action" onClick={()=>{const seen=new Set(study.map(e=>e.id));const missing=lesson.entryIds.findIndex(id=>!seen.has(id));move(missing<0?0:missing);}}><BookOpen size={18}/>{t('العودة للدراسة','Return to study')}</button><button className="quick-action" onClick={()=>go('review',scope,lesson.id)}><RefreshCw size={18}/>{t('مراجعة الدرس الذكية','Smart lesson review')}</button></Panel>:<section className="study lesson-card lx-focused-card">
 <small className="chip">{cat(scope)} · {studied.wordType}</small><h2 lang="en" dir="ltr"><InlineSpokenText text={studied.english}/></h2><h3 lang="ar" dir="rtl">{studied.arabic}</h3>
 {studied.context&&<small>{t(studied.context.ar,studied.context.en)}</small>}
 <InlineAudioButton text={studied.english} t={t} size={20}/><button aria-pressed={!!saved[studied.id]} onClick={()=>toggle(studied.id)}><Bookmark size={18} fill={saved[studied.id]?'currentColor':'none'}/>{t('حفظ','Save')}</button>
 {studied.examples.length>0?<div className="lesson-examples"><h3>{t('أمثلة الاستخدام','Usage examples')}</h3>{studied.examples.map((ex,i)=><article key={i}><p lang="en" dir="ltr"><InlineSpokenText text={ex.en}/></p><p lang="ar" dir="rtl">{ex.ar}</p><InlineAudioButton text={ex.en} t={t} size={18} label={t('استمع للمثال','Listen to example')}/></article>)}</div>:<p>{t('لا توجد أمثلة لهذا العنصر حالياً.','No examples are available for this entry yet.')}</p>}
 <div className="lx-study-actions"><button className="primary lx-study-next" onClick={advance}>{last?t('إنهاء الدراسة','Finish study'):t('تمت الدراسة — التالي','Study & next')}<ArrowRight className="directional" size={18}/></button><div className="lx-secondary-row"><button disabled={position===0} onClick={()=>move(position-1)}><ArrowLeft className="directional" size={18}/>{t('السابق','Previous')}</button><button disabled={last} onClick={()=>move(position+1)}>{t('تخطي مؤقت','Skip for now')}</button></div></div>
 <button className="quick-action lx-log-only" onClick={()=>markStudied(studied.id)}>{study.some(e=>e.id===studied.id)?t('تمت الدراسة · تسجيل اليوم','Studied · log today'):t('تسجيل الدراسة فقط','Mark as studied')}</button>
 <details className="lx-study-tools"><summary>{t('أدوات الدرس','Lesson tools')}</summary><button className="quick-action" onClick={()=>go('exercise',scope,lesson.id)}>{t('تمارين الدرس','Lesson exercises')}</button><button className="quick-action" onClick={()=>go('review',scope,lesson.id)}>{t('مراجعة الدرس الذكية','Smart lesson review')}</button></details>
 </section>}
 </div>;
}
