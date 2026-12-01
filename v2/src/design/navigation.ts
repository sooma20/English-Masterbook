import {conversationById} from '../conversations/content.ts';
import {grammarById} from '../grammar/content.ts';
import {units} from '../curriculum/catalog.ts';
export type Tab='assistant'|'learning-plan'|'placement'|'conversations'|'grammar'|'search'|'favorites'|'settings'|'backup'|'exercise'|'lesson'|'path'|'home'|'library'|'review'|'quiz'|'progress';
export const navigation=[['home','الرئيسية','Home'],['library','المكتبة','Library'],['review','مراجعة','Review'],['quiz','اختبار','Quiz'],['progress','التقدم','Progress']] as const;
export function activeNav(tab:Tab):typeof navigation[number][0]|undefined{switch(tab){case 'search':case 'favorites':return 'library';case 'assistant':case 'learning-plan':case 'conversations':case 'grammar':case 'path':case 'lesson':return 'home';case 'placement':case 'exercise':return 'quiz';case 'backup':case 'settings':return undefined;default:return tab;}}
export const titles:Record<Tab,readonly [string,string]>={assistant:['مساعد التعلم','Learning assistant'],'learning-plan':['خطتي التعليمية','My learning plan'],placement:['اختبار تحديد المستوى','Placement test'],conversations:['المحادثات الإنجليزية','English conversations'],grammar:['قواعد اللغة الإنجليزية','English grammar'],search:['البحث الشامل','Search'],favorites:['المفضلة','Favorites'],settings:['الإعدادات','Settings'],home:['رحلتك مع الإنجليزية','Your English journey'],library:['المكتبة','Library'],review:['المراجعة الذكية','Smart review'],quiz:['اختبار المعنى','Meaning quiz'],progress:['التقدم','Progress'],path:['مسار التعلم','Learning path'],lesson:['دراسة الدرس','Study lesson'],exercise:['التمارين التفاعلية','Interactive exercises'],backup:['حماية البيانات','Data protection']};

export type Route={tab:Tab;scope:string;lessonId:string};
const home:Route={tab:'home',scope:'',lessonId:''};
const scopes=new Set(units.map(u=>u.category));
export function normalizeRoute(tab:unknown,scope:unknown='',lessonId:unknown=''):Route{
 if(typeof tab!=='string'||!Object.prototype.hasOwnProperty.call(titles,tab))return {...home};
 const dest=tab as Tab;if(dest==='conversations')return {tab:dest,scope:'',lessonId:typeof lessonId==='string'&&conversationById.has(lessonId)?lessonId:''};
 if(dest==='grammar')return {tab:dest,scope:'',lessonId:typeof lessonId==='string'&&grammarById.has(lessonId)?lessonId:''};
 const category=typeof scope==='string'&&scopes.has(scope)?scope:'';
 if(scope&& !category && ['path','lesson','review','exercise','quiz'].includes(dest))return {...home};
 const unit=typeof lessonId==='string'?units.find(u=>u.lessons.some(l=>l.id===lessonId)):undefined;
 if(dest==='lesson')return unit&&(!category||category===unit.category)?{tab:dest,scope:unit.category,lessonId:lessonId as string}:{...home};
 if(dest==='path')return category?{tab:dest,scope:category,lessonId:''}:{...home};
 if(dest==='review'||dest==='exercise'){if(lessonId)return unit&&(!category||category===unit.category)?{tab:dest,scope:unit.category,lessonId:lessonId as string}:{...home};return {tab:dest,scope:category,lessonId:''};}
 return {tab:dest,scope:dest==='library'||dest==='quiz'?category:'',lessonId:''};
}
export function routeHash(route:Route){const r=normalizeRoute(route.tab,route.scope,route.lessonId),p=new URLSearchParams();if(r.scope)p.set('scope',r.scope);if(r.lessonId)p.set('lesson',r.lessonId);return '#/'+r.tab+(p.size?'?'+p.toString():'');}
export function parseRoute(hash:string):Route{const [path,query='']=hash.replace(/^#\/?/,'').split('?');const p=new URLSearchParams(query);return normalizeRoute(path||'home',p.get('scope')??'',p.get('lesson')??'');}
