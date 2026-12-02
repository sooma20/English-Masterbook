import {useState,useRef} from 'react';
import {BookOpen,CheckCircle2} from 'lucide-react';
import {conversations,conversationById} from '../conversations/content';
import {levels,type CEFR} from '../curriculum/catalog';
import {readingCorrect,type ReadingAttempt} from './evidence';
import {Panel,SectionHeader} from '../design/Ui';
type Props={id:string;attempts:ReadingAttempt[];now:number;t:(a:string,e:string)=>string;save:(a:ReadingAttempt)=>boolean;open:(id:string)=>void;back:()=>void};
export function ReadingPage({id,attempts,now,t,save,open,back}:Props){
 const [filter,F]=useState<CEFR|''>(''),[choice,C]=useState<number|null>(null);
 const lock=useRef(false),c=conversationById.get(id),q=c?.questions[0];
 const done=new Set(attempts.filter(a=>a.at<=now&&readingCorrect(a)).map(a=>a.id));
 if(!c||!q)return <div className="reading-page"><Panel><SectionHeader title={t('فهم المقروء','Reading comprehension')}/><p>{t('اقرأ حوارات المنهج كنصوص إنجليزية ثم اختبر فهمك. ليست اختبار تحديد مستوى.','Read curriculum dialogues as English passages and test comprehension. This is not placement.')}</p><p>{done.size}/{conversations.length} {t('نصوص مكتملة','passages completed')}</p><div className="lp-options">{(['',...levels] as const).map(l=><button key={l} aria-pressed={filter===l} onClick={()=>F(l)}>{l||t('الكل','All')}</button>)}</div></Panel>{conversations.filter(x=>!filter||x.level===filter).map(x=><button key={x.id} className="quick-action reading-link" onClick={()=>open(x.id)}><BookOpen size={20}/><span>{t(x.ar,x.en)} · {x.level}</span>{done.has(x.id)&&<CheckCircle2 size={18} aria-label={t('مكتمل','Complete')}/>}</button>)}</div>;
 function answer(i:number){if(lock.current||choice!==null)return;lock.current=true;if(save({id,choice:i,at:Date.now()}))C(i);else lock.current=false;}
 return <div className="reading-page"><button className="back-path" onClick={back}>{t('العودة للنصوص','Back to passages')}</button><Panel><SectionHeader title={t(c.ar,c.en)}/><small>{c.level} · {t('اقرأ النص ثم أجب','Read then answer')}</small><div className="placement-passage" lang="en" dir="ltr">{c.lines.map((line,i)=><p key={i}><b>{c.speakers[line.speaker].en}:</b> {line.en}</p>)}</div><h3 lang="en" dir="ltr">{q.prompt}</h3>{q.options.map((o,i)=><button className={'option '+(choice!==null?(i===q.answer?'right':i===choice?'wrong':''):'')} key={i} disabled={choice!==null} onClick={()=>answer(i)}>{o}</button>)}{choice!==null&&<div role="status" className={choice===q.answer?'grammar-right':'grammar-wrong'}><strong>{choice===q.answer?t('إجابة صحيحة','Correct'):t('الإجابة النموذجية','Model answer')}: {q.options[q.answer]}</strong><p>{t(q.explanation.ar,q.explanation.en)}</p></div>}{choice!==null&&<button className="primary" onClick={()=>{C(null);lock.current=false}}>{t('إعادة التدريب','Practice again')}</button>}<button className="quick-action" onClick={back}>{t('نصوص أخرى','Other passages')}</button></Panel></div>;
}
