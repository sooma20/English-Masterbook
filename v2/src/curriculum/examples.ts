import {entries} from '../data.ts';
export type Example={en:string;ar:string};
// Curated examples; remaining entries use the original bilingual study card.
export const examples:Partial<Record<number,Example[]>>={
0:[{en:'Please check the connection.',ar:'يرجى فحص الاتصال.'},{en:'I will check the settings.',ar:'سأفحص الإعدادات.'}],
1:[{en:'Can you find the file?',ar:'هل يمكنك العثور على الملف؟'},{en:'We need to find the cause.',ar:'نحتاج إلى إيجاد السبب.'}],
2:[{en:'I can fix the problem.',ar:'يمكنني إصلاح المشكلة.'},{en:'Please fix the device.',ar:'يرجى إصلاح الجهاز.'}],
3:[{en:'We need to solve this problem.',ar:'نحتاج إلى حل هذه المشكلة.'},{en:'This should solve the issue.',ar:'من المفترض أن يحل هذا المشكلة.'}],
4:[{en:'We have resolved the issue.',ar:'لقد عالجنا المشكلة.'},{en:'How can we resolve this error?',ar:'كيف يمكننا معالجة هذا الخطأ؟'}],
50:[{en:'We are facing an issue.',ar:'نواجه مشكلة.'},{en:'The issue still persists.',ar:'لا تزال المشكلة مستمرة.'}],
57:[{en:'We identified the root cause.',ar:'حددنا السبب الجذري.'},{en:'Please investigate the root cause.',ar:'يرجى التحري عن السبب الجذري.'}],
60:[{en:'We found a temporary workaround.',ar:'وجدنا حلاً مؤقتاً.'},{en:'This workaround allows us to continue working.',ar:'يتيح لنا هذا الحل المؤقت مواصلة العمل.'}],
180:[{en:'The network is available.',ar:'الشبكة متاحة.'},{en:'Please check the network settings.',ar:'يرجى فحص إعدادات الشبكة.'}],
189:[{en:'You need permission to access this folder.',ar:'تحتاج إلى صلاحية للوصول إلى هذا المجلد.'},{en:'The administrator granted permission.',ar:'منح المسؤول الصلاحية.'}],
220:[{en:'The task is complete.',ar:'اكتملت المهمة.'},{en:'I will start the next task.',ar:'سأبدأ المهمة التالية.'}],
232:[{en:'Please confirm the schedule.',ar:'يرجى تأكيد الجدول الزمني.'},{en:'We are ahead of schedule.',ar:'نحن متقدمون على الجدول الزمني.'}],
250:[{en:'Kindly confirm your availability.',ar:'يرجى تأكيد توافرك.'},{en:'Kindly review the attached file.',ar:'يرجى مراجعة الملف المرفق.'}],
288:[{en:'I will follow up tomorrow.',ar:'سأتابع غداً.'},{en:'Please follow up with the team.',ar:'يرجى المتابعة مع الفريق.'}],
300:[{en:'We stopped because the service failed.',ar:'توقفنا لأن الخدمة تعطلت.'},{en:'I stayed because we needed support.',ar:'بقيت لأننا احتجنا إلى الدعم.'}],
303:[{en:'The installation succeeded. However, the error remains.',ar:'نجح التثبيت، لكن الخطأ لا يزال موجوداً.'},{en:'The device works. However, it is slow.',ar:'الجهاز يعمل، لكنه بطيء.'}],
330:[{en:'We added a new feature.',ar:'أضفنا ميزة جديدة.'},{en:'This feature improves the workflow.',ar:'تحسن هذه الميزة سير العمل.'}],
332:[{en:'I found a bug in the application.',ar:'وجدت خطأ برمجياً في التطبيق.'},{en:'The developer fixed the bug.',ar:'أصلح المطور الخطأ البرمجي.'}],
371:[{en:'I have a reservation.',ar:'لدي حجز.'},{en:'Can I change my reservation?',ar:'هل يمكنني تغيير حجزي؟'}],
378:[{en:'I would like a refund.',ar:'أرغب في استرداد المبلغ.'},{en:'When will I receive my refund?',ar:'متى سأستلم المبلغ المسترد؟'}],
400:[{en:'We are facing an issue with the connection.',ar:'نواجه مشكلة في الاتصال.'},{en:'We are facing an issue with the application.',ar:'نواجه مشكلة في التطبيق.'}],
421:[{en:'We need your urgent support with this error.',ar:'نحتاج إلى دعمك العاجل بشأن هذا الخطأ.'},{en:'We need your urgent support today.',ar:'نحتاج إلى دعمك العاجل اليوم.'}]
};
export function studyEntry(id:number){const entry=entries.find(e=>e.id===id);return entry?{...entry,examples:examples[id]??[]}:undefined;}
export function resumeIndex(ids:number[],value:unknown){return typeof value==='number'&&Number.isInteger(value)&&value>=0&&value<ids.length?value:0;}
