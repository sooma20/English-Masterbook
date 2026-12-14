import {useState} from 'react';
import {BookOpen,GraduationCap,MessageCircle,Brain,CircleHelp,Target,Bot,Bookmark,Headphones,Pencil,Mail,Search,ChevronDown,ChevronLeft,Mic} from 'lucide-react';
import {paths,pool,type AppController} from '../useApp';
import {units,levels} from '../curriculum/catalog';
import {pathCollections,skillDestinations,practiceDestinations,libraryDestinations,type Destination} from './learning-structure';
import {SectionHeader,FeatureTile,ViewSwitch} from './Ui';
const icons={vocabulary:BookOpen,grammar:GraduationCap,listening:Headphones,speaking:Mic,conversation:MessageCircle,reading:BookOpen,writing:Pencil,practice:Brain,quiz:CircleHelp,placement:Target,assistant:Bot,library:BookOpen,favorites:Bookmark,search:Search,templates:Mail,independent:BookOpen};
type View='paths'|'skills'|'library';
export function LearningHub({app}:{app:AppController}){
 const {t,go,stats,saved}=app;
 const [view,V]=useState<View>('paths'),[expanded,E]=useState<string>('general');
 function tile(d:Destination){return <FeatureTile key={d.id} icon={icons[d.id as keyof typeof icons]} title={t(d.ar,d.en)} description={t(d.descriptionAr,d.descriptionEn)} meta={d.id==='favorites'?Object.values(saved).filter(Boolean).length+' '+t('محفوظ','saved'):undefined} onClick={()=>go(d.tab,'',d.lesson??'',d.mode)}/>;}
 return <div className="learn-hub lx-learn">
 <button className="lx-search" onClick={()=>go('search')}><Search size={20}/>{t('ابحث عن كلمة أو درس أو مهارة…','Search words, lessons or skills…')}</button>
 <ViewSwitch<View> label={t('عرض مركز التعلم','Learning hub view')} value={view} onChange={V} options={[{value:'paths',label:t('المسارات','Paths')},{value:'skills',label:t('المهارات','Skills')},{value:'library',label:t('المكتبة','Library')}]}/>
 {view==='paths'?<div className="lx-collections"><SectionHeader title={t('اختر مسارك','Choose your path')}/>{pathCollections.map(g=>{
  const groupPaths=paths.filter(p=>(g.categories as readonly string[]).includes(p[0])),open=expanded===g.id;
  const groupUnits=units.filter(u=>(g.categories as readonly string[]).includes(u.category)),groupLessons=groupUnits.flatMap(u=>u.lessons),done=groupLessons.filter(l=>stats.lessons.some(s=>s.id===l.id&&s.complete)).length;
  return <section key={g.id} className="lx-collection"><button type="button" className="lx-collection-trigger" aria-expanded={open} aria-controls={'paths-'+g.id} onClick={()=>E(open?'':g.id)}><span className="ui-icon"><BookOpen size={22}/></span><span><strong>{t(g.ar,g.en)}</strong><small>{groupPaths.length} {t('مسارات','paths')} · {done}/{groupLessons.length} {t('دروس مكتملة','lessons complete')}</small></span><ChevronDown size={20} className={open?'lx-rotated':''}/></button>
  <div id={'paths-'+g.id} className="paths-list" hidden={!open}>{groupPaths.map(([key,a,e,Icon,color,bg])=>{const items=pool(key),u=units.filter(x=>x.category===key),l=u.flatMap(x=>x.lessons),done=l.filter(x=>stats.lessons.some(y=>y.id===x.id&&y.complete)).length,pct=l.length?Math.round(done/l.length*100):0,range=levels.filter(x=>u.some(y=>y.level===x));return <button className="path-card" key={key} onClick={()=>go('path',key)}><div className="path-row"><span className="path-icon" style={{'--path-color':color,'--path-bg':bg} as import('react').CSSProperties}><Icon size={25}/></span><span className="path-label"><strong>{t(a,e)}</strong><small>{range.join(' · ')} · {items.length} {t('عنصر','entries')}</small></span><ChevronLeft className="path-chevron" size={19}/></div><div className="path-progress"><progress aria-label={t('نسبة الدروس المكتملة','Completed lesson coverage')} max={Math.max(1,l.length)} value={done}/><small>{pct}%</small></div></button>})}</div></section>;
 })}</div>:view==='skills'?<><SectionHeader title={t('المهارات الأساسية','Core skills')}/><div className="ui-feature-grid lx-skill-grid">{skillDestinations.map(tile)}</div><SectionHeader title={t('التدريب والتقييم','Practice & assessment')}/><div className="ui-feature-grid lx-skill-grid">{practiceDestinations.map(tile)}</div></>:<><SectionHeader title={t('مكتبة التعلم','Learning library')}/><div className="ui-feature-grid lx-skill-grid">{libraryDestinations.map(tile)}</div></>}
 </div>;
}
