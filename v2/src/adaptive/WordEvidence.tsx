import {useState,useMemo} from 'react';
import type {Attempt,Mode} from '../exercises/engine';
import type {Tab} from '../design/navigation';
import type {Translate} from '../design/Ui';
import {wordEvidence,evidenceDays,evidenceMinimum} from './word-evidence';
const labels:Record<Mode,[string,string]>={choice:['اختيار المعنى','Meaning choice'],blank:['إكمال الفراغ','Fill in the blank'],order:['ترتيب الكلمات','Word order'],translation:['الترجمة','Translation'],listening:['الاستماع','Listening'],dictation:['الإملاء','Dictation'],situation:['المواقف','Situations']};
const none:readonly Attempt[]=[];
function EvidenceBody({id,attempts=none,t,go}:{id:number;attempts?:readonly Attempt[];t:Translate;go:(tab:Tab,scope?:string,lesson?:string,mode?:Mode,reviewDay?:string,entryId?:number)=>void}){
 const {rows,recommendation}=useMemo(()=>wordEvidence(id,attempts),[id,attempts]);
 return <div className="lx-word-evidence-body">
 <small>{t('نتائج التدريب خلال آخر','Practice results over the last')} {evidenceDays} {t('يومًا','days')}. {t('النسبة بعد ثلاث محاولات على الأقل؛ ليست درجة إتقان.','Percentages require at least three attempts; not a mastery score.')}</small>
 {rows.map(row=><div key={row.mode} className="lx-word-evidence-row" data-mode={row.mode}>
 <span>{t(...labels[row.mode])}<small>{row.state==='untested'?t('لم تُختبر','Not tested'):row.state==='limited'?t('أدلة محدودة','Limited evidence'):t('دقة الإجابات المسجلة','Observed accuracy')}{row.attempts>0&&<> · {row.correct}/{row.attempts}</>}{row.latestCorrect!==null&&<small>{row.latestCorrect?t('آخر إجابة صحيحة','Latest correct'):t('آخر إجابة غير صحيحة','Latest incorrect')}</small>}</small></span>
 <b dir="ltr">{row.accuracy===null?'—':row.accuracy+'%'}</b></div>)}
 {recommendation&&<button type="button" className="quick-action" onClick={()=>go('exercise',recommendation.scope,recommendation.lesson,recommendation.mode,undefined,id)}>{t('تدريب الكلمة','Targeted practice')}: {t(...labels[recommendation.mode])}</button>}
 {recommendation&&<small>{t('التوصية مبنية على الأخطاء المسجلة وتفتح أسئلة جديدة للكلمة المحددة بهذا النوع، وليست إعادة للسؤال التاريخي نفسه.','The suggestion opens new questions for this entry and mode, not an exact replay of the historical question.')}</small>}
 </div>;
}
export function WordEvidence(props:{id:number;attempts?:readonly Attempt[];t:Translate;go:(tab:Tab,scope?:string,lesson?:string,mode?:Mode,reviewDay?:string,entryId?:number)=>void}){
 const [open,O]=useState(false);return <details className="lx-word-evidence" onToggle={e=>O(e.currentTarget.open)}><summary>{props.t('أدلة التدريب','Practice evidence')}</summary>{open&&<EvidenceBody {...props}/>}</details>;
}
