import type {Tab} from './navigation.ts';
export const learningDestinations=[
 {id:'library',ar:'المفردات',en:'Vocabulary',descriptionAr:'الكلمات والأمثلة المترجمة',descriptionEn:'Words and bilingual examples'},
 {id:'reading',ar:'القراءة',en:'Reading',descriptionAr:'نصوص وأسئلة فهم',descriptionEn:'Passages and comprehension'},
 {id:'grammar',ar:'القواعد',en:'Grammar',descriptionAr:'قواعد من A1 إلى C1',descriptionEn:'Rules from A1 to C1'},
 {id:'conversations',ar:'المحادثات',en:'Conversations',descriptionAr:'حوارات وأدوار تفاعلية',descriptionEn:'Dialogues and role practice'},
 {id:'exercise',ar:'التمارين',en:'Exercises',descriptionAr:'سبعة أنواع من التدريب',descriptionEn:'Seven practice modes'},
 {id:'quiz',ar:'اختبار سريع',en:'Quick quiz',descriptionAr:'اختبر معنى الكلمات',descriptionEn:'Test word meanings'},
 {id:'placement',ar:'تحديد المستوى',en:'Placement test',descriptionAr:'تقييم تقديري لخمس مهارات',descriptionEn:'Estimate five skills'},
 {id:'assistant',ar:'مساعد التعلم',en:'Learning assistant',descriptionAr:'شرح وتصحيح ومراسلات',descriptionEn:'Explanations and writing'},
 {id:'favorites',ar:'المفضلة',en:'Favorites',descriptionAr:'الكلمات التي حفظتها',descriptionEn:'Your saved words'}
] as const satisfies readonly {id:Tab;ar:string;en:string;descriptionAr:string;descriptionEn:string}[];
export function planStatus(enabled:boolean,total:number|undefined,completed:number|undefined,scheduledToday=true){
 if(!enabled)return 'inactive';
 if(total===undefined)return scheduledToday?'pending':'rest';
 if(total===0)return 'empty';
 return (completed??0)>=total?'complete':'active';
}
