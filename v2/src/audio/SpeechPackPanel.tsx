import {useEffect,useRef,useState} from 'react';
import {installSpeechPack,speechPackReady} from './speechPack';
export function SpeechPackPanel({t}:{t:(ar:string,en:string)=>string}){
 const [state,S]=useState<'checking'|'missing'|'downloading'|'ready'|'error'>('checking');
 const [progress,P]=useState({received:0,total:0});
 const run=useRef<AbortController|null>(null);
 useEffect(()=>{let alive=true;void speechPackReady().then(ok=>{if(alive)S(ok?'ready':'missing');});return()=>{alive=false;const active=run.current;run.current=null;active?.abort();};},[]);
 async function start(){
  if(run.current)return;
  const c=new AbortController();run.current=c;S('downloading');P({received:0,total:0});
  try{await installSpeechPack((received,total)=>{if(run.current===c)P({received,total});},c.signal);if(run.current===c)S('ready');}
  catch{if(run.current===c)S(c.signal.aborted?'missing':'error');}
  finally{if(run.current===c)run.current=null;}
 }
 const pct=progress.total?Math.floor(100*progress.received/progress.total):0;
 return <div className="voice-help" data-testid="speech-pack"><p>{t('حزمة الأصوات الاختيارية. نزّلها مرة واحدة للاستخدام دون اتصال؛ قد يزيل المتصفح الملفات إذا كانت المساحة منخفضة. تُحفظ المقاطع التي تستمع إليها محلياً لتسريع إعادة التشغيل.','Optional voice pack. Download once for offline use; the browser may evict files when storage is low. Played clips are cached locally for faster replay.')}</p>
 <p role="status">{state==='checking'?t('جارٍ التحقق من الحزمة…','Checking voice pack…'):state==='ready'?t('تم حفظ حزمة الأصوات','Voice pack saved'):state==='downloading'?t('جارٍ التنزيل','Downloading')+' '+pct+'%':state==='error'?t('تعذر تنزيل الحزمة، تحقق من الاتصال والمساحة.','Download failed; check connection and storage.'):t('حزمة الأصوات غير محفوظة بعد','Voice pack not saved yet')}</p>
 {state==='downloading'&&<><progress max={100} value={pct} aria-label={t('تقدم تنزيل الأصوات','Voice download progress')}/><small dir="ltr">{(progress.received/1048576).toFixed(1)} / {(progress.total/1048576).toFixed(1)} MB</small><button type="button" onClick={()=>run.current?.abort()}>{t('إلغاء التنزيل','Cancel download')}</button></>}
 {(state==='missing'||state==='error')&&<button type="button" className="quick-action" onClick={()=>void start()}>{t('تنزيل الأصوات للعمل دون إنترنت','Download voices for offline use')}</button>}
 </div>;
}
