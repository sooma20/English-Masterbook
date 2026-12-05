import {examplesFor} from '../curriculum/examples-data';
import {InlineAudioButton,InlineSpokenText} from '../audio/LiveAudioPlayer';
export function DailyExample({id,t}:{id:number;t:(ar:string,en:string)=>string}){
 const example=examplesFor(id)[0];if(!example)return null;
 return <div className="daily-example"><p lang="en" dir="ltr"><InlineSpokenText text={example.en}/></p><p lang="ar" dir="rtl">{example.ar}</p><InlineAudioButton text={example.en} t={t} size={17} label={t('استمع للمثال','Listen to example')}/></div>;
}
