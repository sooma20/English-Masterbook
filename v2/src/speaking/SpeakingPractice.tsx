import {useEffect,useRef,useState} from 'react';
import {Mic,Square,Trash2} from 'lucide-react';
import {InlineAudioButton} from '../audio/LiveAudioPlayer';
import {usePlayback} from '../conversations/usePlayback';
import {createCapture,recordingSupported,type CapturePhase} from './capture';
import {prepareLocalRecognition,textMatch,type LocalRecognizer} from './recognition';
type Props={lines:readonly {en:string;ar:string}[];t:(ar:string,en:string)=>string;accent:string;rate:number;voiceURI:string};
export function SpeakingPractice({lines,t,accent,rate,voiceURI}:Props){
 const [index,I]=useState(0),[phase,P]=useState<CapturePhase|'idle'>('idle'),[url,U]=useState(''),[error,E]=useState(''),[transcript,T]=useState(''),[recognition,R]=useState<'checking'|'available'|'unsupported'|'failed'>('checking');
 const session=useRef<ReturnType<typeof createCapture>|null>(null),recognizer=useRef<LocalRecognizer|undefined>(undefined),urlRef=useRef(''),generation=useRef(0),mounted=useRef(true),audio=useRef<HTMLAudioElement>(null);
 const player=usePlayback(accent,rate,voiceURI),line=lines[index];
 const busy=phase==='requesting'||phase==='recording'||phase==='stopping';
 const speaking=['loading','playing','paused'].includes(player.state.phase);
 const lang=accent==='en-GB'?'en-GB':'en-US';
 function releaseRecognition(){const r=recognizer.current;recognizer.current=undefined;if(r){r.onresult=null;r.onerror=null;r.onend=null;try{r.abort();}catch{}}}
 function clear(){
  generation.current++;session.current?.dispose();session.current=null;releaseRecognition();audio.current?.pause();
  if(urlRef.current)URL.revokeObjectURL(urlRef.current);urlRef.current='';
 }
 function reset(){clear();player.stop();U('');T('');E('');P('idle');}
 useEffect(()=>{
  mounted.current=true;
  const hide=()=>{if(document.hidden){reset();}};
  const leave=()=>reset();
  document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',leave);
  return()=>{mounted.current=false;clear();document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',leave);};
 },[]);
 useEffect(()=>{
  let live=true;R('checking');void prepareLocalRecognition(lang).then(r=>{if(live)R(r?'available':'unsupported');});
  return()=>{live=false;};
 },[lang]);
 function record(){
  if(busy||!recordingSupported())return;
  reset();const token=generation.current;let acceptingRecognition=true;const current=()=>mounted.current&&generation.current===token;
  const capture=createCapture({
   phase:p=>{if(current())P(p);},
   ready:b=>{if(!current())return;const next=URL.createObjectURL(b);urlRef.current=next;U(next);},
   error:e=>{if(current()){E(e instanceof DOMException&&e.name==='NotAllowedError'?'denied':'failed');releaseRecognition();}},
   stream:s=>{
    // The recorder remains independent of recognition. Only an installed,
    // explicitly local recognizer may process the same microphone track.
    if(recognition!=='available')return;
    void prepareLocalRecognition(lang).then(r=>{
     if(!current()||!acceptingRecognition||!r||!s.getAudioTracks().some(track=>track.readyState==='live'))return;
     recognizer.current=r;
     r.onresult=e=>{if(current())T(Array.from(e.results).filter(x=>x.isFinal).map(x=>x[0].transcript).join(' ').trim().slice(0,500));};
     r.onerror=()=>{if(current())R('failed');};
     r.onend=()=>{if(current()&&recognizer.current===r)recognizer.current=undefined;};
     try{r.start(s.getAudioTracks()[0]);}catch{R('failed');releaseRecognition();}
    });
   },
   ending:()=>{acceptingRecognition=false;const r=recognizer.current;if(r){try{r.stop();}catch{}}}
  });
  session.current=capture;void capture.start();
 }
 if(!line)return null;
 return <section className="speaking-practice" aria-label={t('تدريب التحدث','Speaking practice')}>
  <h2>{t('استمع وكرر','Listen & repeat')}</h2>
  <p>{t('استمع للجملة، ثم سجّل نطقك وقارن التسجيل بالصوت الأصلي. التسجيل مؤقت على جهازك ويُحذف عند مغادرة التدريب.','Listen to the sentence, record your voice, then compare it with the original. Your temporary recording stays on this device and is deleted when you leave practice.')}</p>
  <p>{index+1}/{lines.length}</p><progress max={lines.length} value={index+1} aria-label={t('الجملة الحالية','Current sentence')}/>
  <h3 lang="en" dir="ltr">{line.en}</h3><p lang="ar" dir="rtl">{line.ar}</p>
  {!busy&&<InlineAudioButton text={line.en} t={t} player={player} label={t('استمع للأصل','Listen to original')} onPlay={()=>{audio.current?.pause();player.play([line.en]);}}/>}
  {!recordingSupported()?<p role="status">{t('التسجيل غير مدعوم في هذا المتصفح أو يتطلب اتصال HTTPS.','Recording is unavailable in this browser or requires HTTPS.')}</p>:<div className="speaking-controls">
   {phase==='recording'?<button className="primary" onClick={()=>session.current?.stop()}><Square size={18}/>{t('إيقاف التسجيل','Stop recording')}</button>:phase==='requesting'?<button className="quick-action" onClick={reset}>{t('إلغاء طلب الميكروفون','Cancel microphone request')}</button>:<button className="primary" disabled={busy||speaking} onClick={record}><Mic size={18}/>{url?t('إعادة التسجيل','Record again'):t('ابدأ التسجيل','Start recording')}</button>}
   {phase==='recording'&&<p role="status">{t('جارٍ التسجيل — 30 ثانية كحد أقصى','Recording — maximum 30 seconds')}</p>}
   {phase==='requesting'&&<p role="status">{t('بانتظار إذن الميكروفون','Waiting for microphone permission')}</p>}
   {phase==='stopping'&&<p role="status">{t('جارٍ تجهيز التسجيل','Preparing recording')}</p>}
   {error&&<p role="alert">{error==='denied'?t('لم يُسمح بالميكروفون. فعّل الإذن من إعدادات المتصفح.','Microphone permission was denied. Enable it in your browser settings.'):t('تعذر تسجيل الصوت. حاول مجدداً.','Recording failed. Please try again.')}</p>}
  </div>}
  {url&&<div className="speaking-recording"><h3>{t('استمع إلى تسجيلك','Listen to your recording')}</h3><audio ref={audio} src={url} controls preload="metadata" onPlay={()=>player.stop()} aria-label={t('تسجيلك','Your recording')}/><button className="quick-action" onClick={reset}><Trash2 size={18}/>{t('حذف التسجيل','Delete recording')}</button></div>}
  {recognition==='checking'?<p>{t('جارٍ التحقق من دعم التعرف المحلي','Checking on-device recognition')}</p>:recognition==='unsupported'?<p>{t('التعرف المحلي على الكلام غير متاح أو حزمة اللغة غير مثبتة. يمكنك مقارنة التسجيل يدوياً، ولن يُرسل صوتك لأي خادم.','On-device speech recognition is unavailable or its language pack is not installed. Compare your recording manually; no audio is sent to a server.')}</p>:recognition==='failed'?<p>{t('تعذر التعرف المحلي. التسجيل والمقارنة اليدوية لا يزالان متاحين.','Local recognition failed. Recording and manual comparison remain available.')}</p>:<p>{t('التعرف على الكلام محلي على جهازك.','Speech recognition runs on your device.')}</p>}
  {url&&transcript&&<div role="status"><h3>{t('تطابق النص','Text match')}: {textMatch(line.en,transcript)}%</h3><p lang="en" dir="ltr">{transcript}</p><small>{t('تقدير لتطابق الكلمات فقط، وليس درجة لدقة النطق أو اللهجة.','Estimated word match only; not a pronunciation or accent score.')}</small></div>}
  <div className="speaking-controls"><button className="quick-action" disabled={index===0||busy} onClick={()=>{reset();I(index-1);}}>{t('الجملة السابقة','Previous sentence')}</button><button className="quick-action" disabled={index===lines.length-1||busy} onClick={()=>{reset();I(index+1);}}>{t('الجملة التالية','Next sentence')}</button></div>
 </section>;
}
