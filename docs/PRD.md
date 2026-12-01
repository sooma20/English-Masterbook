# English Masterbook v2 — PRD
Status: approved direction, implementation incremental.
## Goal
Mobile-first bilingual professional English learning for technical support, workplace communication and everyday use. Preserve all 450 existing entries and legacy saved-word flags.
## Scope
P0: responsive accessible shell, Arabic/English switching with RTL/LTR, stable vocabulary IDs, search, speech synthesis, cards, quiz, daily XP and progress persisted locally. P1: structured lessons, review scheduling, analytics, offline PWA. P2: expanded curated content, listening, dictation and scenarios. AI and cloud sync deferred.
## Requirements and acceptance
- UI: language switch persists; document lang/dir follows selection; all controls keyboard accessible; no horizontal overflow at 320px.
- Content: import all 450 legacy entries without reordering; stable IDs; distinguish phrases from words; no invented CEFR or IPA metadata.
- Audio: user-initiated speech, US/UK selection and speed, clear unsupported/error state.
- Progress: preserve legacy saved flags; XP awarded once per completed activity, not repeated taps; daily goal and streak use local calendar dates; saved is not equivalent to mastery.
- Quiz: four distinct options when available, one answer per question, feedback and next action; track attempts and accuracy.
- Review: later implement validated FSRS with due dates and review history; never label simple saved flags as mastery.
- Analytics: derive from actual activity events; empty states instead of fabricated numbers.
- Privacy: no secrets, no external analytics, no personal workplace data; public static site; local progress export/import in later phase.
- Deployment: GitHub Pages under repository subpath; main remains production until review and approval.
## Quality gates
Build and unit tests, mobile Safari manual test, keyboard navigation, language switching, storage migration, speech fallback, no regression of existing vocabulary. AI speaking assessment is out of scope.
## Success metrics
Daily completed activities, recall accuracy, due review completion and retention; no targets asserted without baseline.
