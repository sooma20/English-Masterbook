import {version} from '../version';
import {House,BookOpen,RefreshCw,CalendarDays,ChartNoAxesColumn,Zap,Flame,Trophy,Settings,Search,MessageCircle,Brain,GraduationCap,BookText,Target,Bot,Bookmark,Bell} from 'lucide-react';
import {navigation,activeNav,titles,type Tab} from './navigation';
type Translate=(ar:string,en:string)=>string;
const icons={home:House,learn:BookOpen,review:RefreshCw,'learning-plan':CalendarDays,progress:ChartNoAxesColumn};
const desktopLinks=[
 ['home','الرئيسية','Home',House],['learn','مركز التعلم','Learn',GraduationCap],['library','المفردات','Vocabulary',BookOpen],['conversations','المحادثات','Conversations',MessageCircle],['exercise','التمارين','Exercises',Brain],['grammar','القواعد','Grammar',BookText],['reading','القراءة','Reading',BookText],['review','المراجعة الذكية','Smart review',RefreshCw],['learning-plan','خطة التعلم','Learning plan',CalendarDays],['placement','تحديد المستوى','Placement test',Target],['assistant','المساعد','Assistant',Bot],['favorites','المفضلة','Favorites',Bookmark],['progress','التقدم','Progress',ChartNoAxesColumn],['settings','الإعدادات','Settings',Settings]
] as const;
const pageInfo:Record<Exclude<Tab,'home'>,readonly [string,string,typeof House]>={
 learn:['اختر مهارتك أو تابع مسارك التعليمي','Explore skills or continue your learning path',GraduationCap],
 library:['تعلّم الكلمات واستخدامها في سياقها','Build vocabulary with meaningful examples',BookOpen],
 favorites:['راجع الكلمات التي حفظتها','Revisit your saved vocabulary',Bookmark],
 search:['اعثر على الكلمات والدروس والمحادثات','Find words, lessons and conversations',Search],
 conversations:['استمع وتدرّب على مواقف الحياة والعمل','Listen and practise everyday and workplace dialogues',MessageCircle],
 reading:['طوّر الفهم من خلال النصوص والأسئلة','Develop comprehension with passages and questions',BookText],
 grammar:['تعلّم القواعد خطوة بخطوة','Build your grammar step by step',BookText],
 exercise:['طوّر مهاراتك بالتدريب التفاعلي','Build skills through interactive practice',Brain],
 review:['ثبّت ما تعلمته بالمراجعة الذكية','Strengthen retention with smart review',RefreshCw],
 quiz:['اختبر فهمك للمفردات','Test your vocabulary knowledge',Target],
 path:['تقدّم في دروس المسار حسب مستواك','Work through the lessons in your learning path',CalendarDays],
 lesson:['اقرأ واستمع وتدرّب على استخدام الكلمات','Read, listen and practise using words',BookOpen],
 'learning-plan':['نظّم وقت التعلم وتابع مهامك اليومية','Organize your study time and daily tasks',CalendarDays],
 placement:['تقييم تقديري لمهاراتك الإنجليزية','Estimate your English language skills',Target],
 assistant:['مساعدة محلية في التعلم والكتابة','Local help with learning and writing',Bot],
 progress:['تابع إنجازاتك وأهدافك ونشاطك','Track achievements, goals and activity',ChartNoAxesColumn],
 settings:['خصّص تجربتك وصوت النطق والمظهر','Personalize your experience, voice and appearance',Settings],
 backup:['احمِ بيانات التعلم بالنسخ الاحتياطي','Protect your learning records with backups',Settings]
};
function PageMasthead({tab,t,go}:{tab:Tab;t:Translate;go:(tab:Tab)=>void}){
 if(tab==='home')return <h1 className="home-accessible-title" id="page-title" tabIndex={-1}>{t('تعلّم اللغة الإنجليزية بطريقة ذكية وممتعة','Learn English the smart, engaging way')}</h1>;
 const [ar,en,Icon]=pageInfo[tab];
 return <div className="page-masthead"><div className="page-breadcrumb"><button type="button" onClick={()=>go('home')} aria-label={t('العودة إلى الرئيسية','Return to home')}><House size={15} aria-hidden="true"/>{t('الرئيسية','Home')}</button><span aria-hidden="true">/</span><span>{t(...titles[tab])}</span></div><div className="page-masthead-main"><span className="page-masthead-icon"><Icon size={26} aria-hidden="true"/></span><div><h1 className="shell-page-title" id="page-title" tabIndex={-1}>{t(...titles[tab])}</h1><p>{t(ar,en)}</p></div></div></div>;
}
function desktopActive(tab:Tab):Tab{return tab==='lesson'||tab==='path'||tab==='quiz'?'learn':tab==='backup'?'settings':tab;}
export function AppHeader({tab,t,xp,streak,level,due,go,search}:{tab:Tab;t:Translate;xp:number;streak:number;level:number;due:number;go:(tab:Tab)=>void;search:()=>void}){
 return <><header className="app-header" dir="ltr"><div className="app-header-top" dir="ltr"><button className="brand-home" onClick={()=>go('home')} aria-label={t('الصفحة الرئيسية','Home')}><span className="brand-mark"><img src="./brand/masterbook-mark.png" width={44} height={44} alt="" aria-hidden="true"/></span><span className="brand-copy"><strong dir="ltr">English Masterbook</strong><small dir="ltr">v{version}</small></span></button><button type="button" className="desktop-search" onClick={search}><Search size={19} aria-hidden="true"/><span dir="auto">{t('ابحث عن درس أو كلمة أو موضوع...','Search lessons, words or topics…')}</span><kbd dir="ltr">Ctrl / ⌘ K</kbd></button><div className="header-actions"><span className="desktop-stat" dir="ltr"><Zap size={17} aria-hidden="true"/>{xp} XP</span><span className="desktop-stat"><Flame size={17} aria-hidden="true"/><b>{streak}</b> {t('أيام','days')}</span><button className="shell-icon mobile-search" onClick={search} aria-label={t('البحث الشامل','Global search')}><Search size={20}/></button><button className="shell-icon review-notice" onClick={()=>go('review')} aria-label={t('المراجعات المستحقة','Due reviews')+': '+due}><Bell size={20} aria-hidden="true"/>{due>0&&<span aria-hidden="true">{Math.min(due,99)}{due>99?'+':''}</span>}</button><button className="shell-icon" onClick={()=>go('settings')} aria-label={t('الإعدادات','Settings')} aria-current={tab==='settings'?'page':undefined}><Settings size={22}/></button></div></div></header>{(tab==='home'||tab==='progress')&&<div className="header-summary"><span><Flame size={17} aria-hidden="true"/><b dir="ltr">{streak}</b><small>{t('أيام','days')}</small></span><span><Zap size={17} aria-hidden="true"/><b dir="ltr">{xp} XP</b></span><span><Trophy size={17} aria-hidden="true"/><small>{t('مستوى','Level')}</small><b dir="ltr">{level}</b></span></div>}<PageMasthead tab={tab} t={t} go={go}/></>
}
export function DesktopNav({tab,t,go}:{tab:Tab;t:Translate;go:(tab:Tab)=>void}){return <nav className="desktop-nav" aria-label={t('أقسام الموقع','Website sections')}><small>{t('مساحة التعلم','Learning workspace')}</small>{desktopLinks.map(([id,a,e,Icon])=><button type="button" key={id} aria-current={desktopActive(tab)===id?'page':undefined} onClick={()=>go(id)}><Icon size={19} aria-hidden="true"/><span>{t(a,e)}</span></button>)}</nav>}
export function BottomNav({tab,t,go}:{tab:Tab;t:Translate;go:(tab:Tab)=>void}){return <nav className="app-nav" aria-label={t('التنقل الرئيسي','Main navigation')}>{navigation.map(([id,a,e])=>{const Icon=icons[id];return <button key={id} type="button" aria-current={activeNav(tab)===id?'page':undefined} onClick={()=>go(id)}><Icon size={22} aria-hidden="true"/><span>{t(a,e)}</span></button>})}</nav>}
