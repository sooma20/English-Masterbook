import type {VoiceSlot} from './voices';
type Translate=(ar:string,en:string)=>string;
export function slotLabel(slot:VoiceSlot,t:Translate){return slot.locale.toLowerCase()==='en-gb'?t('بريطاني','British'):slot.locale.toLowerCase()==='en-us'?t('أمريكي','American'):t('إنجليزي','English');}
export function slotTitle(slot:VoiceSlot,t:Translate){const accent=slotLabel(slot,t);return slot.online?accent+(slot.id==='online-extra'?' 2':' 1'):accent+' · '+t('دون إنترنت','Offline');}
export function slotStatus(slot:VoiceSlot,connected:boolean,t:Translate){return slot.available?(slot.online?t('عبر الإنترنت','Online'):t('محلي','On device')):slot.online?(!connected?t('لا يوجد اتصال','Offline'):t('غير متاح في المتصفح','Unavailable in browser')):t('نزّل صوتًا محليًا','Install a local voice');}
export function VoiceFlag({locale}:{locale:string}){const lang=locale.toLowerCase();return lang==='en-us'||lang==='en-gb'?<img className="voice-flag" src={lang==='en-gb'?'./brand/flag-gb.svg':'./brand/flag-us.svg'} width={32} height={22} alt="" aria-hidden="true"/>:<span className="voice-flag" aria-hidden="true">EN</span>;}
