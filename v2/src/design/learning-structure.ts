import type {Tab} from './navigation.ts';
import type {Mode} from '../exercises/engine.ts';
// Presentation groups only. Curriculum identifiers remain unchanged.
export const pathCollections=[
 {id:'general',ar:'الإنجليزية العامة',en:'General English',categories:['الأفعال','الروابط اللغوية','الجمل العملية']},
 {id:'daily',ar:'الحياة اليومية',en:'Daily life',categories:['المحادثة اليومية']},
 {id:'travel',ar:'السفر',en:'Travel',categories:['السفر والحياة','إنجليزية السفر']},
 {id:'professional',ar:'الإنجليزية المهنية',en:'Professional English',categories:['الدعم الفني','الشبكات','المشاريع','المراسلات','البرمجة','مقابلات العمل','كتابة البريد المهني']}
] as const;
export type Destination={id:string;tab:Tab;ar:string;en:string;descriptionAr:string;descriptionEn:string;mode?:Mode;lesson?:string};
export const skillDestinations:readonly Destination[]=[
 {id:'vocabulary',tab:'library',ar:'المفردات',en:'Vocabulary',descriptionAr:'الكلمات والأمثلة',descriptionEn:'Words and examples'},
 {id:'grammar',tab:'grammar',ar:'القواعد',en:'Grammar',descriptionAr:'القواعد من A1 إلى C1',descriptionEn:'Rules from A1 to C1'},
 {id:'listening',tab:'exercise',mode:'listening',ar:'تدريب الاستماع',en:'Listening practice',descriptionAr:'استمع واختر المعنى',descriptionEn:'Listen and choose meaning'},
 {id:'speaking',tab:'speaking',ar:'التحدث',en:'Speaking',descriptionAr:'استمع وسجّل صوتك وقارن الجمل',descriptionEn:'Listen, record and compare'},
 {id:'conversation',tab:'conversations',ar:'المحادثات',en:'Conversations',descriptionAr:'الحوار ومحاكاة الدور والاختبارات',descriptionEn:'Dialogues, role-play and quizzes'},
 {id:'reading',tab:'reading',ar:'القراءة',en:'Reading',descriptionAr:'النصوص وأسئلة الفهم',descriptionEn:'Passages and comprehension'},
 {id:'writing',tab:'exercise',mode:'translation',ar:'الكتابة',en:'Writing practice',descriptionAr:'ترجمة إلى الإنجليزية',descriptionEn:'Translate into English'}
];
export const practiceDestinations:readonly Destination[]=[
 {id:'practice',tab:'exercise',ar:'كل التمارين',en:'All exercises',descriptionAr:'سبعة أنواع من التدريب',descriptionEn:'Seven practice modes'},
 {id:'quiz',tab:'quiz',ar:'اختبار سريع',en:'Quick quiz',descriptionAr:'اختبار معاني الكلمات',descriptionEn:'Test vocabulary meanings'},
 {id:'placement',tab:'placement',ar:'تحديد المستوى',en:'Placement test',descriptionAr:'تقييم تقديري',descriptionEn:'Estimate your level'},
 {id:'independent',tab:'assistant',lesson:'skills-practice',ar:'تدريبات مستقلة',en:'Independent practice',descriptionAr:'القراءة والاستماع والكتابة الحرة',descriptionEn:'Reading, listening and free writing'},
 {id:'assistant',tab:'assistant',ar:'مساعد التعلم',en:'Learning assistant',descriptionAr:'شرح وتصحيح وتوصيات محلية',descriptionEn:'Local explanations and recommendations'}
];
export const libraryDestinations:readonly Destination[]=[
 {id:'library',tab:'library',ar:'جميع المفردات',en:'Vocabulary library',descriptionAr:'الكلمات والأمثلة والفلاتر',descriptionEn:'Words, examples and filters'},
 {id:'favorites',tab:'favorites',ar:'المفضلة',en:'Favorites',descriptionAr:'الكلمات التي حفظتها',descriptionEn:'Your saved words'},
 {id:'search',tab:'search',ar:'البحث الشامل',en:'Global search',descriptionAr:'الكلمات والدروس والمهارات',descriptionEn:'Words, lessons and skills'},
 {id:'templates',tab:'assistant',lesson:'writing-follow-up',ar:'قوالب المراسلات',en:'Writing templates',descriptionAr:'نماذج بريد مهني',descriptionEn:'Professional email examples'}
];
