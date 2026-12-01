import {expansion} from './expansion.ts';
const newTypes=new Map(expansion.map(e=>[e.id,e.wordType]));
import {entries} from '../data.ts';
export type Example={en:string;ar:string};
// Curated bilingual examples for all active curriculum entries.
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
Object.assign(examples,{
  "5": [
    {
      "en": "We face this problem every day.",
      "ar": "نواجه هذه المشكلة يومياً."
    },
    {
      "en": "They face several challenges.",
      "ar": "يواجهون عدة تحديات."
    }
  ],
  "6": [
    {
      "en": "Try restarting the device.",
      "ar": "حاول إعادة تشغيل الجهاز."
    },
    {
      "en": "I will try again tomorrow.",
      "ar": "سأحاول مجدداً غداً."
    }
  ],
  "7": [
    {
      "en": "We need more time.",
      "ar": "نحتاج إلى مزيد من الوقت."
    },
    {
      "en": "I need your help.",
      "ar": "أحتاج إلى مساعدتك."
    }
  ],
  "8": [
    {
      "en": "Please change the password.",
      "ar": "يرجى تغيير كلمة المرور."
    },
    {
      "en": "We changed the settings.",
      "ar": "غيرنا الإعدادات."
    }
  ],
  "9": [
    {
      "en": "Update the application first.",
      "ar": "حدّث التطبيق أولاً."
    },
    {
      "en": "I will update the report.",
      "ar": "سأحدّث التقرير."
    }
  ],
  "10": [
    {
      "en": "Install the new driver.",
      "ar": "ثبّت برنامج التشغيل الجديد."
    },
    {
      "en": "We need to install the software.",
      "ar": "نحتاج إلى تثبيت البرنامج."
    }
  ],
  "11": [
    {
      "en": "Remove the old file.",
      "ar": "أزل الملف القديم."
    },
    {
      "en": "Please remove the cover.",
      "ar": "يرجى إزالة الغطاء."
    }
  ],
  "12": [
    {
      "en": "Replace the damaged cable.",
      "ar": "استبدل الكابل التالف."
    },
    {
      "en": "We will replace the component.",
      "ar": "سنستبدل المكون."
    }
  ],
  "13": [
    {
      "en": "Connect the cable to the server.",
      "ar": "صل الكابل بالخادم."
    },
    {
      "en": "I cannot connect to the network.",
      "ar": "لا أستطيع الاتصال بالشبكة."
    }
  ],
  "14": [
    {
      "en": "Disconnect the network cable.",
      "ar": "افصل كابل الشبكة."
    },
    {
      "en": "Please disconnect the device.",
      "ar": "يرجى فصل الجهاز."
    }
  ],
  "15": [
    {
      "en": "Restart the workstation.",
      "ar": "أعد تشغيل محطة العمل."
    },
    {
      "en": "The application may restart automatically.",
      "ar": "قد يعيد التطبيق التشغيل تلقائياً."
    }
  ],
  "16": [
    {
      "en": "Start the service manually.",
      "ar": "شغّل الخدمة يدوياً."
    },
    {
      "en": "We can start the meeting now.",
      "ar": "يمكننا بدء الاجتماع الآن."
    }
  ],
  "17": [
    {
      "en": "Stop the service first.",
      "ar": "أوقف الخدمة أولاً."
    },
    {
      "en": "The device may stop working.",
      "ar": "قد يتوقف الجهاز عن العمل."
    }
  ],
  "18": [
    {
      "en": "Run the command as administrator.",
      "ar": "نفّذ الأمر بصلاحيات المسؤول."
    },
    {
      "en": "We need to run another test.",
      "ar": "نحتاج إلى إجراء اختبار آخر."
    }
  ],
  "19": [
    {
      "en": "Complete the remaining tasks.",
      "ar": "أكمل المهام المتبقية."
    },
    {
      "en": "I will complete the report today.",
      "ar": "سأكمل التقرير اليوم."
    }
  ],
  "20": [
    {
      "en": "Please confirm the date.",
      "ar": "يرجى تأكيد التاريخ."
    },
    {
      "en": "Can you confirm that it works?",
      "ar": "هل يمكنك تأكيد أنه يعمل؟"
    }
  ],
  "21": [
    {
      "en": "Please provide the logs.",
      "ar": "يرجى توفير السجلات."
    },
    {
      "en": "We can provide technical support.",
      "ar": "يمكننا تقديم الدعم الفني."
    }
  ],
  "22": [
    {
      "en": "Did you receive my email?",
      "ar": "هل استلمت بريدي الإلكتروني؟"
    },
    {
      "en": "We expect to receive the files today.",
      "ar": "نتوقع استلام الملفات اليوم."
    }
  ],
  "23": [
    {
      "en": "Send me the screenshot.",
      "ar": "أرسل لي لقطة الشاشة."
    },
    {
      "en": "I will send the report tomorrow.",
      "ar": "سأرسل التقرير غداً."
    }
  ],
  "24": [
    {
      "en": "Please share the link.",
      "ar": "يرجى مشاركة الرابط."
    },
    {
      "en": "We can share the results with the team.",
      "ar": "يمكننا مشاركة النتائج مع الفريق."
    }
  ],
  "25": [
    {
      "en": "Could you explain the error?",
      "ar": "هل يمكنك شرح الخطأ؟"
    },
    {
      "en": "Let me explain what happened.",
      "ar": "دعني أشرح ما حدث."
    }
  ],
  "26": [
    {
      "en": "I understand your concern.",
      "ar": "أتفهم قلقك."
    },
    {
      "en": "Do you understand the instructions?",
      "ar": "هل تفهم التعليمات؟"
    }
  ],
  "27": [
    {
      "en": "I know the answer.",
      "ar": "أعرف الإجابة."
    },
    {
      "en": "Do you know the cause?",
      "ar": "هل تعرف السبب؟"
    }
  ],
  "28": [
    {
      "en": "We expect a response today.",
      "ar": "نتوقع رداً اليوم."
    },
    {
      "en": "I expect the test to succeed.",
      "ar": "أتوقع نجاح الاختبار."
    }
  ],
  "29": [
    {
      "en": "Please wait a few minutes.",
      "ar": "يرجى الانتظار بضع دقائق."
    },
    {
      "en": "We must wait for approval.",
      "ar": "يجب أن ننتظر الموافقة."
    }
  ],
  "30": [
    {
      "en": "We can continue working.",
      "ar": "يمكننا مواصلة العمل."
    },
    {
      "en": "Please continue with the test.",
      "ar": "يرجى متابعة الاختبار."
    }
  ],
  "31": [
    {
      "en": "We are ready to proceed.",
      "ar": "نحن جاهزون للمتابعة."
    },
    {
      "en": "Can we proceed with the installation?",
      "ar": "هل يمكننا مباشرة التثبيت؟"
    }
  ],
  "32": [
    {
      "en": "Errors may occur during startup.",
      "ar": "قد تحدث أخطاء أثناء بدء التشغيل."
    },
    {
      "en": "When did the issue occur?",
      "ar": "متى حدثت المشكلة؟"
    }
  ],
  "33": [
    {
      "en": "The message may appear again.",
      "ar": "قد تظهر الرسالة مجدداً."
    },
    {
      "en": "An error will appear on the screen.",
      "ar": "سيظهر خطأ على الشاشة."
    }
  ],
  "34": [
    {
      "en": "The error may disappear after a restart.",
      "ar": "قد يختفي الخطأ بعد إعادة التشغيل."
    },
    {
      "en": "The files should not disappear.",
      "ar": "ينبغي ألا تختفي الملفات."
    }
  ],
  "35": [
    {
      "en": "Allow access to the folder.",
      "ar": "اسمح بالوصول إلى المجلد."
    },
    {
      "en": "This setting will allow remote access.",
      "ar": "سيسمح هذا الإعداد بالوصول عن بُعد."
    }
  ],
  "36": [
    {
      "en": "We need to prevent data loss.",
      "ar": "نحتاج إلى منع فقدان البيانات."
    },
    {
      "en": "Regular maintenance can prevent failures.",
      "ar": "يمكن للصيانة الدورية منع الأعطال."
    }
  ],
  "37": [
    {
      "en": "Ensure that the cable is connected.",
      "ar": "تأكد من توصيل الكابل."
    },
    {
      "en": "We must ensure data security.",
      "ar": "يجب أن نضمن أمن البيانات."
    }
  ],
  "38": [
    {
      "en": "Some tasks require approval.",
      "ar": "تتطلب بعض المهام موافقة."
    },
    {
      "en": "This installation may require a restart.",
      "ar": "قد يتطلب هذا التثبيت إعادة تشغيل."
    }
  ],
  "39": [
    {
      "en": "Follow the instructions carefully.",
      "ar": "اتبع التعليمات بعناية."
    },
    {
      "en": "Please follow the procedure.",
      "ar": "يرجى اتباع الإجراء."
    }
  ],
  "40": [
    {
      "en": "Perform a connectivity test.",
      "ar": "أجرِ اختبار اتصال."
    },
    {
      "en": "We will perform regular maintenance.",
      "ar": "سنجري صيانة دورية."
    }
  ],
  "41": [
    {
      "en": "Identify the affected device.",
      "ar": "حدد الجهاز المتأثر."
    },
    {
      "en": "We need to identify the cause.",
      "ar": "نحتاج إلى تحديد السبب."
    }
  ],
  "42": [
    {
      "en": "Investigate the reported issue.",
      "ar": "تحرَّ عن المشكلة المبلغ عنها."
    },
    {
      "en": "The team will investigate the failure.",
      "ar": "سيتحرى الفريق عن سبب العطل."
    }
  ],
  "43": [
    {
      "en": "Verify the connection.",
      "ar": "تحقق من الاتصال."
    },
    {
      "en": "Please verify the account details.",
      "ar": "يرجى التحقق من بيانات الحساب."
    }
  ],
  "44": [
    {
      "en": "Review the attached document.",
      "ar": "راجع المستند المرفق."
    },
    {
      "en": "We will review the results.",
      "ar": "سنراجع النتائج."
    }
  ],
  "45": [
    {
      "en": "Test the application again.",
      "ar": "اختبر التطبيق مجدداً."
    },
    {
      "en": "We need to test the connection.",
      "ar": "نحتاج إلى اختبار الاتصال."
    }
  ],
  "46": [
    {
      "en": "Enable the service.",
      "ar": "فعّل الخدمة."
    },
    {
      "en": "Please enable this option.",
      "ar": "يرجى تفعيل هذا الخيار."
    }
  ],
  "47": [
    {
      "en": "Disable the unused feature.",
      "ar": "عطّل الميزة غير المستخدمة."
    },
    {
      "en": "Do not disable the firewall.",
      "ar": "لا تعطّل جدار الحماية."
    }
  ],
  "48": [
    {
      "en": "Restore the backup.",
      "ar": "استعد النسخة الاحتياطية."
    },
    {
      "en": "We need to restore the system.",
      "ar": "نحتاج إلى استعادة النظام."
    }
  ],
  "49": [
    {
      "en": "Request administrator access.",
      "ar": "اطلب صلاحيات المسؤول."
    },
    {
      "en": "I will request approval.",
      "ar": "سأطلب الموافقة."
    }
  ]
});
Object.assign(examples,{
  "51": [
    {
      "en": "We found a problem with the device.",
      "ar": "وجدنا مشكلة في الجهاز."
    },
    {
      "en": "The problem has been solved.",
      "ar": "تم حل المشكلة."
    }
  ],
  "52": [
    {
      "en": "An error appeared on the screen.",
      "ar": "ظهر خطأ على الشاشة."
    },
    {
      "en": "Please report the error.",
      "ar": "يرجى الإبلاغ عن الخطأ."
    }
  ],
  "53": [
    {
      "en": "The technician detected a fault.",
      "ar": "اكتشف الفني عطلاً."
    },
    {
      "en": "The fault affects the connection.",
      "ar": "يؤثر العطل على الاتصال."
    }
  ],
  "54": [
    {
      "en": "The system failure interrupted operations.",
      "ar": "أدى فشل النظام إلى توقف العمليات."
    },
    {
      "en": "We investigated the failure.",
      "ar": "تحرينا عن سبب الفشل."
    }
  ],
  "55": [
    {
      "en": "The malfunction affects the display.",
      "ar": "يؤثر الخلل على الشاشة."
    },
    {
      "en": "Report any malfunction immediately.",
      "ar": "أبلغ عن أي خلل فوراً."
    }
  ],
  "56": [
    {
      "en": "We logged the incident.",
      "ar": "سجلنا الحادثة."
    },
    {
      "en": "The incident requires investigation.",
      "ar": "تتطلب الحادثة التحقيق."
    }
  ],
  "58": [
    {
      "en": "We found a solution.",
      "ar": "وجدنا حلاً."
    },
    {
      "en": "This solution works well.",
      "ar": "يعمل هذا الحل جيداً."
    }
  ],
  "59": [
    {
      "en": "The ticket includes the resolution.",
      "ar": "تتضمن التذكرة الإجراء المتخذ لحل المشكلة."
    },
    {
      "en": "Please document the resolution.",
      "ar": "يرجى توثيق الحل."
    }
  ],
  "61": [
    {
      "en": "Troubleshooting takes time.",
      "ar": "يستغرق استكشاف الأعطال وقتاً."
    },
    {
      "en": "We started troubleshooting the connection.",
      "ar": "بدأنا استكشاف مشكلة الاتصال."
    }
  ],
  "62": [
    {
      "en": "Regular maintenance reduces failures.",
      "ar": "تقلل الصيانة الدورية الأعطال."
    },
    {
      "en": "The device requires maintenance.",
      "ar": "يتطلب الجهاز صيانة."
    }
  ],
  "63": [
    {
      "en": "The inspection revealed damage.",
      "ar": "كشف الفحص عن تلف."
    },
    {
      "en": "We completed the inspection.",
      "ar": "أكملنا الفحص."
    }
  ],
  "64": [
    {
      "en": "The diagnosis was correct.",
      "ar": "كان التشخيص صحيحاً."
    },
    {
      "en": "Further tests are needed for diagnosis.",
      "ar": "يلزم إجراء اختبارات إضافية للتشخيص."
    }
  ],
  "65": [
    {
      "en": "A blank screen is a common symptom.",
      "ar": "الشاشة الفارغة عرض شائع."
    },
    {
      "en": "Describe each symptom clearly.",
      "ar": "صف كل عرض بوضوح."
    }
  ],
  "66": [
    {
      "en": "We found damage to the cable.",
      "ar": "وجدنا تلفاً في الكابل."
    },
    {
      "en": "Check the equipment for damage.",
      "ar": "افحص المعدات بحثاً عن التلف."
    }
  ],
  "67": [
    {
      "en": "The component has a manufacturing defect.",
      "ar": "يوجد عيب تصنيعي في المكون."
    },
    {
      "en": "We reported the defect.",
      "ar": "أبلغنا عن العيب."
    }
  ],
  "68": [
    {
      "en": "The sensor needs a minor adjustment.",
      "ar": "يحتاج المستشعر إلى ضبط بسيط."
    },
    {
      "en": "The adjustment improved performance.",
      "ar": "حسّن الضبط الأداء."
    }
  ],
  "69": [
    {
      "en": "The sensor requires calibration.",
      "ar": "يتطلب المستشعر معايرة."
    },
    {
      "en": "We completed the calibration.",
      "ar": "أكملنا المعايرة."
    }
  ],
  "70": [
    {
      "en": "Check the alignment of the components.",
      "ar": "تحقق من محاذاة المكونات."
    },
    {
      "en": "Incorrect alignment can cause errors.",
      "ar": "قد تسبب المحاذاة غير الصحيحة أخطاء."
    }
  ],
  "71": [
    {
      "en": "The replacement arrived today.",
      "ar": "وصل البديل اليوم."
    },
    {
      "en": "The cable requires replacement.",
      "ar": "يتطلب الكابل الاستبدال."
    }
  ],
  "72": [
    {
      "en": "Check each component separately.",
      "ar": "افحص كل مكون على حدة."
    },
    {
      "en": "The damaged component was replaced.",
      "ar": "تم استبدال المكون التالف."
    }
  ],
  "73": [
    {
      "en": "We ordered a spare part.",
      "ar": "طلبنا قطعة غيار."
    },
    {
      "en": "The spare part is available.",
      "ar": "قطعة الغيار متوفرة."
    }
  ],
  "74": [
    {
      "en": "The equipment is ready for testing.",
      "ar": "المعدات جاهزة للاختبار."
    },
    {
      "en": "Inspect the equipment regularly.",
      "ar": "افحص المعدات بانتظام."
    }
  ],
  "75": [
    {
      "en": "The device is not responding.",
      "ar": "الجهاز لا يستجيب."
    },
    {
      "en": "Restart the device.",
      "ar": "أعد تشغيل الجهاز."
    }
  ],
  "76": [
    {
      "en": "The connection is stable.",
      "ar": "الاتصال مستقر."
    },
    {
      "en": "Check the connection again.",
      "ar": "تحقق من الاتصال مجدداً."
    }
  ],
  "77": [
    {
      "en": "The outage caused a service disruption.",
      "ar": "تسبب الانقطاع في اضطراب الخدمة."
    },
    {
      "en": "We reported the disruption.",
      "ar": "أبلغنا عن اضطراب الخدمة."
    }
  ],
  "78": [
    {
      "en": "The connection is intermittent.",
      "ar": "الاتصال متقطع."
    },
    {
      "en": "We detected an intermittent fault.",
      "ar": "اكتشفنا عطلاً متقطعاً."
    }
  ],
  "79": [
    {
      "en": "The error is persistent.",
      "ar": "الخطأ مستمر."
    },
    {
      "en": "We investigated the persistent problem.",
      "ar": "تحرينا عن المشكلة المستمرة."
    }
  ],
  "80": [
    {
      "en": "This is a recurring issue.",
      "ar": "هذه مشكلة متكررة."
    },
    {
      "en": "We need to prevent recurring failures.",
      "ar": "نحتاج إلى منع الأعطال المتكررة."
    }
  ],
  "81": [
    {
      "en": "This is a temporary solution.",
      "ar": "هذا حل مؤقت."
    },
    {
      "en": "We arranged temporary access.",
      "ar": "رتبنا وصولاً مؤقتاً."
    }
  ],
  "82": [
    {
      "en": "We need a permanent solution.",
      "ar": "نحتاج إلى حل دائم."
    },
    {
      "en": "The change is permanent.",
      "ar": "التغيير دائم."
    }
  ],
  "83": [
    {
      "en": "An unexpected error occurred.",
      "ar": "حدث خطأ غير متوقع."
    },
    {
      "en": "The restart was unexpected.",
      "ar": "كانت إعادة التشغيل غير متوقعة."
    }
  ],
  "84": [
    {
      "en": "The application is unresponsive.",
      "ar": "التطبيق لا يستجيب."
    },
    {
      "en": "The touchscreen became unresponsive.",
      "ar": "أصبحت شاشة اللمس لا تستجيب."
    }
  ],
  "85": [
    {
      "en": "The system is operational again.",
      "ar": "عاد النظام إلى العمل."
    },
    {
      "en": "All devices are operational.",
      "ar": "جميع الأجهزة قيد التشغيل."
    }
  ],
  "86": [
    {
      "en": "The sensor is fully functional.",
      "ar": "المستشعر يعمل بشكل كامل."
    },
    {
      "en": "We verified that the device is functional.",
      "ar": "تحققنا من أن الجهاز يعمل."
    }
  ],
  "87": [
    {
      "en": "The device is out of service.",
      "ar": "الجهاز خارج الخدمة."
    },
    {
      "en": "The terminal remains out of service.",
      "ar": "لا تزال المحطة خارج الخدمة."
    }
  ],
  "88": [
    {
      "en": "The button is stuck.",
      "ar": "الزر عالق."
    },
    {
      "en": "The application is stuck on this screen.",
      "ar": "التطبيق عالق على هذه الشاشة."
    }
  ],
  "89": [
    {
      "en": "The mechanism is jammed.",
      "ar": "الآلية منحشرة."
    },
    {
      "en": "The paper is jammed inside the printer.",
      "ar": "الورق منحشر داخل الطابعة."
    }
  ],
  "90": [
    {
      "en": "The connector is loose.",
      "ar": "الموصل غير محكم."
    },
    {
      "en": "We found a loose cable.",
      "ar": "وجدنا كابلاً غير مثبت بإحكام."
    }
  ],
  "91": [
    {
      "en": "The screw is too tight.",
      "ar": "البرغي مشدود أكثر من اللازم."
    },
    {
      "en": "Make sure the connection is tight.",
      "ar": "تأكد من إحكام التوصيل."
    }
  ],
  "92": [
    {
      "en": "Overheating can damage components.",
      "ar": "قد يؤدي ارتفاع الحرارة إلى تلف المكونات."
    },
    {
      "en": "The device shut down due to overheating.",
      "ar": "توقف الجهاز بسبب ارتفاع الحرارة."
    }
  ],
  "93": [
    {
      "en": "A short circuit damaged the board.",
      "ar": "أدى قصر كهربائي إلى تلف اللوحة."
    },
    {
      "en": "The technician checked for a short circuit.",
      "ar": "فحص الفني احتمال وجود قصر كهربائي."
    }
  ],
  "94": [
    {
      "en": "The power supply is faulty.",
      "ar": "وحدة إمداد الطاقة معطلة."
    },
    {
      "en": "Check the power supply.",
      "ar": "افحص وحدة إمداد الطاقة."
    }
  ],
  "95": [
    {
      "en": "A power outage affected the server.",
      "ar": "أثر انقطاع الكهرباء على الخادم."
    },
    {
      "en": "The system recovered after the power outage.",
      "ar": "استعاد النظام عمله بعد انقطاع الكهرباء."
    }
  ],
  "96": [
    {
      "en": "The sensor detects movement.",
      "ar": "يكتشف المستشعر الحركة."
    },
    {
      "en": "We replaced the faulty sensor.",
      "ar": "استبدلنا المستشعر المعطل."
    }
  ],
  "97": [
    {
      "en": "The connector is damaged.",
      "ar": "الموصل تالف."
    },
    {
      "en": "Inspect the connector carefully.",
      "ar": "افحص الموصل بعناية."
    }
  ],
  "98": [
    {
      "en": "The wiring needs inspection.",
      "ar": "تحتاج الأسلاك إلى الفحص."
    },
    {
      "en": "Incorrect wiring can cause faults.",
      "ar": "قد يتسبب التوصيل الخاطئ للأسلاك في أعطال."
    }
  ],
  "99": [
    {
      "en": "We reduced system downtime.",
      "ar": "قللنا مدة توقف النظام."
    },
    {
      "en": "Record the total downtime.",
      "ar": "سجل إجمالي مدة التوقف."
    }
  ]
});
Object.assign(examples,{
  "181": [
    {
      "en": "We verified connectivity between the workstations.",
      "ar": "تحققنا من الاتصال بين محطات العمل."
    },
    {
      "en": "The connectivity test failed.",
      "ar": "فشل اختبار الاتصال."
    }
  ],
  "182": [
    {
      "en": "Restart the workstation.",
      "ar": "أعد تشغيل محطة العمل."
    },
    {
      "en": "The workstation is ready for use.",
      "ar": "محطة العمل جاهزة للاستخدام."
    }
  ],
  "183": [
    {
      "en": "The server is running normally.",
      "ar": "يعمل الخادم بشكل طبيعي."
    },
    {
      "en": "We cannot access the server.",
      "ar": "لا نستطيع الوصول إلى الخادم."
    }
  ],
  "184": [
    {
      "en": "The client sends a request to the server.",
      "ar": "يرسل العميل طلباً إلى الخادم."
    },
    {
      "en": "Update the client application.",
      "ar": "حدّث تطبيق العميل."
    }
  ],
  "185": [
    {
      "en": "Join the workstation to the domain.",
      "ar": "ضم محطة العمل إلى النطاق."
    },
    {
      "en": "The account belongs to this domain.",
      "ar": "ينتمي الحساب إلى هذا النطاق."
    }
  ],
  "186": [
    {
      "en": "The domain controller authenticates users.",
      "ar": "يتحقق متحكم النطاق من هوية المستخدمين."
    },
    {
      "en": "Check connectivity to the domain controller.",
      "ar": "تحقق من الاتصال بمتحكم النطاق."
    }
  ],
  "187": [
    {
      "en": "Contact the administrator.",
      "ar": "تواصل مع المسؤول."
    },
    {
      "en": "The administrator created a new account.",
      "ar": "أنشأ المسؤول حساباً جديداً."
    }
  ],
  "188": [
    {
      "en": "Enter your credentials.",
      "ar": "أدخل بيانات اعتمادك."
    },
    {
      "en": "The credentials are invalid.",
      "ar": "بيانات الاعتماد غير صالحة."
    }
  ],
  "190": [
    {
      "en": "We need access to the server.",
      "ar": "نحتاج إلى صلاحية الوصول إلى الخادم."
    },
    {
      "en": "Access is limited to authorized users.",
      "ar": "الوصول مقتصر على المستخدمين المصرح لهم."
    }
  ],
  "191": [
    {
      "en": "A security restriction blocks the connection.",
      "ar": "يمنع قيد أمني الاتصال."
    },
    {
      "en": "The administrator removed the restriction.",
      "ar": "أزال المسؤول القيد."
    }
  ],
  "192": [
    {
      "en": "Security is a priority.",
      "ar": "الأمن أولوية."
    },
    {
      "en": "Review the security settings.",
      "ar": "راجع إعدادات الأمان."
    }
  ],
  "193": [
    {
      "en": "Follow the company policy.",
      "ar": "اتبع سياسة الشركة."
    },
    {
      "en": "The new policy requires approval.",
      "ar": "تتطلب السياسة الجديدة موافقة."
    }
  ],
  "194": [
    {
      "en": "We must ensure compliance with security requirements.",
      "ar": "يجب ضمان الامتثال لمتطلبات الأمان."
    },
    {
      "en": "The audit checks compliance.",
      "ar": "يتحقق التدقيق من الامتثال."
    }
  ],
  "195": [
    {
      "en": "The firewall blocks the connection.",
      "ar": "يمنع جدار الحماية الاتصال."
    },
    {
      "en": "Review the firewall rules.",
      "ar": "راجع قواعد جدار الحماية."
    }
  ],
  "196": [
    {
      "en": "The application uses port 443.",
      "ar": "يستخدم التطبيق المنفذ 443."
    },
    {
      "en": "Check whether the port is accessible.",
      "ar": "تحقق من إمكانية الوصول إلى المنفذ."
    }
  ],
  "197": [
    {
      "en": "Save the files in the shared folder.",
      "ar": "احفظ الملفات في المجلد المشترك."
    },
    {
      "en": "We cannot access the shared folder.",
      "ar": "لا نستطيع الوصول إلى المجلد المشترك."
    }
  ],
  "198": [
    {
      "en": "Copy the file to this path.",
      "ar": "انسخ الملف إلى هذا المسار."
    },
    {
      "en": "The specified path does not exist.",
      "ar": "المسار المحدد غير موجود."
    }
  ],
  "199": [
    {
      "en": "Create a new directory.",
      "ar": "أنشئ دليلاً جديداً."
    },
    {
      "en": "The directory contains configuration files.",
      "ar": "يحتوي الدليل على ملفات الإعدادات."
    }
  ],
  "200": [
    {
      "en": "The service is not running.",
      "ar": "الخدمة لا تعمل."
    },
    {
      "en": "Restart the service manually.",
      "ar": "أعد تشغيل الخدمة يدوياً."
    }
  ],
  "201": [
    {
      "en": "The process is running in the background.",
      "ar": "تعمل العملية في الخلفية."
    },
    {
      "en": "Check whether the process has stopped.",
      "ar": "تحقق مما إذا كانت العملية قد توقفت."
    }
  ],
  "202": [
    {
      "en": "The application requires an update.",
      "ar": "يتطلب التطبيق تحديثاً."
    },
    {
      "en": "Close the application before restarting.",
      "ar": "أغلق التطبيق قبل إعادة التشغيل."
    }
  ],
  "203": [
    {
      "en": "Update the operating system.",
      "ar": "حدّث نظام التشغيل."
    },
    {
      "en": "The operating system supports this driver.",
      "ar": "يدعم نظام التشغيل برنامج التشغيل هذا."
    }
  ],
  "204": [
    {
      "en": "Install the correct driver.",
      "ar": "ثبّت برنامج التشغيل الصحيح."
    },
    {
      "en": "The driver is incompatible with this device.",
      "ar": "برنامج التشغيل غير متوافق مع هذا الجهاز."
    }
  ],
  "205": [
    {
      "en": "The application has a missing dependency.",
      "ar": "يفتقد التطبيق أحد المتطلبات البرمجية."
    },
    {
      "en": "Check each dependency before installation.",
      "ar": "تحقق من كل متطلب برمجي قبل التثبيت."
    }
  ],
  "206": [
    {
      "en": "The application requires a newer framework.",
      "ar": "يتطلب التطبيق إطار عمل أحدث."
    },
    {
      "en": "Check the installed framework version.",
      "ar": "تحقق من إصدار إطار العمل المثبت."
    }
  ],
  "207": [
    {
      "en": "The database connection failed.",
      "ar": "فشل الاتصال بقاعدة البيانات."
    },
    {
      "en": "Back up the database regularly.",
      "ar": "أنشئ نسخة احتياطية من قاعدة البيانات بانتظام."
    }
  ],
  "208": [
    {
      "en": "Create a backup before the upgrade.",
      "ar": "أنشئ نسخة احتياطية قبل الترقية."
    },
    {
      "en": "We restored the latest backup.",
      "ar": "استعدنا أحدث نسخة احتياطية."
    }
  ],
  "209": [
    {
      "en": "The recovery process was successful.",
      "ar": "نجحت عملية الاستعادة."
    },
    {
      "en": "Test the recovery procedure.",
      "ar": "اختبر إجراء الاستعادة."
    }
  ],
  "210": [
    {
      "en": "The computer fails to boot.",
      "ar": "يفشل الكمبيوتر في الإقلاع."
    },
    {
      "en": "Change the boot order in the BIOS.",
      "ar": "غيّر ترتيب الإقلاع في BIOS."
    }
  ],
  "211": [
    {
      "en": "The server needs more storage.",
      "ar": "يحتاج الخادم إلى مساحة تخزين إضافية."
    },
    {
      "en": "Check the available storage.",
      "ar": "تحقق من مساحة التخزين المتاحة."
    }
  ],
  "212": [
    {
      "en": "The application uses too much memory.",
      "ar": "يستهلك التطبيق ذاكرة كبيرة جداً."
    },
    {
      "en": "Check the available memory.",
      "ar": "تحقق من الذاكرة المتاحة."
    }
  ],
  "213": [
    {
      "en": "The disk has two partitions.",
      "ar": "يحتوي القرص على قسمين."
    },
    {
      "en": "Check the size of each partition.",
      "ar": "تحقق من حجم كل قسم."
    }
  ],
  "214": [
    {
      "en": "Run this command in CMD.",
      "ar": "نفّذ هذا الأمر في CMD."
    },
    {
      "en": "The command returned an error.",
      "ar": "أعاد الأمر رسالة خطأ."
    }
  ],
  "215": [
    {
      "en": "Command execution was successful.",
      "ar": "نجح تنفيذ الأمر."
    },
    {
      "en": "The error occurred during execution.",
      "ar": "حدث الخطأ أثناء التنفيذ."
    }
  ],
  "216": [
    {
      "en": "The server returned a response.",
      "ar": "أعاد الخادم استجابة."
    },
    {
      "en": "We received no response from the server.",
      "ar": "لم نتلق استجابة من الخادم."
    }
  ],
  "217": [
    {
      "en": "The request failed due to a timeout.",
      "ar": "فشل الطلب بسبب انتهاء المهلة."
    },
    {
      "en": "Increase the timeout if necessary.",
      "ar": "زد المهلة إذا لزم الأمر."
    }
  ],
  "218": [
    {
      "en": "The client reported a connection refused error.",
      "ar": "أبلغ العميل عن خطأ رفض الاتصال."
    },
    {
      "en": "Check the service when you see Connection refused.",
      "ar": "تحقق من الخدمة عند ظهور رسالة رفض الاتصال."
    }
  ],
  "219": [
    {
      "en": "The system displayed Access denied.",
      "ar": "عرض النظام رسالة رفض الوصول."
    },
    {
      "en": "We received an access denied error.",
      "ar": "تلقينا خطأ رفض الوصول."
    }
  ]
});
Object.assign(examples,{
  "221": [
    {
      "en": "The activity starts tomorrow.",
      "ar": "يبدأ النشاط غداً."
    },
    {
      "en": "We completed the activity.",
      "ar": "أكملنا النشاط."
    }
  ],
  "222": [
    {
      "en": "Submit the deliverable today.",
      "ar": "سلّم المخرج المطلوب اليوم."
    },
    {
      "en": "The deliverable meets the requirements.",
      "ar": "يستوفي المخرج المتطلبات."
    }
  ],
  "223": [
    {
      "en": "We made good progress.",
      "ar": "أحرزنا تقدماً جيداً."
    },
    {
      "en": "Track the progress daily.",
      "ar": "تابع التقدم يومياً."
    }
  ],
  "224": [
    {
      "en": "Please update the status.",
      "ar": "يرجى تحديث الحالة."
    },
    {
      "en": "The current status is unknown.",
      "ar": "الحالة الحالية غير معروفة."
    }
  ],
  "225": [
    {
      "en": "The installation is completed.",
      "ar": "اكتمل التثبيت."
    },
    {
      "en": "All completed tasks are listed.",
      "ar": "جميع المهام المكتملة مدرجة."
    }
  ],
  "226": [
    {
      "en": "The work is in progress.",
      "ar": "العمل قيد التنفيذ."
    },
    {
      "en": "The upgrade is still in progress.",
      "ar": "لا تزال الترقية قيد التنفيذ."
    }
  ],
  "227": [
    {
      "en": "Two issues remain outstanding.",
      "ar": "لا تزال مشكلتان عالقتين."
    },
    {
      "en": "Review the outstanding tasks.",
      "ar": "راجع المهام العالقة."
    }
  ],
  "228": [
    {
      "en": "Finish the remaining work.",
      "ar": "أنه العمل المتبقي."
    },
    {
      "en": "We have three remaining tasks.",
      "ar": "لدينا ثلاث مهام متبقية."
    }
  ],
  "229": [
    {
      "en": "This is a mandatory requirement.",
      "ar": "هذا متطلب إلزامي."
    },
    {
      "en": "Confirm each requirement.",
      "ar": "أكد كل متطلب."
    }
  ],
  "230": [
    {
      "en": "Confirm site readiness.",
      "ar": "أكد جاهزية الموقع."
    },
    {
      "en": "We assessed operational readiness.",
      "ar": "قيّمنا الجاهزية التشغيلية."
    }
  ],
  "231": [
    {
      "en": "Preparation takes two days.",
      "ar": "يستغرق التجهيز يومين."
    },
    {
      "en": "We finished the preparation.",
      "ar": "أنهينا التجهيز."
    }
  ],
  "233": [
    {
      "en": "The deadline is Friday.",
      "ar": "الموعد النهائي يوم الجمعة."
    },
    {
      "en": "We must meet the deadline.",
      "ar": "يجب الالتزام بالموعد النهائي."
    }
  ],
  "234": [
    {
      "en": "We reached a major milestone.",
      "ar": "حققنا مرحلة رئيسية."
    },
    {
      "en": "The next milestone is testing.",
      "ar": "المرحلة الرئيسية التالية هي الاختبار."
    }
  ],
  "235": [
    {
      "en": "We achieved our target.",
      "ar": "حققنا هدفنا."
    },
    {
      "en": "Set a realistic target.",
      "ar": "حدد هدفاً واقعياً."
    }
  ],
  "236": [
    {
      "en": "Define the project scope.",
      "ar": "حدد نطاق المشروع."
    },
    {
      "en": "This task is outside the scope.",
      "ar": "هذه المهمة خارج النطاق."
    }
  ],
  "237": [
    {
      "en": "This is my responsibility.",
      "ar": "هذه مسؤوليتي."
    },
    {
      "en": "Clarify each team's responsibility.",
      "ar": "وضح مسؤولية كل فريق."
    }
  ],
  "238": [
    {
      "en": "Who is responsible for testing?",
      "ar": "من المسؤول عن الاختبار؟"
    },
    {
      "en": "I am responsible for maintenance.",
      "ar": "أنا مسؤول عن الصيانة."
    }
  ],
  "239": [
    {
      "en": "We are waiting for approval.",
      "ar": "ننتظر الموافقة."
    },
    {
      "en": "Obtain approval before deployment.",
      "ar": "احصل على الموافقة قبل النشر."
    }
  ],
  "240": [
    {
      "en": "We received written confirmation.",
      "ar": "تلقينا تأكيداً كتابياً."
    },
    {
      "en": "Please send confirmation today.",
      "ar": "يرجى إرسال التأكيد اليوم."
    }
  ],
  "241": [
    {
      "en": "We need an entry permit.",
      "ar": "نحتاج إلى تصريح دخول."
    },
    {
      "en": "The permit expires tomorrow.",
      "ar": "ينتهي التصريح غداً."
    }
  ],
  "242": [
    {
      "en": "I requested a business trip.",
      "ar": "طلبت رحلة عمل."
    },
    {
      "en": "The business trip lasts three days.",
      "ar": "تستغرق رحلة العمل ثلاثة أيام."
    }
  ],
  "243": [
    {
      "en": "I received a new assignment.",
      "ar": "تلقيت تكليفاً جديداً."
    },
    {
      "en": "Review the assignment details.",
      "ar": "راجع تفاصيل التكليف."
    }
  ],
  "244": [
    {
      "en": "The work requires coordination.",
      "ar": "يتطلب العمل التنسيق."
    },
    {
      "en": "Good coordination reduces delays.",
      "ar": "يقلل التنسيق الجيد التأخير."
    }
  ],
  "245": [
    {
      "en": "Access remains a challenge.",
      "ar": "لا يزال الوصول يمثل تحدياً."
    },
    {
      "en": "We discussed each challenge.",
      "ar": "ناقشنا كل تحدٍ."
    }
  ],
  "246": [
    {
      "en": "Missing access is a blocker.",
      "ar": "عدم توفر الوصول عائق يمنع التقدم."
    },
    {
      "en": "We resolved the blocker.",
      "ar": "أزلنا العائق."
    }
  ],
  "247": [
    {
      "en": "Attach evidence of testing.",
      "ar": "أرفق أدلة الاختبار."
    },
    {
      "en": "We collected supporting evidence.",
      "ar": "جمعنا الأدلة الداعمة."
    }
  ],
  "248": [
    {
      "en": "Implementation begins next week.",
      "ar": "يبدأ التنفيذ الأسبوع المقبل."
    },
    {
      "en": "The implementation was successful.",
      "ar": "نجح التنفيذ."
    }
  ],
  "249": [
    {
      "en": "Deployment requires approval.",
      "ar": "يتطلب النشر موافقة."
    },
    {
      "en": "We completed the deployment.",
      "ar": "أكملنا النشر."
    }
  ],
  "251": [
    {
      "en": "I am writing regarding the issue.",
      "ar": "أكتب بخصوص المشكلة."
    },
    {
      "en": "We have a question regarding access.",
      "ar": "لدينا استفسار بخصوص الوصول."
    }
  ],
  "252": [
    {
      "en": "I have a question concerning the upgrade.",
      "ar": "لدي استفسار بشأن الترقية."
    },
    {
      "en": "We received feedback concerning the report.",
      "ar": "تلقينا ملاحظات بشأن التقرير."
    }
  ],
  "253": [
    {
      "en": "Please review the attached file.",
      "ar": "يرجى مراجعة الملف المرفق."
    },
    {
      "en": "The logs are attached.",
      "ar": "السجلات مرفقة."
    }
  ],
  "254": [
    {
      "en": "Open the attachment.",
      "ar": "افتح المرفق."
    },
    {
      "en": "The attachment contains the report.",
      "ar": "يحتوي المرفق على التقرير."
    }
  ],
  "255": [
    {
      "en": "I appreciate your help.",
      "ar": "أقدر مساعدتك."
    },
    {
      "en": "We appreciate your quick response.",
      "ar": "نقدر ردك السريع."
    }
  ],
  "256": [
    {
      "en": "We need your assistance.",
      "ar": "نحتاج إلى مساعدتك."
    },
    {
      "en": "Thank you for your assistance.",
      "ar": "شكراً لمساعدتك."
    }
  ],
  "257": [
    {
      "en": "Contact technical support.",
      "ar": "تواصل مع الدعم الفني."
    },
    {
      "en": "We appreciate your support.",
      "ar": "نقدر دعمك."
    }
  ],
  "258": [
    {
      "en": "This request is urgent.",
      "ar": "هذا الطلب عاجل."
    },
    {
      "en": "We need urgent assistance.",
      "ar": "نحتاج إلى مساعدة عاجلة."
    }
  ],
  "259": [
    {
      "en": "Are you available tomorrow?",
      "ar": "هل أنت متاح غداً؟"
    },
    {
      "en": "The files are available now.",
      "ar": "الملفات متاحة الآن."
    }
  ],
  "260": [
    {
      "en": "Please suggest a suitable time.",
      "ar": "يرجى اقتراح وقت مناسب."
    },
    {
      "en": "This option is suitable for us.",
      "ar": "هذا الخيار مناسب لنا."
    }
  ],
  "261": [
    {
      "en": "Is Monday convenient for you?",
      "ar": "هل يوم الاثنين مناسب لك؟"
    },
    {
      "en": "Choose a convenient time.",
      "ar": "اختر وقتاً مناسباً."
    }
  ],
  "262": [
    {
      "en": "We have a live session today.",
      "ar": "لدينا جلسة مباشرة اليوم."
    },
    {
      "en": "Please join the session.",
      "ar": "يرجى الانضمام إلى الجلسة."
    }
  ],
  "263": [
    {
      "en": "The meeting starts at ten.",
      "ar": "يبدأ الاجتماع الساعة العاشرة."
    },
    {
      "en": "Can we arrange a meeting?",
      "ar": "هل يمكننا ترتيب اجتماع؟"
    }
  ],
  "264": [
    {
      "en": "Thank you for the discussion.",
      "ar": "شكراً على المناقشة."
    },
    {
      "en": "We had a useful discussion.",
      "ar": "أجرينا مناقشة مفيدة."
    }
  ],
  "265": [
    {
      "en": "We need further clarification.",
      "ar": "نحتاج إلى مزيد من التوضيح."
    },
    {
      "en": "Thank you for the clarification.",
      "ar": "شكراً على التوضيح."
    }
  ],
  "266": [
    {
      "en": "Do you have a suggestion?",
      "ar": "هل لديك اقتراح؟"
    },
    {
      "en": "We considered your suggestion.",
      "ar": "درسنا اقتراحك."
    }
  ],
  "267": [
    {
      "en": "We followed your recommendation.",
      "ar": "اتبعنا توصيتك."
    },
    {
      "en": "Please provide a recommendation.",
      "ar": "يرجى تقديم توصية."
    }
  ],
  "268": [
    {
      "en": "Read each instruction carefully.",
      "ar": "اقرأ كل تعليمة بعناية."
    },
    {
      "en": "We received an instruction to stop.",
      "ar": "تلقينا تعليمات بالتوقف."
    }
  ],
  "269": [
    {
      "en": "Follow the approved procedure.",
      "ar": "اتبع الإجراء المعتمد."
    },
    {
      "en": "Please share the procedure.",
      "ar": "يرجى مشاركة الإجراء."
    }
  ],
  "270": [
    {
      "en": "What is the next step?",
      "ar": "ما الخطوة التالية؟"
    },
    {
      "en": "Repeat the first step.",
      "ar": "كرر الخطوة الأولى."
    }
  ],
  "271": [
    {
      "en": "Explain this detail.",
      "ar": "اشرح هذه الجزئية."
    },
    {
      "en": "We discussed every detail.",
      "ar": "ناقشنا كل التفاصيل."
    }
  ],
  "272": [
    {
      "en": "Thank you for the information.",
      "ar": "شكراً على المعلومات."
    },
    {
      "en": "We need more information.",
      "ar": "نحتاج إلى مزيد من المعلومات."
    }
  ],
  "273": [
    {
      "en": "Further testing is required.",
      "ar": "يلزم إجراء اختبارات إضافية."
    },
    {
      "en": "Contact us for further details.",
      "ar": "تواصل معنا لمزيد من التفاصيل."
    }
  ],
  "274": [
    {
      "en": "Review the previous report.",
      "ar": "راجع التقرير السابق."
    },
    {
      "en": "The previous version worked.",
      "ar": "كان الإصدار السابق يعمل."
    }
  ],
  "275": [
    {
      "en": "Confirm the current status.",
      "ar": "أكد الحالة الحالية."
    },
    {
      "en": "The current configuration is correct.",
      "ar": "الإعداد الحالي صحيح."
    }
  ],
  "276": [
    {
      "en": "Install the latest version.",
      "ar": "ثبّت أحدث إصدار."
    },
    {
      "en": "Please share the latest update.",
      "ar": "يرجى مشاركة آخر تحديث."
    }
  ],
  "277": [
    {
      "en": "I apologize for the delay.",
      "ar": "أعتذر عن التأخير."
    },
    {
      "en": "We apologize for the inconvenience.",
      "ar": "نعتذر عن الإزعاج."
    }
  ],
  "278": [
    {
      "en": "There was a delay in delivery.",
      "ar": "حدث تأخير في التسليم."
    },
    {
      "en": "Please explain the delay.",
      "ar": "يرجى توضيح سبب التأخير."
    }
  ],
  "279": [
    {
      "en": "We need to postpone the meeting.",
      "ar": "نحتاج إلى تأجيل الاجتماع."
    },
    {
      "en": "Can we postpone the test?",
      "ar": "هل يمكننا تأجيل الاختبار؟"
    }
  ],
  "280": [
    {
      "en": "Please arrange a meeting.",
      "ar": "يرجى ترتيب اجتماع."
    },
    {
      "en": "I will arrange the visit.",
      "ar": "سأرتب الزيارة."
    }
  ],
  "281": [
    {
      "en": "Can you join the call?",
      "ar": "هل يمكنك الانضمام إلى المكالمة؟"
    },
    {
      "en": "Please join us tomorrow.",
      "ar": "يرجى الانضمام إلينا غداً."
    }
  ],
  "282": [
    {
      "en": "I will attend the meeting.",
      "ar": "سأحضر الاجتماع."
    },
    {
      "en": "Can you attend the session?",
      "ar": "هل يمكنك حضور الجلسة؟"
    }
  ],
  "283": [
    {
      "en": "We need to discuss the issue.",
      "ar": "نحتاج إلى مناقشة المشكلة."
    },
    {
      "en": "Let's discuss the requirements.",
      "ar": "لنناقش المتطلبات."
    }
  ],
  "284": [
    {
      "en": "Please mention the ticket number.",
      "ar": "يرجى ذكر رقم التذكرة."
    },
    {
      "en": "Did you mention the error?",
      "ar": "هل ذكرت الخطأ؟"
    }
  ],
  "285": [
    {
      "en": "Please inform the team.",
      "ar": "يرجى إبلاغ الفريق."
    },
    {
      "en": "I will inform you of any changes.",
      "ar": "سأبلغك بأي تغييرات."
    }
  ],
  "286": [
    {
      "en": "Notify us when it is ready.",
      "ar": "أبلغنا عندما يصبح جاهزاً."
    },
    {
      "en": "Please notify the administrator.",
      "ar": "يرجى إخطار المسؤول."
    }
  ],
  "287": [
    {
      "en": "Please respond to the email.",
      "ar": "يرجى الرد على البريد الإلكتروني."
    },
    {
      "en": "We will respond shortly.",
      "ar": "سنرد قريباً."
    }
  ],
  "289": [
    {
      "en": "Regarding the issue, we need more logs.",
      "ar": "بخصوص المشكلة، نحتاج إلى سجلات إضافية."
    },
    {
      "en": "Regarding the issue, testing is ongoing.",
      "ar": "بخصوص المشكلة، لا يزال الاختبار جارياً."
    }
  ],
  "290": [
    {
      "en": "According to the report, the test passed.",
      "ar": "وفقاً للتقرير، نجح الاختبار."
    },
    {
      "en": "According to the instructions, restart the device.",
      "ar": "وفقاً للتعليمات، أعد تشغيل الجهاز."
    }
  ],
  "291": [
    {
      "en": "As discussed, we will start tomorrow.",
      "ar": "كما ناقشنا، سنبدأ غداً."
    },
    {
      "en": "As discussed, access is required.",
      "ar": "كما ناقشنا، يلزم توفر صلاحية الوصول."
    }
  ],
  "292": [
    {
      "en": "As requested, I attached the logs.",
      "ar": "حسب طلبك، أرفقت السجلات."
    },
    {
      "en": "As requested, we updated the report.",
      "ar": "حسب طلبك، حدّثنا التقرير."
    }
  ],
  "293": [
    {
      "en": "As expected, the test passed.",
      "ar": "كما توقعنا، نجح الاختبار."
    },
    {
      "en": "The system works as expected.",
      "ar": "يعمل النظام كما هو متوقع."
    }
  ],
  "294": [
    {
      "en": "As mentioned, the issue persists.",
      "ar": "كما ذكرت، لا تزال المشكلة مستمرة."
    },
    {
      "en": "As mentioned, we need approval.",
      "ar": "كما ذكرت، نحتاج إلى الموافقة."
    }
  ],
  "295": [
    {
      "en": "I am writing on behalf of the team.",
      "ar": "أكتب نيابة عن الفريق."
    },
    {
      "en": "Thank you on behalf of our department.",
      "ar": "شكراً لك نيابة عن قسمنا."
    }
  ],
  "296": [
    {
      "en": "Thank you in advance.",
      "ar": "شكراً مقدماً."
    },
    {
      "en": "Please book the room in advance.",
      "ar": "يرجى حجز الغرفة مسبقاً."
    }
  ],
  "297": [
    {
      "en": "Meanwhile, we will review the logs.",
      "ar": "في هذه الأثناء، سنراجع السجلات."
    },
    {
      "en": "Meanwhile, the team prepared the equipment.",
      "ar": "في هذه الأثناء، جهز الفريق المعدات."
    }
  ],
  "298": [
    {
      "en": "We are currently testing the system.",
      "ar": "نختبر النظام حالياً."
    },
    {
      "en": "The server is currently unavailable.",
      "ar": "الخادم غير متاح حالياً."
    }
  ],
  "299": [
    {
      "en": "Unfortunately, the test failed.",
      "ar": "للأسف، فشل الاختبار."
    },
    {
      "en": "Unfortunately, I cannot attend.",
      "ar": "للأسف، لا أستطيع الحضور."
    }
  ]
});
Object.assign(examples,{
  "301": [
    {
      "en": "We stopped because of the rain.",
      "ar": "توقفنا بسبب المطر."
    },
    {
      "en": "The test failed because of a missing file.",
      "ar": "فشل الاختبار بسبب ملف مفقود."
    }
  ],
  "302": [
    {
      "en": "The delay was due to traffic.",
      "ar": "كان التأخير بسبب الازدحام."
    },
    {
      "en": "The service stopped due to an error.",
      "ar": "توقفت الخدمة بسبب خطأ."
    }
  ],
  "304": [
    {
      "en": "Although it was late, we continued.",
      "ar": "رغم تأخر الوقت، واصلنا العمل."
    },
    {
      "en": "Although the test passed, we checked again.",
      "ar": "رغم نجاح الاختبار، تحققنا مجدداً."
    }
  ],
  "305": [
    {
      "en": "The server is offline; therefore, we cannot connect.",
      "ar": "الخادم غير متصل، ولذلك لا نستطيع الاتصال."
    },
    {
      "en": "Access is required; therefore, we must wait.",
      "ar": "الوصول مطلوب، ولذلك يجب أن ننتظر."
    }
  ],
  "306": [
    {
      "en": "Hurry up; otherwise, we will be late.",
      "ar": "أسرع وإلا سنتأخر."
    },
    {
      "en": "Save the file; otherwise, changes may be lost.",
      "ar": "احفظ الملف وإلا فقد تضيع التغييرات."
    }
  ],
  "307": [
    {
      "en": "Use this cable instead.",
      "ar": "استخدم هذا الكابل بدلاً منه."
    },
    {
      "en": "We stayed home instead of travelling.",
      "ar": "بقينا في المنزل بدلاً من السفر."
    }
  ],
  "308": [
    {
      "en": "I also checked the logs.",
      "ar": "فحصت السجلات أيضاً."
    },
    {
      "en": "The system also supports this feature.",
      "ar": "يدعم النظام هذه الميزة أيضاً."
    }
  ],
  "309": [
    {
      "en": "In addition, we need approval.",
      "ar": "بالإضافة إلى ذلك، نحتاج إلى الموافقة."
    },
    {
      "en": "In addition to testing, we prepared a report.",
      "ar": "بالإضافة إلى الاختبار، أعددنا تقريراً."
    }
  ],
  "310": [
    {
      "en": "Check the file before sending it.",
      "ar": "افحص الملف قبل إرساله."
    },
    {
      "en": "Call me before the meeting.",
      "ar": "اتصل بي قبل الاجتماع."
    }
  ],
  "311": [
    {
      "en": "Restart the device after installation.",
      "ar": "أعد تشغيل الجهاز بعد التثبيت."
    },
    {
      "en": "We met after lunch.",
      "ar": "التقينا بعد الغداء."
    }
  ],
  "312": [
    {
      "en": "The error occurred during testing.",
      "ar": "حدث الخطأ أثناء الاختبار."
    },
    {
      "en": "Do not interrupt me during the call.",
      "ar": "لا تقاطعني أثناء المكالمة."
    }
  ],
  "313": [
    {
      "en": "I checked the logs while you waited.",
      "ar": "فحصت السجلات بينما كنت تنتظر."
    },
    {
      "en": "The error appeared while I was working.",
      "ar": "ظهر الخطأ بينما كنت أعمل."
    }
  ],
  "314": [
    {
      "en": "Wait until the test finishes.",
      "ar": "انتظر حتى ينتهي الاختبار."
    },
    {
      "en": "The office is open until five.",
      "ar": "المكتب مفتوح حتى الخامسة."
    }
  ],
  "315": [
    {
      "en": "I have worked here since Monday.",
      "ar": "أعمل هنا منذ الاثنين."
    },
    {
      "en": "Since you are ready, we can start.",
      "ar": "بما أنك جاهز، يمكننا البدء."
    }
  ],
  "316": [
    {
      "en": "I have already sent the email.",
      "ar": "أرسلت البريد بالفعل."
    },
    {
      "en": "The file is already available.",
      "ar": "الملف متاح بالفعل."
    }
  ],
  "317": [
    {
      "en": "The issue still exists.",
      "ar": "لا تزال المشكلة موجودة."
    },
    {
      "en": "We are still waiting.",
      "ar": "ما زلنا ننتظر."
    }
  ],
  "318": [
    {
      "en": "We have not received approval yet.",
      "ar": "لم نتلق الموافقة بعد."
    },
    {
      "en": "Is the report ready yet?",
      "ar": "هل أصبح التقرير جاهزاً؟"
    }
  ],
  "319": [
    {
      "en": "Please try again.",
      "ar": "يرجى المحاولة مجدداً."
    },
    {
      "en": "The error appeared again.",
      "ar": "ظهر الخطأ مجدداً."
    }
  ],
  "320": [
    {
      "en": "The work is almost finished.",
      "ar": "أوشك العمل على الانتهاء."
    },
    {
      "en": "I almost missed the flight.",
      "ar": "كدت أفوّت الرحلة."
    }
  ],
  "321": [
    {
      "en": "That is exactly what I need.",
      "ar": "هذا بالضبط ما أحتاجه."
    },
    {
      "en": "Follow the instructions exactly.",
      "ar": "اتبع التعليمات بدقة."
    }
  ],
  "322": [
    {
      "en": "I enjoy travelling, especially by train.",
      "ar": "أستمتع بالسفر، خاصة بالقطار."
    },
    {
      "en": "Be careful, especially during testing.",
      "ar": "كن حذراً، خصوصاً أثناء الاختبار."
    }
  ],
  "323": [
    {
      "en": "Actually, the file is missing.",
      "ar": "في الواقع، الملف مفقود."
    },
    {
      "en": "I actually prefer this option.",
      "ar": "في الحقيقة، أفضل هذا الخيار."
    }
  ],
  "324": [
    {
      "en": "It will probably work.",
      "ar": "من المحتمل أن يعمل."
    },
    {
      "en": "We will probably finish tomorrow.",
      "ar": "سننتهي غداً على الأرجح."
    }
  ],
  "325": [
    {
      "en": "Could you possibly help us?",
      "ar": "هل يمكنك مساعدتنا إن أمكن؟"
    },
    {
      "en": "The delay is possibly related to access.",
      "ar": "قد يكون التأخير مرتبطاً بالوصول."
    }
  ],
  "326": [
    {
      "en": "The device normally starts quickly.",
      "ar": "يبدأ الجهاز عادةً بسرعة."
    },
    {
      "en": "I normally work in the morning.",
      "ar": "أعمل عادةً في الصباح."
    }
  ],
  "327": [
    {
      "en": "I usually arrive early.",
      "ar": "أصل مبكراً عادةً."
    },
    {
      "en": "The test usually takes ten minutes.",
      "ar": "يستغرق الاختبار عادة عشر دقائق."
    }
  ],
  "328": [
    {
      "en": "The connection sometimes fails.",
      "ar": "يفشل الاتصال أحياناً."
    },
    {
      "en": "I sometimes work remotely.",
      "ar": "أعمل عن بُعد أحياناً."
    }
  ],
  "329": [
    {
      "en": "Report the issue immediately.",
      "ar": "أبلغ عن المشكلة فوراً."
    },
    {
      "en": "We responded immediately.",
      "ar": "استجبنا فوراً."
    }
  ],
  "331": [
    {
      "en": "This function validates the input.",
      "ar": "تتحقق هذه الدالة من المدخلات."
    },
    {
      "en": "Call the function again.",
      "ar": "استدع الدالة مجدداً."
    }
  ],
  "333": [
    {
      "en": "Clone the repository.",
      "ar": "استنسخ المستودع."
    },
    {
      "en": "The repository contains the source code.",
      "ar": "يحتوي المستودع على الشفرة المصدرية."
    }
  ],
  "334": [
    {
      "en": "Create a new branch.",
      "ar": "أنشئ فرعاً جديداً."
    },
    {
      "en": "Switch to the develop branch.",
      "ar": "انتقل إلى فرع التطوير."
    }
  ],
  "335": [
    {
      "en": "Review the latest commit.",
      "ar": "راجع آخر تسجيل للتغييرات."
    },
    {
      "en": "Each commit has a message.",
      "ar": "لكل تسجيل تغييرات رسالة."
    }
  ],
  "336": [
    {
      "en": "Merge the changes into main.",
      "ar": "ادمج التغييرات في الفرع الرئيسي."
    },
    {
      "en": "We resolved the merge conflict.",
      "ar": "حللنا تعارض الدمج."
    }
  ],
  "337": [
    {
      "en": "The next release includes fixes.",
      "ar": "يتضمن الإصدار القادم إصلاحات."
    },
    {
      "en": "Test the release before deployment.",
      "ar": "اختبر الإصدار قبل النشر."
    }
  ],
  "338": [
    {
      "en": "Check the current version.",
      "ar": "تحقق من الإصدار الحالي."
    },
    {
      "en": "Install the latest version.",
      "ar": "ثبّت أحدث إصدار."
    }
  ],
  "339": [
    {
      "en": "We prepared a rollback plan.",
      "ar": "أعددنا خطة للتراجع عن التحديث."
    },
    {
      "en": "The rollback restored the previous version.",
      "ar": "أعاد التراجع الإصدار السابق."
    }
  ],
  "340": [
    {
      "en": "Test the database migration.",
      "ar": "اختبر ترحيل قاعدة البيانات."
    },
    {
      "en": "The migration added a new table.",
      "ar": "أضاف الترحيل جدولاً جديداً."
    }
  ],
  "341": [
    {
      "en": "Update the database schema.",
      "ar": "حدّث مخطط قاعدة البيانات."
    },
    {
      "en": "The schema defines the tables.",
      "ar": "يحدد المخطط الجداول."
    }
  ],
  "342": [
    {
      "en": "Run the query again.",
      "ar": "نفّذ الاستعلام مجدداً."
    },
    {
      "en": "The query returned ten records.",
      "ar": "أعاد الاستعلام عشرة سجلات."
    }
  ],
  "343": [
    {
      "en": "Save the record.",
      "ar": "احفظ السجل."
    },
    {
      "en": "Each record has a unique ID.",
      "ar": "لكل سجل معرف فريد."
    }
  ],
  "344": [
    {
      "en": "Remove the duplicate record.",
      "ar": "أزل السجل المكرر."
    },
    {
      "en": "The system detected a duplicate.",
      "ar": "اكتشف النظام عنصراً مكرراً."
    }
  ],
  "345": [
    {
      "en": "Text extraction was successful.",
      "ar": "نجح استخراج النص."
    },
    {
      "en": "Review the extraction results.",
      "ar": "راجع نتائج الاستخراج."
    }
  ],
  "346": [
    {
      "en": "Parsing converts text into structured data.",
      "ar": "يحول التحليل النص إلى بيانات منظمة."
    },
    {
      "en": "The error occurred during parsing.",
      "ar": "حدث الخطأ أثناء التحليل."
    }
  ],
  "347": [
    {
      "en": "We measured OCR accuracy.",
      "ar": "قسنا دقة التعرف الضوئي على الحروف."
    },
    {
      "en": "The update improved accuracy.",
      "ar": "حسّن التحديث الدقة."
    }
  ],
  "348": [
    {
      "en": "Save the manual correction.",
      "ar": "احفظ التصحيح اليدوي."
    },
    {
      "en": "The correction fixed the wrong value.",
      "ar": "أصلح التصحيح القيمة الخاطئة."
    }
  ],
  "349": [
    {
      "en": "Automation reduces manual work.",
      "ar": "تقلل الأتمتة العمل اليدوي."
    },
    {
      "en": "We added automation to the process.",
      "ar": "أضفنا الأتمتة إلى العملية."
    }
  ],
  "350": [
    {
      "en": "Review the current workflow.",
      "ar": "راجع سير العمل الحالي."
    },
    {
      "en": "The new workflow saves time.",
      "ar": "يوفر سير العمل الجديد الوقت."
    }
  ],
  "351": [
    {
      "en": "The interface is easy to use.",
      "ar": "الواجهة سهلة الاستخدام."
    },
    {
      "en": "We redesigned the mobile interface.",
      "ar": "أعدنا تصميم واجهة الجوال."
    }
  ],
  "352": [
    {
      "en": "The dashboard displays key metrics.",
      "ar": "تعرض لوحة المعلومات المؤشرات الرئيسية."
    },
    {
      "en": "Open the dashboard.",
      "ar": "افتح لوحة المعلومات."
    }
  ],
  "353": [
    {
      "en": "Apply a date filter.",
      "ar": "طبّق عامل تصفية التاريخ."
    },
    {
      "en": "The filter hides closed tickets.",
      "ar": "يخفي عامل التصفية التذاكر المغلقة."
    }
  ],
  "354": [
    {
      "en": "Use the search field.",
      "ar": "استخدم حقل البحث."
    },
    {
      "en": "Search for the ticket number.",
      "ar": "ابحث عن رقم التذكرة."
    }
  ],
  "355": [
    {
      "en": "Assign a role to each user.",
      "ar": "عيّن دوراً لكل مستخدم."
    },
    {
      "en": "The role controls permissions.",
      "ar": "يتحكم الدور في الصلاحيات."
    }
  ],
  "356": [
    {
      "en": "Test the API endpoint.",
      "ar": "اختبر نقطة نهاية واجهة البرمجة."
    },
    {
      "en": "The endpoint returns JSON.",
      "ar": "تعيد نقطة النهاية بيانات JSON."
    }
  ],
  "357": [
    {
      "en": "Start the Docker container.",
      "ar": "شغّل حاوية Docker."
    },
    {
      "en": "The container runs the backend.",
      "ar": "تشغّل الحاوية النظام الخلفي."
    }
  ],
  "358": [
    {
      "en": "Configure the test environment.",
      "ar": "اضبط بيئة الاختبار."
    },
    {
      "en": "The environment is ready.",
      "ar": "البيئة جاهزة."
    }
  ],
  "359": [
    {
      "en": "Review the system architecture.",
      "ar": "راجع معمارية النظام."
    },
    {
      "en": "The architecture separates the frontend and backend.",
      "ar": "تفصل المعمارية الواجهة الأمامية عن النظام الخلفي."
    }
  ],
  "360": [
    {
      "en": "Measure application performance.",
      "ar": "قس أداء التطبيق."
    },
    {
      "en": "The update improved performance.",
      "ar": "حسّن التحديث الأداء."
    }
  ],
  "361": [
    {
      "en": "Scalability is important for growth.",
      "ar": "قابلية التوسع مهمة للنمو."
    },
    {
      "en": "We tested database scalability.",
      "ar": "اختبرنا قابلية توسع قاعدة البيانات."
    }
  ],
  "362": [
    {
      "en": "The changes improve reliability.",
      "ar": "تحسن التغييرات الموثوقية."
    },
    {
      "en": "We monitor system reliability.",
      "ar": "نراقب موثوقية النظام."
    }
  ],
  "363": [
    {
      "en": "Update the dependency.",
      "ar": "حدّث الحزمة البرمجية المعتمَد عليها."
    },
    {
      "en": "The dependency is missing.",
      "ar": "الحزمة البرمجية المطلوبة مفقودة."
    }
  ],
  "364": [
    {
      "en": "Define the acceptance criteria.",
      "ar": "حدد معايير القبول."
    },
    {
      "en": "The feature meets the acceptance criteria.",
      "ar": "تستوفي الميزة معايير القبول."
    }
  ],
  "365": [
    {
      "en": "Write a test case for login.",
      "ar": "اكتب حالة اختبار لتسجيل الدخول."
    },
    {
      "en": "The test case passed.",
      "ar": "نجحت حالة الاختبار."
    }
  ],
  "366": [
    {
      "en": "Review the source code.",
      "ar": "راجع الشفرة المصدرية."
    },
    {
      "en": "The source code is in GitHub.",
      "ar": "الشفرة المصدرية موجودة في GitHub."
    }
  ],
  "367": [
    {
      "en": "Back up the production server.",
      "ar": "أنشئ نسخة احتياطية من خادم الإنتاج."
    },
    {
      "en": "The production server is online.",
      "ar": "خادم الإنتاج متصل."
    }
  ],
  "368": [
    {
      "en": "Test the update in the staging environment.",
      "ar": "اختبر التحديث في بيئة ما قبل الإنتاج."
    },
    {
      "en": "The staging environment mirrors production.",
      "ar": "تحاكي بيئة ما قبل الإنتاج بيئة الإنتاج."
    }
  ],
  "369": [
    {
      "en": "We improved the user experience.",
      "ar": "حسّنا تجربة المستخدم."
    },
    {
      "en": "User experience is a design priority.",
      "ar": "تجربة المستخدم أولوية تصميمية."
    }
  ]
});
Object.assign(examples,{
  "370": [
    {
      "en": "We booked accommodation near the airport.",
      "ar": "حجزنا مكان إقامة قرب المطار."
    },
    {
      "en": "Is accommodation included in the price?",
      "ar": "هل الإقامة مشمولة في السعر؟"
    }
  ],
  "372": [
    {
      "en": "What is your destination?",
      "ar": "ما وجهتك؟"
    },
    {
      "en": "We arrived at our destination.",
      "ar": "وصلنا إلى وجهتنا."
    }
  ],
  "373": [
    {
      "en": "Where can I collect my luggage?",
      "ar": "أين يمكنني استلام أمتعتي؟"
    },
    {
      "en": "My luggage is missing.",
      "ar": "أمتعتي مفقودة."
    }
  ],
  "374": [
    {
      "en": "Show your boarding pass.",
      "ar": "أبرز بطاقة الصعود إلى الطائرة."
    },
    {
      "en": "I printed my boarding pass.",
      "ar": "طبعت بطاقة الصعود إلى الطائرة."
    }
  ],
  "375": [
    {
      "en": "Can I have a receipt?",
      "ar": "هل يمكنني الحصول على إيصال؟"
    },
    {
      "en": "Keep the receipt.",
      "ar": "احتفظ بالإيصال."
    }
  ],
  "376": [
    {
      "en": "Please send me the invoice.",
      "ar": "يرجى إرسال الفاتورة."
    },
    {
      "en": "The invoice includes tax.",
      "ar": "تتضمن الفاتورة الضريبة."
    }
  ],
  "377": [
    {
      "en": "Can I make a card payment?",
      "ar": "هل يمكنني الدفع بالبطاقة؟"
    },
    {
      "en": "The payment was successful.",
      "ar": "نجح الدفع."
    }
  ],
  "379": [
    {
      "en": "Can I exchange this item?",
      "ar": "هل يمكنني استبدال هذا المنتج؟"
    },
    {
      "en": "Where can I exchange currency?",
      "ar": "أين يمكنني صرف العملات؟"
    }
  ],
  "380": [
    {
      "en": "I want to purchase a ticket.",
      "ar": "أريد شراء تذكرة."
    },
    {
      "en": "Keep proof of purchase.",
      "ar": "احتفظ بإثبات الشراء."
    }
  ],
  "381": [
    {
      "en": "When is the delivery expected?",
      "ar": "متى يتوقع التسليم؟"
    },
    {
      "en": "Is delivery free?",
      "ar": "هل التوصيل مجاني؟"
    }
  ],
  "382": [
    {
      "en": "What is the hotel address?",
      "ar": "ما عنوان الفندق؟"
    },
    {
      "en": "Please confirm your address.",
      "ar": "يرجى تأكيد عنوانك."
    }
  ],
  "383": [
    {
      "en": "Which direction should I go?",
      "ar": "في أي اتجاه ينبغي أن أذهب؟"
    },
    {
      "en": "We walked in the wrong direction.",
      "ar": "سرنا في الاتجاه الخاطئ."
    }
  ],
  "384": [
    {
      "en": "Is there a pharmacy nearby?",
      "ar": "هل توجد صيدلية قريبة؟"
    },
    {
      "en": "We stayed at a nearby hotel.",
      "ar": "أقمنا في فندق قريب."
    }
  ],
  "385": [
    {
      "en": "What is the distance to the airport?",
      "ar": "كم تبلغ المسافة إلى المطار؟"
    },
    {
      "en": "The hotel is within walking distance.",
      "ar": "الفندق على مسافة يمكن قطعها مشياً."
    }
  ],
  "386": [
    {
      "en": "Where is the entrance?",
      "ar": "أين المدخل؟"
    },
    {
      "en": "Wait near the main entrance.",
      "ar": "انتظر قرب المدخل الرئيسي."
    }
  ],
  "387": [
    {
      "en": "Where is the nearest exit?",
      "ar": "أين أقرب مخرج؟"
    },
    {
      "en": "Follow the signs to the exit.",
      "ar": "اتبع اللوحات إلى المخرج."
    }
  ],
  "388": [
    {
      "en": "I have an appointment tomorrow.",
      "ar": "لدي موعد غداً."
    },
    {
      "en": "Can I change my appointment?",
      "ar": "هل يمكنني تغيير موعدي؟"
    }
  ],
  "389": [
    {
      "en": "Is this room available?",
      "ar": "هل هذه الغرفة متاحة؟"
    },
    {
      "en": "No seats are available.",
      "ar": "لا توجد مقاعد متاحة."
    }
  ],
  "390": [
    {
      "en": "This hotel is expensive.",
      "ar": "هذا الفندق غالٍ."
    },
    {
      "en": "The taxi was too expensive.",
      "ar": "كانت سيارة الأجرة باهظة الثمن."
    }
  ],
  "391": [
    {
      "en": "We need affordable accommodation.",
      "ar": "نحتاج إلى إقامة بسعر مناسب."
    },
    {
      "en": "This restaurant is affordable.",
      "ar": "أسعار هذا المطعم مناسبة."
    }
  ],
  "392": [
    {
      "en": "Is there a discount?",
      "ar": "هل يوجد خصم؟"
    },
    {
      "en": "I received a ten percent discount.",
      "ar": "حصلت على خصم عشرة بالمئة."
    }
  ],
  "393": [
    {
      "en": "Does this product have a warranty?",
      "ar": "هل لهذا المنتج ضمان؟"
    },
    {
      "en": "The warranty lasts two years.",
      "ar": "يستمر الضمان سنتين."
    }
  ],
  "394": [
    {
      "en": "Breakfast is included.",
      "ar": "الإفطار مشمول."
    },
    {
      "en": "Is tax included in the price?",
      "ar": "هل الضريبة مشمولة في السعر؟"
    }
  ],
  "395": [
    {
      "en": "Are there additional charges?",
      "ar": "هل توجد رسوم إضافية؟"
    },
    {
      "en": "I need an additional towel.",
      "ar": "أحتاج إلى منشفة إضافية."
    }
  ],
  "396": [
    {
      "en": "Can you recommend a restaurant?",
      "ar": "هل يمكنك ترشيح مطعم؟"
    },
    {
      "en": "I recommend this hotel.",
      "ar": "أوصي بهذا الفندق."
    }
  ],
  "397": [
    {
      "en": "I prefer a window seat.",
      "ar": "أفضل مقعداً بجانب النافذة."
    },
    {
      "en": "Do you prefer tea or coffee?",
      "ar": "هل تفضل الشاي أم القهوة؟"
    }
  ],
  "398": [
    {
      "en": "The room is comfortable.",
      "ar": "الغرفة مريحة."
    },
    {
      "en": "These shoes are comfortable.",
      "ar": "هذا الحذاء مريح."
    }
  ],
  "399": [
    {
      "en": "Is a reservation necessary?",
      "ar": "هل الحجز ضروري؟"
    },
    {
      "en": "Bring the necessary documents.",
      "ar": "أحضر المستندات اللازمة."
    }
  ],
  "401": [
    {
      "en": "We restarted the device, but the issue still persists.",
      "ar": "أعدنا تشغيل الجهاز، لكن المشكلة لا تزال مستمرة."
    },
    {
      "en": "The issue still persists after the update.",
      "ar": "لا تزال المشكلة مستمرة بعد التحديث."
    }
  ],
  "402": [
    {
      "en": "The issue occurs intermittently during testing.",
      "ar": "تحدث المشكلة بشكل متقطع أثناء الاختبار."
    },
    {
      "en": "The issue occurs intermittently when we connect.",
      "ar": "تحدث المشكلة بشكل متقطع عند الاتصال."
    }
  ],
  "403": [
    {
      "en": "The application is not responding to commands.",
      "ar": "التطبيق لا يستجيب للأوامر."
    },
    {
      "en": "After login, the application is not responding.",
      "ar": "بعد تسجيل الدخول، لا يستجيب التطبيق."
    }
  ],
  "404": [
    {
      "en": "The service is not running on the server.",
      "ar": "الخدمة لا تعمل على الخادم."
    },
    {
      "en": "We checked and found that the service is not running.",
      "ar": "تحققنا ووجدنا أن الخدمة لا تعمل."
    }
  ],
  "405": [
    {
      "en": "The device restarts automatically during testing.",
      "ar": "يعيد الجهاز التشغيل تلقائياً أثناء الاختبار."
    },
    {
      "en": "The device restarts automatically every hour.",
      "ar": "يعيد الجهاز التشغيل تلقائياً كل ساعة."
    }
  ],
  "406": [
    {
      "en": "The error appears during startup every morning.",
      "ar": "يظهر الخطأ أثناء بدء التشغيل كل صباح."
    },
    {
      "en": "The error appears during startup after the upgrade.",
      "ar": "يظهر الخطأ أثناء بدء التشغيل بعد الترقية."
    }
  ],
  "407": [
    {
      "en": "The file is deleted automatically after import.",
      "ar": "يحذف الملف تلقائياً بعد الاستيراد."
    },
    {
      "en": "The file is deleted automatically when we copy it.",
      "ar": "يحذف الملف تلقائياً عندما ننسخه."
    }
  ],
  "408": [
    {
      "en": "The feedback fields are empty after processing.",
      "ar": "حقول الملاحظات فارغة بعد المعالجة."
    },
    {
      "en": "The feedback fields are empty in the report.",
      "ar": "حقول الملاحظات فارغة في التقرير."
    }
  ],
  "409": [
    {
      "en": "The passport gets stuck in the module during printing.",
      "ar": "يعلق جواز السفر في الوحدة أثناء الطباعة."
    },
    {
      "en": "The passport gets stuck in the module after engraving.",
      "ar": "يعلق جواز السفر في الوحدة بعد النقش."
    }
  ],
  "410": [
    {
      "en": "I have checked everything on the list.",
      "ar": "تحققت من كل شيء في القائمة."
    },
    {
      "en": "I have checked everything, but the error remains.",
      "ar": "تحققت من كل شيء، لكن الخطأ لا يزال موجوداً."
    }
  ],
  "411": [
    {
      "en": "I have identified the root cause of the failure.",
      "ar": "حددت السبب الجذري للعطل."
    },
    {
      "en": "I have identified the root cause and documented it.",
      "ar": "حددت السبب الجذري ووثقته."
    }
  ],
  "412": [
    {
      "en": "I restarted the workstation before testing.",
      "ar": "أعدت تشغيل محطة العمل قبل الاختبار."
    },
    {
      "en": "I restarted the workstation, but nothing changed.",
      "ar": "أعدت تشغيل محطة العمل، لكن لم يتغير شيء."
    }
  ],
  "413": [
    {
      "en": "I checked all the connections before starting.",
      "ar": "فحصت جميع التوصيلات قبل البدء."
    },
    {
      "en": "I checked all the connections and found no faults.",
      "ar": "فحصت جميع التوصيلات ولم أجد أعطالاً."
    }
  ],
  "414": [
    {
      "en": "I restored the backup from yesterday.",
      "ar": "استعدت النسخة الاحتياطية من الأمس."
    },
    {
      "en": "I restored the backup and tested the system.",
      "ar": "استعدت النسخة الاحتياطية واختبرت النظام."
    }
  ],
  "415": [
    {
      "en": "I changed the configuration as requested.",
      "ar": "غيرت الإعدادات حسب الطلب."
    },
    {
      "en": "I changed the configuration and restarted the service.",
      "ar": "غيرت الإعدادات وأعدت تشغيل الخدمة."
    }
  ],
  "416": [
    {
      "en": "We have completed the installation of the software.",
      "ar": "أكملنا تثبيت البرنامج."
    },
    {
      "en": "We have completed the installation and started testing.",
      "ar": "أكملنا التثبيت وبدأنا الاختبار."
    }
  ],
  "417": [
    {
      "en": "We have successfully upgraded the printer to the latest version.",
      "ar": "نجحنا في ترقية الطابعة إلى أحدث إصدار."
    },
    {
      "en": "We have successfully upgraded the printer and verified its operation.",
      "ar": "نجحنا في ترقية الطابعة وتحققنا من عملها."
    }
  ],
  "418": [
    {
      "en": "We tested it again after the restart.",
      "ar": "اختبرناه مجدداً بعد إعادة التشغيل."
    },
    {
      "en": "We tested it again using another file.",
      "ar": "اختبرناه مجدداً باستخدام ملف آخر."
    }
  ],
  "419": [
    {
      "en": "Everything is working properly after the update.",
      "ar": "كل شيء يعمل بشكل صحيح بعد التحديث."
    },
    {
      "en": "We confirmed that everything is working properly.",
      "ar": "أكدنا أن كل شيء يعمل بشكل صحيح."
    }
  ],
  "420": [
    {
      "en": "Could you please check this issue with the server?",
      "ar": "هل يمكنك التحقق من هذه المشكلة في الخادم؟"
    },
    {
      "en": "Could you please check this issue before our meeting?",
      "ar": "هل يمكنك التحقق من هذه المشكلة قبل اجتماعنا؟"
    }
  ],
  "422": [
    {
      "en": "How can we resolve this issue without losing data?",
      "ar": "كيف يمكننا حل هذه المشكلة دون فقدان البيانات؟"
    },
    {
      "en": "How can we resolve this issue permanently?",
      "ar": "كيف يمكننا حل هذه المشكلة بشكل دائم؟"
    }
  ],
  "423": [
    {
      "en": "What could be causing this issue after the update?",
      "ar": "ما الذي قد يسبب هذه المشكلة بعد التحديث؟"
    },
    {
      "en": "What could be causing this issue on only one device?",
      "ar": "ما الذي قد يسبب هذه المشكلة في جهاز واحد فقط؟"
    }
  ],
  "424": [
    {
      "en": "Is there a safe way to do this without restarting?",
      "ar": "هل توجد طريقة آمنة لفعل ذلك دون إعادة التشغيل؟"
    },
    {
      "en": "Is there a safe way to do this in production?",
      "ar": "هل توجد طريقة آمنة لفعل ذلك في بيئة الإنتاج؟"
    }
  ],
  "425": [
    {
      "en": "Could you provide the procedure for installation?",
      "ar": "هل يمكنك توفير إجراء التثبيت؟"
    },
    {
      "en": "Could you provide the procedure in writing?",
      "ar": "هل يمكنك توفير الإجراء كتابياً؟"
    }
  ],
  "426": [
    {
      "en": "We checked the cable. What should we check next?",
      "ar": "فحصنا الكابل. ما الذي ينبغي فحصه بعد ذلك؟"
    },
    {
      "en": "The service is running. What should we check next?",
      "ar": "الخدمة تعمل. ما الذي ينبغي فحصه بعد ذلك؟"
    }
  ],
  "427": [
    {
      "en": "Could you explain this in more detail during the call?",
      "ar": "هل يمكنك شرح ذلك بمزيد من التفصيل أثناء المكالمة؟"
    },
    {
      "en": "Could you explain this in more detail with an example?",
      "ar": "هل يمكنك شرح ذلك بمزيد من التفصيل باستخدام مثال؟"
    }
  ],
  "428": [
    {
      "en": "Are you available for a live session this afternoon?",
      "ar": "هل أنت متاح لجلسة مباشرة بعد ظهر اليوم؟"
    },
    {
      "en": "Are you available for a live session tomorrow?",
      "ar": "هل أنت متاح لجلسة مباشرة غداً؟"
    }
  ],
  "429": [
    {
      "en": "Could you confirm the requirements for installation?",
      "ar": "هل يمكنك تأكيد متطلبات التثبيت؟"
    },
    {
      "en": "Could you confirm the requirements before we start?",
      "ar": "هل يمكنك تأكيد المتطلبات قبل أن نبدأ؟"
    }
  ],
  "430": [
    {
      "en": "The task has been completed successfully.",
      "ar": "اكتملت المهمة بنجاح."
    },
    {
      "en": "The task has been completed and documented.",
      "ar": "اكتملت المهمة وتم توثيقها."
    }
  ],
  "431": [
    {
      "en": "The issue has been resolved after the restart.",
      "ar": "تم حل المشكلة بعد إعادة التشغيل."
    },
    {
      "en": "The issue has been resolved and the service is running.",
      "ar": "تم حل المشكلة والخدمة تعمل."
    }
  ],
  "432": [
    {
      "en": "We are currently working on it with the support team.",
      "ar": "نعمل على ذلك حالياً مع فريق الدعم."
    },
    {
      "en": "We are currently working on it and will update you soon.",
      "ar": "نعمل على ذلك حالياً وسنطلعك على المستجدات قريباً."
    }
  ],
  "433": [
    {
      "en": "We are waiting for approval from the manager.",
      "ar": "ننتظر موافقة المدير."
    },
    {
      "en": "We are waiting for approval before starting.",
      "ar": "ننتظر الموافقة قبل البدء."
    }
  ],
  "434": [
    {
      "en": "We are waiting for an administrator account to install the software.",
      "ar": "ننتظر حساب مسؤول لتثبيت البرنامج."
    },
    {
      "en": "We are waiting for an administrator account for the workstation.",
      "ar": "ننتظر حساب مسؤول لمحطة العمل."
    }
  ],
  "435": [
    {
      "en": "We cannot proceed without access to the server.",
      "ar": "لا يمكننا المتابعة دون الوصول إلى الخادم."
    },
    {
      "en": "We cannot proceed without access to the shared folder.",
      "ar": "لا يمكننا المتابعة دون الوصول إلى المجلد المشترك."
    }
  ],
  "436": [
    {
      "en": "The remaining activities are pending until approval is received.",
      "ar": "الأنشطة المتبقية معلقة حتى استلام الموافقة."
    },
    {
      "en": "The remaining activities are pending due to missing access.",
      "ar": "الأنشطة المتبقية معلقة بسبب عدم توفر صلاحية الوصول."
    }
  ],
  "437": [
    {
      "en": "I will keep you updated on our progress.",
      "ar": "سأطلعك على مستجدات تقدمنا."
    },
    {
      "en": "I will keep you updated throughout the installation.",
      "ar": "سأطلعك على المستجدات طوال عملية التثبيت."
    }
  ],
  "438": [
    {
      "en": "Please find the attached screenshots of the error.",
      "ar": "يرجى الاطلاع على لقطات الشاشة المرفقة للخطأ."
    },
    {
      "en": "Please find the attached screenshots for your review.",
      "ar": "يرجى الاطلاع على لقطات الشاشة المرفقة لمراجعتها."
    }
  ],
  "439": [
    {
      "en": "Thank you for your continued support during this project.",
      "ar": "شكراً لدعمك المستمر خلال هذا المشروع."
    },
    {
      "en": "Thank you for your continued support and guidance.",
      "ar": "شكراً لدعمك وتوجيهك المستمرين."
    }
  ],
  "440": [
    {
      "en": "I'm learning English. Could you speak more slowly, please?",
      "ar": "أتعلم الإنجليزية. هل يمكنك التحدث ببطء أكثر من فضلك؟"
    },
    {
      "en": "Could you speak more slowly, please? I missed the last part.",
      "ar": "هل يمكنك التحدث ببطء أكثر من فضلك؟ فاتني الجزء الأخير."
    }
  ],
  "441": [
    {
      "en": "I didn't hear you. Could you repeat that, please?",
      "ar": "لم أسمعك. هل يمكنك تكرار ذلك من فضلك؟"
    },
    {
      "en": "Could you repeat that, please? I want to write it down.",
      "ar": "هل يمكنك تكرار ذلك من فضلك؟ أريد تدوينه."
    }
  ],
  "442": [
    {
      "en": "Let me explain what happened during the test.",
      "ar": "دعني أشرح ما حدث أثناء الاختبار."
    },
    {
      "en": "Let me explain what happened yesterday.",
      "ar": "دعني أشرح ما حدث بالأمس."
    }
  ],
  "443": [
    {
      "en": "Let me show you the issue on my screen.",
      "ar": "دعني أريك المشكلة على شاشتي."
    },
    {
      "en": "Let me show you the issue before we restart.",
      "ar": "دعني أريك المشكلة قبل إعادة التشغيل."
    }
  ],
  "444": [
    {
      "en": "I understand what you mean about the delay.",
      "ar": "أفهم ما تقصده بشأن التأخير."
    },
    {
      "en": "I understand what you mean, and I agree.",
      "ar": "أفهم ما تقصده وأوافقك."
    }
  ],
  "445": [
    {
      "en": "I'm not sure about that configuration.",
      "ar": "لست متأكداً من ذلك الإعداد."
    },
    {
      "en": "I'm not sure about that, but I can check.",
      "ar": "لست متأكداً من ذلك، لكن يمكنني التحقق."
    }
  ],
  "446": [
    {
      "en": "We have two options. What do you suggest?",
      "ar": "لدينا خياران. ماذا تقترح؟"
    },
    {
      "en": "The error remains. What do you suggest?",
      "ar": "لا يزال الخطأ موجوداً. ماذا تقترح؟"
    }
  ],
  "447": [
    {
      "en": "I will check and get back to you tomorrow.",
      "ar": "سأتحقق وأعود إليك غداً."
    },
    {
      "en": "I will check and get back to you with the results.",
      "ar": "سأتحقق وأعود إليك بالنتائج."
    }
  ],
  "448": [
    {
      "en": "Give me a few minutes to check the logs.",
      "ar": "أعطني بضع دقائق لفحص السجلات."
    },
    {
      "en": "Give me a few minutes to restart the device.",
      "ar": "أعطني بضع دقائق لإعادة تشغيل الجهاز."
    }
  ],
  "449": [
    {
      "en": "The test passed. Shall we proceed with the next step?",
      "ar": "نجح الاختبار. هل نتابع الخطوة التالية؟"
    },
    {
      "en": "We are ready. Shall we proceed with the next step?",
      "ar": "نحن جاهزون. هل نتابع الخطوة التالية؟"
    }
  ]
});
for(const e of expansion)examples[e.id]=e.examples;
const entryIndex=new Map(entries.map(e=>[e.id,e]));
export function wordType(id:number):string {
 if(newTypes.has(id))return newTypes.get(id)!;
 if(id>=400&&id<=449)return 'Sentence';
 if(id>=0&&id<=49)return 'Verb';
 if([78,79,80,81,82,83,84,85,86,88,89,90,91,225,227,228,238,253,258,259,260,261,274,275,276,389,390,391,394,395,398,399].includes(id))return 'Adjective';
 if([255,277,279,280,281,282,283,284,285,286,287,288,396,397].includes(id))return 'Verb';
 if([250,273,297,298,299,308,316,317,318,319,320,321,322,323,324,325,326,327,328,329].includes(id))return 'Adverb';
 if([300,304,313].includes(id))return 'Conjunction';
 if([251,252,290,295,301,302].includes(id))return 'Preposition / phrase';
 if([303,305,306,307,309,310,311,312,314,315].includes(id))return 'Connector';
 if([87,218,219,226,289,291,292,293,294,296].includes(id))return 'Phrase';
 if([336,354,379,380].includes(id))return 'Noun / verb';
 if(id===384)return 'Adjective / adverb';
 return 'Noun';
}
export function studyEntry(id:number){const entry=entryIndex.get(id);return entry?{...entry,wordType:wordType(id),examples:examples[id]??[]}:undefined;}
export function resumeIndex(ids:number[],value:unknown){return typeof value==='number'&&Number.isInteger(value)&&value>=0&&value<ids.length?value:0;}
