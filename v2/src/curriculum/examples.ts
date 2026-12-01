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
export function studyEntry(id:number){const entry=entries.find(e=>e.id===id);return entry?{...entry,examples:examples[id]??[]}:undefined;}
export function resumeIndex(ids:number[],value:unknown){return typeof value==='number'&&Number.isInteger(value)&&value>=0&&value<ids.length?value:0;}
