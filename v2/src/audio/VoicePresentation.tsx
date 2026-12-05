import type {KokoroSlot as VoiceSlot} from './pronunciationOptions';
type Translate=(ar:string,en:string)=>string;
export function slotLabel(slot:VoiceSlot,t:Translate){return slot.locale.toLowerCase()==='en-gb'?t('بريطاني','British'):slot.locale.toLowerCase()==='en-us'?t('أمريكي','American'):t('إنجليزي','English');}
export function slotTitle(slot:VoiceSlot,t:Translate){return slotLabel(slot,t)+' · '+(slot.id.startsWith('af_')||slot.id.startsWith('bf_')?t('امرأة','Female'):t('رجل','Male'));}
export function slotStatus(slot:VoiceSlot,_connected:boolean,t:Translate){return slot.available?t('Kokoro AI','Kokoro AI'):t('المحرك غير متاح','Engine unavailable');}
export function VoiceFlag({locale}:{locale:string}){const lang=locale.toLowerCase();return lang==='en-us'||lang==='en-gb'?<img className="voice-flag" src={lang==='en-gb'?'./brand/flag-gb.svg':'./brand/flag-us.svg'} width={32} height={22} alt="" aria-hidden="true"/>:<span className="voice-flag" aria-hidden="true">EN</span>;}
