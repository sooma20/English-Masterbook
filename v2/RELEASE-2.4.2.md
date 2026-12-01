# English Masterbook v2.4.2 — Conversations

## Scope
Ten authored bilingual dialogues (one everyday and one professional scenario per A1–C1 level), 60 translated dialogue lines, 30 glossary items, 60 selectable role-play turns, and 20 comprehension/gap-fill questions. The CEFR grouping is provisional, not a certified or comprehensive curriculum.

## Learning flow
- Open Conversations from Home or Progress. Filter by level/category and search scenario titles and glossary.
- Read the two-speaker transcript, toggle translation, play a single line or the dialogue sequentially. The current spoken line is highlighted; Stop, mode changes, leaving the page, and hiding the document cancel playback. Speech uses the selected English accent and rate.
- Mark the dialogue studied, then choose either speaker's role. Each role has three choices of reply, with feedback and continuation along the authored model dialogue. This is a fixed-choice simulation, not AI conversation or microphone-based speech recognition.
- Complete the comprehension and gap-fill quiz. A conversation is completed when the user has marked it studied, earned a perfect score in at least one role, and earned a perfect quiz score. Both roles are available and tracked separately.
- Each answer is saved immediately; reselecting a role or quiz resumes its saved position. Retry resets current answers but retains best score and completed attempts.

## Persistence and PWA
New optional storage key: em-conversations-v1. Existing grammar, vocabulary, review, XP and goal records are unchanged; conversation statistics are separate. The JSON backup schema remains 1 and validates conversation records. Restoring a backup from an older release replaces data and may clear newer conversation progress. Content is bundled locally for the existing PWA cache after installation/update. Playback uses browser speech synthesis; offline pronunciation depends on available installed voices and browser support.

## Verification
Ten new automated tests cover level/category and data integrity, role and quiz isolation, resume and retry, invalid records, routes, backup round-trip, sequential playback, cancellation, errors and stale callbacks. Run npm test and npm run build under Node 22. CI must succeed before Pages deployment.

Manual acceptance: use both languages and themes; filter and search; play all lines, stop mid-sentence, change scenario or hide the tab; choose both roles, close/reopen and resume; complete quiz and retry; restore a backup on a separate browser; open a direct link; update the PWA and try airplane mode on iPhone. No real device or browser playback testing is claimed.
