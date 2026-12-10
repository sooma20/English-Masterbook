import {useMemo,useState} from 'react';
import {entries} from '../data';
import {ViewSwitch} from '../design/Ui';
import type {Translate} from '../design/Ui';
import type {AppController} from '../useApp';
import type {Evidence} from '../learning-plan/engine';
import {skillNames} from '../placement/content';
import {mistakeSummary,type Period} from './summary';
import type {Mode} from '../exercises/engine';
const words=new Map(entries.map(e=>[e.id,e]));
const modes:Record<Mode,[string,string]>={choice:['اختيار المعنى','Meaning choice'],blank:['ملء الفراغ','Fill in the blank'],order:['ترتيب الكلمات','Word order'],translation:['الترجمة','Translation'],listening:['الاستماع','Listening'],dictation:['الإملاء','Dictation'],situation:['المواقف','Situations']};
export function MistakeCenter({evidence,now,t,go}:{evidence:Evidence;now:number;t:Translate;go:AppController['go']}){
 const [period,P]=useState<'7'|'30'>('7'),[limit,L]=useState(8),[status,S]=useState<'all'|'latest-wrong'>('all');
 const summary=useMemo(()=>mistakeSummary(evidence,now,Number(period) as Period),[evidence,now,period]);
 const visible=status==='latest-wrong'?summary.rows.filter(g=>!g.latestCorrect):summary.rows;
 return <div className="lx-mistakes-body">
 <ViewSwitch<'7'|'30'> label={t('فترة الأخطاء','Mistake period')} value={period} onChange={v=>{P(v);L(8)}} options={[{value:'7',label:t('7 أيام','7 days')},{value:'30',label:t('30 يومًا','30 days')}]}/>
 <label className="lx-mistakes-filter">{t('حالة آخر محاولة','Latest answer status')}<select aria-label={t('حالة آخر محاولة','Latest answer status')} value={status} onChange={e=>{S(e.target.value==='latest-wrong'?'latest-wrong':'all');L(8)}}><option value="all">{t('كل الأخطاء المسجلة','All recorded mistakes')}</option><option value="latest-wrong">{t('آخر محاولة غير صحيحة','Latest incorrect only')}</option></select></label>
 <p role="status">{summary.wrong} {t('إجابة غير صحيحة في تمارين المفردات','incorrect vocabulary exercise answers')} · {summary.latestWrong} {t('مجموعة آخر محاولاتها غير صحيحة','groups with a latest incorrect answer')}</p>
 <small>{t('تعرض هذه الصفحة النتائج المحفوظة فقط. تتوفر تفاصيل الأخطاء الجديدة ضمن آخر 100 خطأ محفوظ، ولا تعني آخر إجابة صحيحة إتقان الكلمة.','This view uses recorded results only. Details are available for recent captured mistakes; a latest correct answer does not establish mastery.')}</small>
 {!summary.rows.length&&<p>{t('لا توجد أخطاء مفردات مسجلة خلال هذه الفترة.','No vocabulary exercise mistakes recorded in this period.')}</p>}
 {summary.rows.length>0&&visible.length===0&&<p>{t('لا توجد مجموعات آخر محاولاتها غير صحيحة في هذه الفترة.','No groups with a latest incorrect answer in this period.')}</p>}
 {visible.length>0&&<small>{t('عرض','Showing')} {Math.min(limit,visible.length)}/{visible.length} {t('مجموعة','groups')}</small>}
 {visible.slice(0,limit).map(g=><div className="lx-mistakes-row" key={g.id+':'+g.mode}>
 <strong lang="en" dir="ltr">{words.get(g.id)?.english}</strong><span lang="ar" dir="rtl">{words.get(g.id)?.arabic}</span><small>{t(...modes[g.mode])}</small>
 <small>{g.wrong} {t('خطأ','incorrect')} / {g.attempts} {t('محاولة','attempts')}</small>
 <small className="lx-mistake-status" data-correct={g.latestCorrect}>{g.latestCorrect?t('آخر محاولة صحيحة','Latest answer correct'):t('آخر محاولة غير صحيحة','Latest answer incorrect')}</small>
 <div>{g.lastDetail?<details className="lx-mistake-detail"><summary>{t('آخر تفاصيل خطأ محفوظة','Last captured mistake details')}</summary><small>{new Date(g.detailAt!).toLocaleString(t('ar-SA','en-GB'))}</small>{g.lastDetail.prompt&&<p dir="auto">{g.lastDetail.prompt}</p>}{g.lastDetail.audio&&<p lang="en" dir="ltr">{g.lastDetail.audio}</p>}<p>{t('إجابتك','Your answer')}: <bdi dir="auto">{g.lastDetail.input}</bdi></p><p>{t('الإجابة النموذجية','Model answer')}: <bdi lang={g.mode==='choice'||g.mode==='listening'?'ar':'en'} dir={g.mode==='choice'||g.mode==='listening'?'rtl':'ltr'}>{g.lastDetail.model}</bdi></p></details>:<small>{t('تفاصيل الإجابة غير محفوظة','Answer details unavailable')}</small>}</div>
 <button type="button" className="quick-action" onClick={()=>go('exercise',g.scope,g.lesson,g.mode,undefined,g.id)}>{t('تدريب الكلمة','Targeted practice')}</button></div>)}
 {visible.length>limit&&<button type="button" className="quick-action" onClick={()=>L(n=>n+8)}>{t('عرض المزيد','Show more')}</button>}
 {summary.skillRows.length>0&&<div><h3>{t('أخطاء المهارات الأخرى','Other recorded skill mistakes')}</h3><small>{t('من المحاولات الحالية للقواعد والمحادثات وسجل المساعد والقراءة المتاح.','From current grammar/conversation attempts and available assistant/reading records.')}</small>{summary.skillRows.map(g=><p key={g.skill}>{t(...skillNames[g.skill])}: {g.wrong}/{g.attempts} {t('غير صحيحة','incorrect')}</p>)}</div>}
 </div>;
}
