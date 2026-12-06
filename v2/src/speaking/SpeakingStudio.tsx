import {useState} from 'react';
import {Mic,ChevronLeft} from 'lucide-react';
import {conversations,conversationById} from '../conversations/content';
import {levels,type CEFR} from '../curriculum/catalog';
import {Panel} from '../design/Ui';
import {SpeakingPractice} from './SpeakingPractice';
type Props={id:string;t:(ar:string,en:string)=>string;accent:string;rate:number;voiceURI:string;open:(id:string)=>void;back:()=>void;conversation:(id:string)=>void};
export function SpeakingStudio({id,t,accent,rate,voiceURI,open,back,conversation}:Props){
 const [level,L]=useState<CEFR|''>(''),[category,C]=useState<'all'|'daily'|'work'>('all'),[query,Q]=useState('');
 const topic=conversationById.get(id),term=query.trim().toLowerCase();
 const shown=conversations.filter(c=>(!level||c.level===level)&&(category==='all'||c.category===category)&&[c.en,c.ar].join(' ').toLowerCase().includes(term));
 return <div className="lx-speaking-studio conversation-page">
  <button className="back-path" onClick={back}>{topic?t('العودة لمواضيع التحدث','Back to speaking topics'):t('العودة للتعلم','Back to learning')}</button>
  {topic?<><Panel className="lx-speaking-intro"><span className="chip">{topic.level}</span><h2 lang="en" dir="ltr">{topic.en}</h2><p lang="ar" dir="rtl">{topic.ar}</p><button className="quick-action" onClick={()=>conversation(topic.id)}>{t('افتح المحادثة','Open conversation')}</button></Panel><SpeakingPractice lines={topic.lines} t={t} accent={accent} rate={rate} voiceURI={voiceURI}/></>:<>
   <Panel className="lx-speaking-intro"><span className="ui-icon"><Mic size={24} aria-hidden="true"/></span><h2>{t('اختر موضوع التحدث','Choose a speaking topic')}</h2><p>{t('استمع للجمل وسجّل صوتك وقارن التسجيل على جهازك. اختر المستوى والموضوع المناسب لك.','Listen to sentences, record yourself and compare on your device. Choose a level and topic.')}</p>
    <div className="conversation-filters" role="group" aria-label={t('المستوى','Level')}>{(['',...levels] as const).map(l=><button type="button" key={l} aria-pressed={level===l} onClick={()=>L(l)}>{l||t('الكل','All')}</button>)}</div>
    <div className="conversation-filters" role="group" aria-label={t('نوع الموضوع','Topic type')}>{(['all','daily','work'] as const).map(k=><button type="button" key={k} aria-pressed={category===k} onClick={()=>C(k)}>{k==='all'?t('الكل','All'):k==='daily'?t('يومية','Daily'):t('مهنية','Work')}</button>)}</div>
    <input className="conversation-search" value={query} onChange={e=>Q(e.target.value)} aria-label={t('ابحث في مواضيع التحدث','Search speaking topics')} placeholder={t('ابحث في مواضيع التحدث','Search speaking topics')}/>
    <small role="status">{shown.length} {t('مواضيع','topics')}</small>
   </Panel>
   {shown.map(c=><button type="button" key={c.id} className="conversation-topic" onClick={()=>open(c.id)}><span className="chip">{c.level}</span><span className="conversation-topic-title"><strong lang="en" dir="ltr">{c.en}</strong><small lang="ar" dir="rtl">{c.ar}</small><small>{c.lines.length} {t('جمل','sentences')}</small></span><ChevronLeft className="path-chevron" size={18} aria-hidden="true"/></button>)}
   {!shown.length&&<Panel><p>{t('لا توجد نتائج مطابقة.','No matching topics.')}</p></Panel>}
  </>}
 </div>;
}
