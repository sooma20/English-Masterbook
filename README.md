# English Masterbook | إتقان اللغة الإنجليزية

A mobile-first, bilingual, offline-capable English-learning PWA.  
تطبيق تفاعلي ثنائي اللغة لتعلّم الإنجليزية، مصمم للجوال وقابل للاستخدام دون اتصال.

**Production / التطبيق المنشور:** [English Masterbook](https://sooma20.github.io/English-Masterbook/)  
**Design preview / معاينة التصميم:** V3.2.0-alpha.2 — general curriculum and independent skill foundation, exact CI pending. Production V3.0.1 verified live ([run 324](https://github.com/sooma20/English-Masterbook/actions/runs/48657136307)); the existing isolated Render preview still serves RC 1 of V3.0.1.

[English](#english) · [العربية](#العربية) · [Screenshots / لقطات الشاشة](#screenshots--لقطات-الشاشة) · [Changelog](CHANGELOG.md) · [V3 release checklist](docs/RELEASE-3.0.0.md) · [Development roadmap](docs/V3-DEVELOPMENT-ROADMAP.md) · [V3.0.1 acceptance checklist](docs/RELEASE-3.0.1.md)

## English

**Curriculum expansion candidate:** 678 total entries (598 active), 113 lessons, 13 paths, 1,280 bilingual example pairs, 25 grammar topics/200 questions and 15 dialogues. Adds 84 general entries across A1–C1, five independent reading passages, five listening items and five free-writing tasks. The independent practice studio is session-only; new vocabulary and reading/listening questions also enter the persistent personalized quiz through additive IDs. Historical assessment editions remain unchanged. [Expansion plan](docs/V3.2-CURRICULUM-PLAN.md).

Learn vocabulary and expressions in context, build confidence through reading, listening and speaking practice, and schedule reviews using the FSRS algorithm.

| Curriculum in v3.0.0 | Count |
| --- | ---: |
| Active learning paths | 13 |
| Entries in the library (including archived specialist vocabulary) | 594 |
| Active entries | 514 |
| Lessons | 99 |
| Bilingual usage examples | 1,028 |
| Grammar topics / questions | 20 / 160 |
| Dialogues / speaking lines | 10 / 60 |
| Interactive exercise modes | 7 |

### Features

- Arabic and English interface, RTL/LTR, responsive layout, dark and light themes, five primary mobile tabs.
- Next unfinished lesson, grouped learning tools, vocabulary search, bookmarks, daily learning plan and event-derived progress.
- Context-aware distractors, grammar and conversation quizzes, written cloze, sentence ordering, translation, listening, dictation and situations.
- Smart review with ts-fsrs. Saved words are distinct from mastered words.
- Four local Kokoro voices: US female/male, UK female/male. Download the optional voice pack for offline synthesis. Download progress, pause/resume and optional session preparation are supported.
- Listen & repeat with temporary microphone recording. On-device text matching only when supported and an appropriate language pack is installed; manual comparison otherwise. This is not pronunciation or accent grading.
- JSON backup/restore and an in-app reminder after 14 active days. No active cloud sync, external analytics or speech API.

### Run locally

Requires Node.js 22 (the CI version), npm, and a current browser. The build obtains pinned Kokoro assets; the initial dependency/model download requires internet access.

```bash
git clone https://github.com/sooma20/English-Masterbook.git
cd English-Masterbook/v2
npm ci
npm run dev
```

For the curriculum expansion candidate before merge, check out `feature/v3-2-curriculum` before entering `v2`. For the production-equivalent build:

```bash
npm run test
npm run build
npm run test:budget
npm run test:coverage
npm run test:graph
npm run test:mutation
npx playwright install --with-deps chromium firefox webkit
npm run test:e2e
```

The real audio browser gate requires a working audio output (CI uses PulseAudio). Some paired visual/performance tests require the independently built immutable v2.5.5 baseline; the repository workflow provides it. See [the workflow](.github/workflows/pages-preview.yml).

### Offline and privacy

Open the application while online and wait for the app-file offline-ready status. For local audio, download the optional voice pack in Settings and wait for its saved status. Browser eviction, available storage and hardware can affect offline availability. Do not treat browser storage as a backup: export a JSON file and verify that it is saved outside the browser. Recording is ephemeral and not uploaded; only confirmed local speech recognition is enabled. The disabled sync adapter has no network transport.

### Architecture

```text
v2/src/
  curriculum/       Stable IDs, lessons, lazy example JSON
  exercises/        Seeded contextual practice and written feedback
  grammar/          Versioned question banks and progress
  conversations/    Dialogues, role practice and reading
  speaking/         Ephemeral capture and local word matching
  assistant/        Lazy question bodies and scoring metadata
  audio/            Local Kokoro synthesis, verified pack, clip cache
  data-protection/  Reminder and disabled sync contract
  design/           Unified bilingual layout
  storage.ts        Validated local data and restore transactions
v2/scripts/         Build, PWA and quality gates
archive/            Retired sources, not deployed
docs/               Requirements, decisions and release notes
```

## العربية

يهدف التطبيق إلى تطوير المفردات والقواعد ومهارات القراءة والاستماع والتحدث من خلال دروس قصيرة ومراجعة ذكية مبنية على التقدم الفعلي.

**المحتوى في الإصدار المرشح:** 13 مساراً، و594 مدخلاً في المكتبة (514 نشطاً، والباقي محتوى تخصصي مؤرشف)، و99 درساً، و1,028 مثالاً ثنائي اللغة، و160 سؤال قواعد، و10 محادثات تضم 60 جملة تدريبية.

### المزايا
- واجهة عربية وإنجليزية موحدة، ودعم الاتجاهين والوضع الداكن والفاتح والجوال.
- متابعة الدرس التالي، والبحث والمفضلة والخطة التعليمية والمراجعة الذكية FSRS.
- سبعة أنواع من التمارين، تشمل الكتابة والإملاء وترتيب الكلمات.
- أربعة أصوات أمريكية وبريطانية من Kokoro، تعمل محلياً بعد تنزيل الحزمة. دعم حجم التنزيل والتقدم والإيقاف والاستئناف والتجهيز الاختياري للمحرك.
- استمع وكرر: تسجيل مؤقت ومقارنة بالأصل، وتطابق الكلمات عند توفر التعرف المحلي فقط؛ لا يوجد تقييم صوتي لدقة اللهجة أو النطق.
- نسخ احتياطي واستعادة JSON وتذكير بعد 14 يوم نشاط. لا مزامنة سحابية مفعلة ولا تتبع خارجي.

### التشغيل والاختبار
ثبّت Node.js 22 وnpm، ثم نفّذ أوامر قسم Run locally أعلاه. يُبنى التطبيق داخل مجلد `v2` وتُنشر ملفات `v2/dist` فقط بواسطة GitHub Pages. يتطلب أول تثبيت وتنزيل ملفات النموذج اتصالاً بالإنترنت.

### الخصوصية والعمل دون إنترنت
انتظر ظهور جاهزية ملفات التطبيق دون اتصال، ثم نزّل حزمة الأصوات من الإعدادات عند الحاجة. يمكن للمتصفح حذف الملفات عند انخفاض المساحة. احتفظ بنسخة JSON خارج المتصفح وتأكد من حفظها. لا ترسل التسجيلات إلى خادم خارجي. لا تُفعّل المزامنة السحابية دون موافقة وتصميم أمني مستقل.

## Screenshots / لقطات الشاشة

The screenshots are captured from the actual built application, not mockups.  
تُلتقط الصور من التطبيق المبني فعلياً، وليست تصاميم افتراضية.

- [Verified browser run 285 — visual evidence / لقطات التحقق](https://github.com/sooma20/English-Masterbook/actions/runs/47581349682): open the **browser-acceptance** artifact for real Arabic/dark and English/light screenshots on desktop and iPhone viewport. Artifacts require access and expire according to CI retention.
- The candidate adds named screenshots for the home, learning hub, a practical lesson and settings to the browser acceptance artifact. Reproduce them after building:

```bash
npm run test:e2e -- --grep "documentation screenshots"
```

Find PNG files under `v2/test-results/docs-screenshots/`. See [screenshot guide](docs/SCREENSHOTS.md). No screenshots are embedded from an unverified deployment.

## Documentation / التوثيق

[PRD](docs/PRD.md) · [Implementation](docs/IMPLEMENTATION.md) · [Review engine](docs/REVIEW-ENGINE.md) · [Release checklist](docs/RELEASE-2.9.0.md) · [CHANGELOG](CHANGELOG.md)

Release policy: preserve all legacy IDs and backup compatibility, pass unit/build and full browser gates, obtain explicit approval before merge, and verify the deployed version plus physical iPhone/Safari behavior.
