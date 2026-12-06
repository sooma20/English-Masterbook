# v3.0 — Learning Experience Redesign
Approved direction: five main tabs, learning-first home, three hub views, grouped paths, focused lesson sessions, coherent skill screens, simplified plan/review/progress/settings. Preserve all 594 entries, 99 lessons, IDs, storage compatibility, FSRS, recording privacy and Kokoro offline assets. No production merge without final approval.

## Alpha 1
Home displays actual next lesson and coverage, current daily task evidence, short practice routes, word of the day, compact progress link. Fixed dialogue preview remains available collapsed; adaptive selection follows a later increment. The learning hub has Paths / Skills / Library; only one curriculum collection is expanded at a time. All 13 paths remain accessible. Path continuation resumes within the selected path. Shared view switch and touch sizing use current theme tokens. No new dependencies or data keys.

## Alpha 2
Focused vocabulary lessons with atomic study-and-next saves, explicit previous/skip actions, actual coverage and study summary. Practice sessions use finite 5/10/15 question lists and a mixed mode. Retry retains the exact missed question objects. Submitted attempts are durable; skipped questions and the current session summary are in memory only. Existing completion rules remain unchanged. Full browser acceptance required before deploying the new preview.

## Remaining
Dedicated listening/speaking/writing skill screens, plan/review rearrangement, progress tabs, settings/library polish, full responsive and physical-device acceptance. Alpha is not complete v3.0. Keep v2.9.0 candidate separate.

## Alpha 2 — storage handover hardening
Run 293: 113/114 browser tests passed; WebKit failed to become writer on reload immediately after the original writer closed. The observed failure is consistent with a lock-release race, not proof of a corrupt record. Startup now requests the same exclusive Web Lock with a two-second cancellation deadline instead of an immediate ifAvailable probe. Only an actual granted native lock permits writes; timeout, unsupported API or rejection mount read-only, and late callbacks cannot upgrade a stale snapshot. No lock stealing, schema change, or weakening of the existing cross-window regression tests. Added deterministic tests for delayed acquisition, persistent contention, and failure paths. Re-run all acceptance tests before redeploying Alpha 2.

## Alpha 3 — first implementation slice (unreleased)
Unscoped listening and writing links open dedicated skill studios with relevant practice modes, inline audio, finite sessions and a route back to all exercises. Scoped lesson/path practice retains its full mode selector. No new stored state, scoring rules, dependencies or content identifiers. New browser acceptance covers each studio, return to all exercises and preservation of scoped practice. Speaking redesign and the remaining release work are not yet included. Keep the published Alpha 2 until acceptance completes.

## Alpha 3 — speaking studio (unreleased)
A separate Speaking skill and validated deep links reuse existing conversation lines and SpeakingPractice. Level/category/search filters select a topic; each sentence can be listened to, recorded, compared and repeated. Conversations retain the existing read/role/quiz/listen-and-repeat workflow and link to the standalone studio. No persistent recording, new data keys, scoring changes or cloud recognition. Added route and browser regression coverage, including microphone release on navigation. This is not a pronunciation-scoring engine.

## Alpha 3 — grammar and reading (candidate)
Grammar adds search, actual studied/completed totals and a completion-status filter while retaining the immutable grammar banks and existing progress rules. Reading adds search, completion filters, adjustable passage text, optional Arabic translation after answering, and next-passage navigation. The existing first-question reading evidence model remains unchanged; translation resets before retry. Run 296: 117/120 browser tests passed; all three failures were the same stale ten-tile expectation in the classic-layout migration test. Corrected it to eleven, preserving legacy preference checks. Candidate v3.0.0-alpha.3 requires a new full acceptance run and preview deployment before declaring it live. The production branch remains unchanged.

## Alpha 4 — initial plan and review redesign (unreleased work)
Separate Today, Schedule and Report views; Continue today's plan opens the first incomplete task using existing task routes. Review separates real due/new/session counts, adds current card status and recall guidance without changing FSRS, daily limits, assigned scope, or storage. Added browser coverage for both views. Alpha 3 passed run 297 (229 unit and 126 browser tests); publish the verified Alpha 3 commit separately. Alpha 4 version remains unchanged until the remaining progress/library/settings work and acceptance are completed.

## Alpha 4 — progress, library and settings (candidate)
Progress groups existing metrics, goals, activity and module summaries under Overview, path/unit detail under Paths, and exercise breakdown/recommendations and weak vocabulary under Practice. Library adds alphabetical sorting and individually removable filters without changing default order, global-search ranking, or entry IDs. Settings adds keyboard-focusable section shortcuts without hiding current voice, theme or backup controls. Version 3.0.0-alpha.4 is a candidate pending full acceptance. Alpha 3 remains the verified live Render preview. No new dependencies or storage keys.
