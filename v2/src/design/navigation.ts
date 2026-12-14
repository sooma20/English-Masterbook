import {independentFromRoute} from '../skills/catalog.ts';
import {modes,type Mode} from '../exercises/engine.ts';
import {templateIdFromRoute} from '../assistant/templates.ts';
import {conversationById} from '../conversations/content.ts';
import {grammarById} from '../grammar/content.ts';
import {units} from '../curriculum/catalog.ts';
export type Tab='speaking'|'reading'|'learn'|'assistant'|'learning-plan'|'placement'|'conversations'|'grammar'|'search'|'favorites'|'settings'|'backup'|'exercise'|'lesson'|'path'|'home'|'library'|'review'|'quiz'|'progress';
export const navigation=[['home','الرئيسية','Home'],['learn','تعلّم','Learn'],['review','مراجعة','Review'],['learning-plan','خطتي','Plan'],['progress','التقدم','Progress']] as const;
export function activeNav(tab:Tab):typeof navigation[number][0]|undefined{switch(tab){case 'speaking':case 'reading':case 'search':case 'favorites':case 'library':case 'assistant':case 'conversations':case 'grammar':case 'path':case 'lesson':case 'placement':case 'exercise':case 'quiz':return 'learn';case 'backup':case 'settings':return undefined;default:return tab;}}
export const titles:Record<Tab,readonly [string,string]>={speaking:['استوديو التحدث','Speaking studio'],reading:['تدريب القراءة','Reading practice'],learn:['مركز التعلم','Learning hub'],assistant:['مساعد التعلم','Learning assistant'],'learning-plan':['خطتي التعليمية','My learning plan'],placement:['اختبار تحديد المستوى','Placement test'],conversations:['المحادثات الإنجليزية','English conversations'],grammar:['قواعد اللغة الإنجليزية','English grammar'],search:['البحث الشامل','Search'],favorites:['المفضلة','Favorites'],settings:['الإعدادات','Settings'],home:['رحلتك مع الإنجليزية','Your English journey'],library:['المكتبة','Library'],review:['المراجعة الذكية','Smart review'],quiz:['اختبار المعنى','Meaning quiz'],progress:['التقدم','Progress'],path:['مسار التعلم','Learning path'],lesson:['دراسة الدرس','Study lesson'],exercise:['التمارين التفاعلية','Interactive exercises'],backup:['حماية البيانات','Data protection']};

export type Route={tab:Tab;scope:string;lessonId:string;mode?:Mode;reviewDay?:string;entryId?:number};
const home:Route={tab:'home',scope:'',lessonId:''};
const scopes=new Set(units.map(u=>u.category));
export function normalizeRoute(tab:unknown,scope:unknown='',lessonId:unknown='',mode:unknown='',reviewDay:unknown='',entry:unknown=undefined):Route{
 if(typeof tab!=='string'||!Object.prototype.hasOwnProperty.call(titles,tab))return {...home};
 const dest=tab as Tab;
 // A requested target must be a real lesson member; never silently broaden it.
 if(entry!==undefined&&entry!==null&&entry!==''){
  const id=typeof entry==='number'?entry:typeof entry==='string'&&/^(0|[1-9]\d*)$/.test(entry)?Number(entry):NaN;
  const u=units.find(u=>u.lessons.some(l=>l.id===lessonId&&l.entryIds.includes(id)));
  if(dest!=='exercise'||!Number.isSafeInteger(id)||id<0||!u||(scope&&scope!==u.category)||!modes.some(m=>m===mode)||reviewDay)return {...home};
  return {tab:'exercise',scope:u.category,lessonId:lessonId as string,mode:mode as Mode,entryId:id};
 }
 if(dest==='review'&&typeof reviewDay==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(reviewDay)&&Number.isFinite(Date.parse(reviewDay))&&new Date(reviewDay).toISOString().slice(0,10)===reviewDay)return {tab:'review',scope:'',lessonId:'',reviewDay};if(dest==='assistant')return {tab:dest,scope:'',lessonId:lessonId==='skills-practice'||independentFromRoute(lessonId)||templateIdFromRoute(lessonId)?lessonId as string:''};
 if(dest==='speaking'||dest==='conversations'||dest==='reading')return {tab:dest,scope:'',lessonId:typeof lessonId==='string'&&conversationById.has(lessonId)?lessonId:''};
 if(dest==='grammar')return {tab:dest,scope:'',lessonId:typeof lessonId==='string'&&grammarById.has(lessonId)?lessonId:''};
 const category=typeof scope==='string'&&scopes.has(scope)?scope:'';
 if(scope&& !category && ['path','lesson','review','exercise','quiz'].includes(dest))return {...home};
 const unit=typeof lessonId==='string'?units.find(u=>u.lessons.some(l=>l.id===lessonId)):undefined;
 if(dest==='lesson')return unit&&(!category||category===unit.category)?{tab:dest,scope:unit.category,lessonId:lessonId as string}:{...home};
 if(dest==='path')return category?{tab:dest,scope:category,lessonId:''}:{...home};
 if(dest==='review'||dest==='exercise'){const extra=dest==='exercise'&&modes.some(m=>m===mode)?{mode:mode as Mode}:{};if(lessonId)return unit&&(!category||category===unit.category)?{tab:dest,scope:unit.category,lessonId:lessonId as string,...extra}:{...home};return {tab:dest,scope:category,lessonId:'',...extra};}
 return {tab:dest,scope:dest==='library'||dest==='quiz'?category:'',lessonId:''};
}
export function routeHash(route:Route){const r=normalizeRoute(route.tab,route.scope,route.lessonId,route.mode,route.reviewDay,route.entryId),p=new URLSearchParams();if(r.scope)p.set('scope',r.scope);if(r.lessonId)p.set('lesson',r.lessonId);if(r.mode)p.set('mode',r.mode);if(r.reviewDay)p.set('day',r.reviewDay);if(r.entryId!==undefined)p.set('entry',String(r.entryId));return '#/'+r.tab+(p.size?'?'+p.toString():'');}
export function parseRoute(hash:string):Route{const [path,query='']=hash.replace(/^#\/?/,'').split('?');const p=new URLSearchParams(query);return normalizeRoute(path||'home',p.get('scope')??'',p.get('lesson')??'',p.get('mode')??'',p.get('day')??'',p.has('entry')?(p.get('entry')||'invalid'):undefined);}

// Modern learning hub: all existing tool destinations appear once, plus a
// direct listening-mode exercise shortcut. Classic layout remains immutable.
export const learningGroups=[
 {id:'vocabulary',ar:'المفردات',en:'Vocabulary',items:[{tab:'library'},{tab:'favorites'}]},
 {id:'grammar',ar:'القواعد',en:'Grammar',items:[{tab:'grammar'}]},
 {id:'reading-listening',ar:'القراءة والاستماع',en:'Reading & listening',items:[{tab:'reading'},{tab:'exercise',mode:'listening'}]},
 {id:'conversation',ar:'المحادثات والتحدث',en:'Conversation & speaking',items:[{tab:'conversations'},{tab:'assistant'}]},
 {id:'assessment',ar:'التمارين والاختبارات',en:'Practice & tests',items:[{tab:'exercise'},{tab:'quiz'},{tab:'placement'}]}
] as const satisfies readonly {id:string;ar:string;en:string;items:readonly {tab:Tab;mode?:Mode}[]}[];
export function desktopNavigationParent(tab:Tab):Tab|undefined{return tab==='settings'||tab==='backup'?'settings':activeNav(tab);}
