# Changelog | سجل الإصدارات

User-facing release notes, not a copy of CI logs.  
ملخص التغييرات التي تؤثر على المستخدم، وليس سجلاً لعمليات CI.

## [3.2.0-alpha.2] — General curriculum and independent practice foundation (candidate)

- Add 60 new general English entries across A1–C1 with 180 bilingual examples and ten lessons. Cumulative candidate totals: 598 active entries, 678 overall, 1,280 examples and 113 lessons.
- Add five grammar topics (40 questions), five dialogues (30 turns, 10 comprehension/blank questions), preserving all prior topic IDs and answer positions.
- Add independent practice under Learning hub > Skills > Practice & assessment, and Assistant > Independent practice: five standalone reading passages, five listening activities using local inline synthesis, five free-writing prompts with model texts and self-check criteria. The direct activities are session-only and do not claim persistent progress or automatic writing grading.
- Extend current assistant quiz by 94 frozen additions (84 vocabulary, five reading, five listening), retaining V1–V4 IDs, metadata and scores. New quiz records use existing validated backup schema.
- Verify all seven exercise modes and history compatibility, then extend persistent independent skill integration and corpus size in later batches. Exact CI pending.

## [3.2.0-alpha.1] — General English foundation (candidate)

- Add 24 A1 vocabulary entries and 72 original bilingual examples in four daily-conversation lessons: home, family, meals and feelings.
- Extend lazy example validation for three examples on new entries while retaining exactly two per released entry and a fingerprint of the full V3.0.1 example bank.
- Preserve historical IDs, assessment editions, scoring and existing lesson positions. Test all seven exercise modes with new IDs and mixed old/new backup records.
- Candidate totals: 538 active entries, 618 overall, 1,100 examples and 103 lessons. Existing assistant assessment bank remains unchanged in this batch. Exact CI pending.

## [3.0.1] — Official release (published 2026-12-11 Saudi time)

- Mistake Center with period and latest-answer filters, recent captured answer details, and targeted practice of the selected word and exercise mode.
- Independent practice evidence for all seven exercise modes; daily plans prioritize repeated recorded mistakes and preserve existing assignments.
- Improved analytics, responsive bilingual interfaces, offline adaptive learning, and validated JSON backup/restore for legacy outcomes and richer records.
- Final build differs from verified RC 1 only in version metadata, matching release assertion, and documentation. User approved the official release and expressly deferred physical iPhone checks; outstanding WebKit relative-performance and editorial issues remain documented. Exact final CI and Pages publication must be verified before announcing release.

## [3.0.1-rc.1] — Verified release candidate

- Cumulative adaptive learning, Mistake Center, targeted word practice and daily plans, with offline, mobile and backup acceptance tested on Beta 2.
- Version metadata and release checklist only; no runtime learning, scoring, content or storage changes from verified Beta 2.
- RC 1 passed run 322 and was deployed on the separate Render preview.

## [3.0.1-beta.2] — Adaptive interface and backup acceptance (candidate)

- Filter Mistake Center by latest incorrect answer, preserve full-period totals and separate empty states from no recorded history.
- Give word evidence full card width, wrap long captured text, improve touch targets and keep model answer direction independent of interface language.
- Show the exact assigned word on the home plan and clarify backup sensitivity.
- Add compact bilingual adaptive-view tests and actual backup UI restoration of rich records and targeted daily plans.

## [3.0.1-beta.1] — Stability and offline adaptive learning (candidate)

- Aggregate exercise outcomes, per-mode counts, reward-day activity and daily XP keys in one pass. Keep the released calculations as a regression oracle with mixed histories and reward zones.
- Extend the production offline acceptance journey to capture a targeted mistake, reopen its details from the lazy Mistake Center, retry the exact word and inspect the resulting practice evidence with the isolated origin stopped.
- Performance improvement is a hypothesis pending measured CI; mandatory thresholds remain unchanged.

## [3.0.1-alpha.6] — Adaptive daily practice (candidate)

- New daily plans prioritize a repeated unresolved word/mode error from the previous seven days, when compatible with the current skill priority. Due review remains first; no saved day is rewritten.
- Targeted assignments open the exact active entry and mode from the home and plan screens. Completion requires a correct recorded attempt in the assigned entry, lesson and mode.
- All seven practice modes are accepted for new plans. Earlier plans remain readable; older builds may reject plans containing newly supported modes. Keep a verified backup and prefer forward recovery.
- No changes to FSRS, XP or historical results.

## [3.0.1-alpha.5] — Targeted word practice (candidate)

- Launch a five-question targeted session directly from Mistake Center or a word's practice evidence. Generate new questions for the selected entry and mode, rather than the full lesson.
- Preserve the target in the validated route across reload; invalid targets fail safely instead of silently expanding practice. Keep lesson attribution for every submitted answer.
- Keep ordinary practice and saved scoring intact. Targeted sessions can repeat the same entry; this is not exact historical replay or proof of durable mastery.

## [3.0.1-alpha.4] — Per-word practice evidence (candidate)

- Expandable practice evidence on active library cards, with separate outcomes for all seven exercise modes over the most recent 30 days.
- No percentage for fewer than three observations; untested and limited samples are distinct. Display observed accuracy rather than an unsupported mastery or CEFR score.
- Recommend related lesson practice for a mode with a recorded error; this is not exact single-word replay yet.
- Index recent attempts once for the library. Preserve FSRS, historical IDs, results and storage.

## [3.0.1-alpha.3] — Detailed local mistake records (candidate)

- Save prompt, submitted answer and model answer for new incorrect exercises (audio text when relevant). Keep only the latest 100 captured details; retain all original result records.
- Show last captured details separately from the latest result; never infer unavailable historical answers.
- Validate optional versioned detail fields through existing transactional save and JSON backup paths. No external transmission or new storage key.

## [3.0.1-alpha.2] — Mistake Center foundation (candidate)

- Expandable, lazy-loaded read-only mistake summary on global Smart Review; seven- and thirty-day periods, recorded failure counts and most recent result.
- Link word/mode groups to related lesson practice; do not claim exact historical question replay or mastery.
- Keep FSRS queues and persisted schemas unchanged; tests for future timestamps, window filtering, missing evidence and navigation.

## [3.0.1-alpha.1] — Quality & adaptive foundation (candidate)

- Prioritize unseen vocabulary within a daily plan's selected lesson; preserve previous daily assignments and review scheduling.
- Collect grammar and conversation skill evidence from the stored question edition, without inventing timestamps.
- Document the verified V3.0.0 deployment and the phased development roadmap; leave released assessment and example text intact.

## [3.0.0] — Released (2026-12-08 Saudi time)

- Redesigned learning-first home, organized learning hub, focused lessons and finite practice sessions.
- Dedicated listening, writing, speaking, grammar and reading studios; separate plan, progress and library views.
- Clear selected-answer feedback, independent English LTR and Arabic RTL content direction, and responsive touch controls.
- Preserved 594 vocabulary entries, 99 lessons, FSRS scheduling and historical assessment records; clarified two assistant distractors in the versioned V4 question bank.
- Offline app and voice-pack readiness presented separately; local microphone practice remains temporary.
- User approved the release. Final CI and production deployment passed (run 312); physical-device acceptance and remaining editorial review are deferred.

## [3.0.0-rc.3] — Verified assessment clarity preview (2026-12-07; production approval pending)

- New assistant practice bank V4 replaces two overlapping Arabic conditional-connector distractors; previous bank editions remain available for replay and backup validation.
- Record the user's confirmation of RC2 English direction correction and further placement/assistant editorial review.

## [3.0.0-rc.2] — Verified bilingual direction candidate (2026-12-07; production approval pending)

- Separate English LTR and Arabic RTL text direction and alignment from the UI language across learning screens.
- Isolate mixed-language feedback and keep selection labels in their own language direction.
- Cross-browser Arabic-interface direction regression passed; physical-device acceptance still pending.

## [3.0.0-rc.1] — Verified preview release candidate (2026-12-07; production approval pending)

- Final V3 release checklist with automated evidence and explicit physical-device approval requirements.
- Avoid repeated reward-day conversions in review metrics without changing scoring.
- Clarify that app offline readiness and Kokoro voice-pack readiness are separate.

## [3.0.0-beta.2] — Verified offline and responsive candidate

- Avoid unnecessary completion calculations for lessons without qualifying evidence, preserving historical awards and future event boundaries.
- Compact portrait and landscape controls, minimum touch height and bilingual responsive acceptance.
- Extend production offline journey to new skill and plan pages, saved review and reading feedback, and library ordering.

## [3.0.0-beta.1] — Verified performance preview

- Cache repeated reward-date conversions by exact timestamp and explicit timezone with bounded in-memory capacity, preserving the existing calendar and activity calculations.
- Build the immutable curriculum search index once per runtime and memoize library result ordering.
- Added timezone, eviction and repeated search regression coverage; performance gains require measurements from a new acceptance run.

## [3.0.0-alpha.4] — Verified design preview (2026-12-07)

- Separate Today, Schedule and Report plan views and resume the next incomplete task.
- Clearer dynamic FSRS review counts and recall guidance.
- Progress overview, paths and practice views; alphabetical library sorting and removable active filters; settings section shortcuts.
- Existing records, scheduling, scoring, voices and backup schemas unchanged. Full acceptance required.

## [3.0.0-alpha.3] — Design preview candidate (unreleased)

- Dedicated listening, writing and speaking studios, with linked conversation topics and temporary local recordings.
- Searchable grammar and reading catalogs with actual progress filters; reading text-size control, post-answer translation and next passage.
- Preserved existing question editions, stored records and scoring. Fixed stale migration-test skill count. Full browser acceptance and preview deployment required.

## [3.0.0-alpha.2] — Design preview (unreleased)

- Focused lessons show actual studied coverage and a primary Study & next action. Study, activity and next position are saved in one transaction. Users can still study without advancing or skip temporarily.
- A study summary distinguishes reaching the end of the material from completing the lesson; existing mastery requirements are unchanged.
- Practice sessions contain 5, 10 or 15 questions with grouped modes and mixed practice. Results separate correct, incorrect and skipped answers; only submitted answers enter learning history. Retry uses the exact missed questions.
- Session summaries are temporary to the current page; saved individual attempts and lesson positions remain durable. No new data schema, content IDs, review algorithm or audio engine changes.

## [3.0.0-alpha.1] — Design preview (unreleased)

- Learning-first home: real next lesson and coverage, due reviews, estimated CEFR level, daily tasks and compact practice shortcuts. Inline listening remains available in an expandable panel.
- Three learning hub views and four expandable path collections preserving all thirteen curriculum paths.
- Path continuation opens the next unfinished lesson in the selected path rather than review. Pronunciation choices remain in Settings.
- Shared accessible view-switch control and semantic theme tokens. No storage schema, content ID, FSRS or voice-engine changes.

## [2.9.0] — Release candidate / إصدار مرشح (unreleased)

### Added / إضافات
- Four new practical paths: daily conversation, travel, job interviews, professional email; 48 new entries, eight lessons, 96 bilingual examples.
- Grammar expanded from 60 to 160 questions; 120 curated conversation distractors; contextual vocabulary choices.
- Listen & repeat with bounded local recordings, comparison and optional on-device word matching.
- Detailed dictation feedback, target-focused blanks, unsolved sentence ordering.
- Backup reminder after 14 active days, three-active-day snooze, explicit file-save confirmation.
- Optional disabled cloud-sync contract (no provider or transport).
- Speech-pack size preview, progress, pause/resume with verified checkpoints, optional engine preparation.

### Changed / تحسينات
- Home no longer displays a pronunciation-voice selection card; all four voices remain available in Settings, and inline lesson/listening playback is unchanged.
- Next lesson is the primary home action; five grouped learning skill sections; existing five mobile tabs preserved.
- One modern interface; classic sources and root legacy HTML archived.
- Deduplicated assistant question bodies and lazy-loaded curriculum examples; frozen assessment editions remain available.
- Local scoring and storage validation use metadata where possible; PWA keeps the lazy assets available offline.
- Existing user progress, vocabulary IDs, previous attempts, best-score denominators and portable backup format remain compatible.

### Fixed / إصلاحات
- Ambiguous or repeated exercise choices, context labels, malformed conversation records, pre-solved ordering, version-aware grammar and dialogue records.
- Updated old-path-count and migration tests to reflect the expanded curriculum without relaxing content integrity checks.

### Known limitations / القيود
- Cold speech generation can be slow, especially in Firefox. Preparation moves initialization earlier; it is not a guaranteed total-time improvement.
- Browser storage may be evicted. Byte-range resume depends on server support.
- Speech recognition must be positively confirmed on-device; word-match scores are not acoustic pronunciation scores.
- Editorial review and real-device Safari verification remain necessary.
- Production deployment is not yet approved.

## [2.8.1] — Previous release baseline

- Unified voice/accent selection while preserving gender preference.
- Cached generated local clips for faster replay, with bounded storage and cancellation-safe playback.

## [2.8.0]

- Four genuine local Kokoro voice choices (American/British, female/male), optional offline voice pack and inline playback.

## [2.3–2.5 series]

- Bilingual design system, settings, responsive navigation, offline PWA, content editions and automated acceptance coverage.
- Earlier progress and vocabulary preserved. Exact historical release dates and all intermediate release details are not asserted here; use repository history for those records.

[2.9.0]: https://github.com/sooma20/English-Masterbook/compare/02fbf08e7e6d08452b87fa63ccf1b04c543c39ac...feature/release-v2.9.0-phase-7
[2.8.1]: https://github.com/sooma20/English-Masterbook/commit/02fbf08e7e6d08452b87fa63ccf1b04c543c39ac
