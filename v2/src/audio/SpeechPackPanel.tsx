import {useEffect,useRef,useState} from 'react';
import {prepareKokoro} from './kokoroDriver';
import {installSpeechPack,speechPackReady,speechPackInfo} from './speechPack';
export function SpeechPackPanel({t}:{t:(ar:string,en:string)=>string}){
 const [state,S]=useState<'checking'|'missing'|'downloading'|'paused'|'ready'|'error'>('checking');
 const [progress,P]=useState({received:0,total:0});
 const run=useRef<AbortController|null>(null),mounted=useRef(true);
 const [warm,W]=useState<'idle'|'preparing'|'prepared'|'error'>('idle');
 const warmRun=useRef<ReturnType<typeof prepareKokoro>|null>(null);
 useEffect(()=>{mounted.current=true;const c=new AbortController();
  void speechPackReady().then(async ok=>{if(!mounted.current||c.signal.aborted)return;S(ok?'ready':'missing');try{const p=await speechPackInfo(c.signal);if(mounted.current&&!c.signal.aborted&&!run.current)P(p);}catch{}});
  return()=>{mounted.current=false;c.abort();const active=run.current;run.current=null;active?.abort();const prep=warmRun.current;warmRun.current=null;prep?.cancel();};
 },[]);
 async function start(){
  if(run.current)return;
  const c=new AbortController();run.current=c;S('downloading');
  try{await installSpeechPack((received,total)=>{if(run.current===c)P({received,total});},c.signal);if(run.current===c)S('ready');}
  catch{if(run.current===c){S(c.signal.aborted?'paused':'error');try{const p=await speechPackInfo();if(run.current===c)P(p);}catch{}}}
  finally{if(run.current===c)run.current=null;}
 }
 async function prepare(){
  if(warmRun.current||state!=='ready')return;
  W('preparing');const task=prepareKokoro();warmRun.current=task;
  let timer:ReturnType<typeof setTimeout>|undefined;
  try{await Promise.race([task.promise,new Promise<never>((_,reject)=>{timer=setTimeout(()=>{task.cancel();reject(Error('Preparation timed out'));},180000);})]);if(warmRun.current===task)W('prepared');}
  catch{if(warmRun.current===task)W('error');}
  finally{clearTimeout(timer);if(warmRun.current===task)warmRun.current=null;}
 }
 function cancelPreparation(){const task=warmRun.current;warmRun.current=null;task?.cancel();W('idle');}
 const pct=progress.total?Math.min(100,Math.floor(100*progress.received/progress.total)):0;
 const mb=(n:number)=>(n/1048576).toFixed(1)+' MiB';
 return <div className="voice-help" data-testid="speech-pack"><p>{t('حزمة الأصوات الاختيارية. نزّلها مرة واحدة للاستخدام دون اتصال؛ قد يزيل المتصفح الملفات إذا كانت المساحة منخفضة. تُحفظ المقاطع التي تستمع إليها محلياً لتسريع إعادة التشغيل.','Optional voice pack. Download once for offline use; the browser may evict files when storage is low. Played clips are cached locally for faster replay.')}</p>
 <p>{t('حجم الحزمة لجهازك','Voice pack size for your device')}: <b dir="ltr">{progress.total?mb(progress.total):t('غير متاح حالياً','Currently unavailable')}</b></p>
 <p role="status">{state==='checking'?t('جارٍ التحقق من الحزمة…','Checking voice pack…'):state==='ready'?t('تم حفظ حزمة الأصوات','Voice pack saved'):state==='downloading'?t('جارٍ التنزيل','Downloading')+' '+pct+'%':state==='paused'?t('تم إيقاف التنزيل مؤقتاً؛ الأجزاء المكتملة محفوظة.','Download paused; completed checkpoints are retained.'):state==='error'?t('تعذر تنزيل الحزمة، تحقق من الاتصال والمساحة.','Download failed; check connection and storage.'):t('حزمة الأصوات غير محفوظة بعد','Voice pack not saved yet')}</p>
 {state!=='ready'&&progress.total>0&&<><progress max={100} value={pct} aria-label={t('تقدم تنزيل الأصوات','Voice download progress')}/><small dir="ltr">{mb(progress.received)} / {mb(progress.total)}</small><p>{t('المتبقي','Remaining')}: <b dir="ltr">{mb(Math.max(0,progress.total-progress.received))}</b></p></>}
 {state==='downloading'&&<button type="button" onClick={()=>run.current?.abort()}>{t('إيقاف مؤقت','Pause download')}</button>}
 {(state==='missing'||state==='error'||state==='paused')&&<button type="button" className="quick-action" onClick={()=>void start()}>{progress.received?t('استكمال التنزيل','Resume download'):t('تنزيل الأصوات للعمل دون إنترنت','Download voices for offline use')}</button>}
 {state==='ready'&&<div className="voice-preparation">
 <p>{t('اختياري: جهّز محرك الصوت قبل بدء الدرس لتقليل انتظار أول استماع في هذه الجلسة. قد يستهلك ذاكرة الجهاز.','Optional: prepare the voice engine before a lesson to reduce first-listen waiting in this session. This uses device memory.')}</p>
 <p data-testid="voice-preparation-state" aria-live="polite">{warm==='preparing'?t('جارٍ تجهيز المحرك…','Preparing voice engine…'):warm==='prepared'?t('تم تجهيز المحرك لهذه الجلسة.','Voice engine prepared for this session.'):warm==='error'?t('لم يكتمل التجهيز. يمكنك الاستماع مباشرة أو إعادة المحاولة.','Preparation did not finish. You can listen directly or retry.'):''}</p>
 {warm==='preparing'?<button type="button" className="quick-action" onClick={cancelPreparation}>{t('إلغاء التجهيز','Cancel preparation')}</button>:<button type="button" className="quick-action" onClick={()=>void prepare()}>{t('تجهيز محرك الصوت','Prepare voice engine')}</button>}
 </div>}
 </div>;
}
