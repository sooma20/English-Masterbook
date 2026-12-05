import type {KokoroSlot as VoiceSlot} from './pronunciationOptions';
import type {VoiceAccent} from './kokoroCatalog';
type Translate=(ar:string,en:string)=>string;
export function slotLabel(slot:VoiceSlot,t:Translate){return slot.locale.toLowerCase()==='en-gb'?t('بريطاني','British'):slot.locale.toLowerCase()==='en-us'?t('أمريكي','American'):t('إنجليزي','English');}
export function slotTitle(slot:VoiceSlot,t:Translate){return slotLabel(slot,t)+' · '+(slot.id.startsWith('af_')||slot.id.startsWith('bf_')?t('امرأة','Female'):t('رجل','Male'));}
export function VoiceFlag({locale}:{locale:string}){const lang=locale.toLowerCase();return lang==='en-us'||lang==='en-gb'?<img className="voice-flag" src={lang==='en-gb'?'./brand/flag-gb.svg':'./brand/flag-us.svg'} width={32} height={22} alt="" aria-hidden="true"/>:<span className="voice-flag" aria-hidden="true">EN</span>;}

export function VoiceAccentPicker({accent,onChange,t}:{accent:string;onChange:(v:VoiceAccent)=>void;t:Translate}){
 return <div className="voice-accent-picker" role="group" aria-label={t('اختر اللهجة','Choose accent')}>{(['en-US','en-GB'] as const).map(v=><button type="button" key={v} data-voice-accent={v} aria-pressed={accent===v} onClick={()=>onChange(v)}><VoiceFlag locale={v}/><span>{v==='en-US'?t('أمريكي','American'):t('بريطاني','British')}</span></button>)}</div>;
}
