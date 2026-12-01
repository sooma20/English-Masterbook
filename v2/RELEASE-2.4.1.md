# English Masterbook v2.4.1 — Grammar

## Scope
Independent bilingual grammar section: 20 lessons, four per level A1–C1; 40 translated examples, 20 common mistakes and corrections, 60 multiple-choice gap-fill questions. Content levels are provisional and not a comprehensive CEFR-certified grammar curriculum.

## Navigation and learning
Open Grammar from Home or Progress, filter by level, select a lesson. Direct link example: #/grammar?lesson=present-perfect. Each lesson has Arabic and English explanations, a structure, examples, pronunciation, a common error and three questions with immediate correction. Select "Studied — start practice" to begin. Each answer saves locally; reopening resumes the current attempt. Completion requires 3/3 in a single attempt. Retry after finishing, with best score and number of completed attempts retained. The next lesson is available even without a perfect score.

## Persistence and offline
New optional em-grammar-v1 storage field. Existing vocabulary IDs, FSRS schedules, progress and storage keys remain unchanged. Grammar is included in the existing JSON backup schema 1; older backups remain readable, but restoring an old backup replaces current data (including grammar progress). Grammar statistics are shown separately from vocabulary XP, goals and streak; no existing XP rules changed. Uses shared light/dark CSS tokens and local bundled assets cached by the existing PWA build. Offline speech depends on local voices.

## Verification
Six regression tests cover curriculum structure, per-question persistence, answer ordering, completion and retry, invalid data, direct routes, and backup compatibility. Run npm test and npm run build under Node 22; Pages deploys only after success. Manual acceptance: open all levels; answer, reload and resume; retry; export and restore on a separate browser; test direct links, light/dark mode and airplane-mode use on iPhone. No device-level testing is claimed.
