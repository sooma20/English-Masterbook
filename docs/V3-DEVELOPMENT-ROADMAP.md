# English Masterbook — Development roadmap after V3.0.0

Baseline: production commit 69d63b6db9fa9b11abcdef37d1eadf9257db629a, release run 312, 385 tests passed. User authorized implementation of the phased roadmap. Changes are developed on isolated branches, verified before preview and approved before production merge. No new cloud services or API keys in the browser.

## Delivery sequence and acceptance

| Version | Work package | Exit gate |
| --- | --- | --- |
| 3.0.1 | Quality and stability: iPhone acceptance, outstanding example review, release docs, performance measurement, trustworthy skill evidence, daily assignment correction | Exact CI, live isolated preview, no schema or historical content drift; manual outstanding checks recorded |
| 3.1.0 | Adaptive engine and Mistake Center: bounded versioned error details, per-mode evidence and targeted retry, daily plan recommendations | Legacy import and backup round trip, no invented details, duplicate-safe grading, explainable recommendations, offline parity |
| 3.2.0 | Reviewed CEFR curriculum, rich word cards, linked learning journeys | Stable IDs, contextual examples and alternatives, expert editorial review by batch, all old records remain valid |
| 3.3.0 | Independent graded reading and listening, writing tasks, speaking and shadowing | Skill-specific evidence, no unsupported pronunciation scoring, accessible bilingual controls, offline-first |
| 3.4.0 | Personal learning analytics and periodic checks | Sample sizes and confidence visible; no unvalidated CEFR certification, measurable retention rather than XP alone |
| 4.0.0 | Optional AI tutor and cloud sync | Separate security/privacy architecture, server-managed secrets and spending controls, opt-in, local fallback; approval before external transmission |

## First implementation slice — 3.0.1-alpha.1

- Preserve production V3.0.0 and start feature/v3-0-1-quality from its exact release commit.
- Review 200 additional bilingual examples; 488/1028 reviewed overall, no runtime text edits in this slice.
- New daily plans prefer unseen entries inside the chosen lesson; existing assignments unchanged. No change to FSRS or XP.
- Extract edition-aware module evidence into a pure function. Skip absent/future timestamps and missing question records; do not infer past answers or history from scores.
- Two focused regression tests cover assignment ordering, future evidence, original bank scoring and non-mutation. CI pending.
- Update release documentation to accurately reflect production publication. No production changes.

## Next slices

1. Verify CI and preview; measure absolute and relative performance with repeatable conditions. Finish physical iPhone check and editorial slices.
2. Specify event-level error details and a compatible schema evolution before writing any new stored records. Validate exact prompt/answer version, limits, rollback, and export/restore.
3. Introduce a read-only mistake summary from actual available evidence, then persistent richer records and personalized retries. Distinguish recognition, listening, writing, and application; show insufficient evidence, not fabricated scores. Retain FSRS as the vocabulary spacing engine.

## Non-negotiable safeguards

- English LTR / Arabic RTL independent of interface language, mobile accessibility, dark/light modes.
- No overwriting released question editions, example fingerprints or existing stable identifiers; version new content when needed.
- No deletion of browser progress or recording upload; backup validation and safe downgrade guidance.
- No new production release until reviewed and explicitly approved. Physical iPhone checks cannot be certified by WebKit emulation.
- No promise that raw content counts are official CEFR requirements. Use observable can-do objectives and editorial quality.

## Alpha 1 verified / Alpha 2 implementation
Run 313 passed 237 unit and 150 browser tests (387 total) and zero reported npm vulnerabilities. Paired P95 baseline/candidate Chromium 21.6/20.9, Firefox 33/32, WebKit 101/164 ms; all absolute gates passed; WebKit relative target missed. Existing Render static preview tracks the old branch, so no deployment of Alpha 1 is claimed. Alpha 2 adds lazy read-only Mistake Center for the global review screen, using recorded exercise attempts grouped by word and mode plus grammar/conversation and assistant/reading skill summaries. Periods are rolling 7/30 days; historical typed answers cannot be reconstructed. Latest correct is not mastery or proof of durable correction. Related practice links to a lesson/mode, not exact historical replay. No new schema, storage key, score or FSRS changes. Exact final CI and compatible isolated preview required.

## Alpha 2 verification / Alpha 3
Run 314 passed 239 unit and 153 browser tests (392 total), zero reported npm vulnerabilities. Mistake Center navigation and period filter passed on all three engines. P95 baseline/candidate Chromium 23.6/22, Firefox 32/31, WebKit 35/141 ms; all absolute gates passed, WebKit relative target missed. Alpha 3 records optional schema-1 details on new failed exercises only (prompt, submitted input, model, audio text where applicable); text fields limited to 500 characters, newest 100 captured detail records retained on append, all result records retained. Reuses atomic exercise/activity transaction and backup schema 1; legacy results unchanged. Backup contains captured text, disclosed in UI; no new network service. Older builds ignore optional detail fields under existing attempt validation; do not rely on downgrade to preserve richer data. Last captured details may predate latest outcome and are labeled separately. Related practice still means lesson/mode, not exact historical question reconstruction. Exact CI pending; no preview or production change claimed.

## Alpha 3 verification / Alpha 4
Run 315 passed 243 unit and 156 browser tests (399 total), zero reported npm vulnerabilities. Captured mistake details persisted across reload on all engines. Paired P95 baseline/candidate Chromium 24.5/23.5, Firefox 22/32, WebKit 40/132 ms: mandatory gates passed; Firefox and WebKit relative target missed. Alpha 4 adds per-word practice evidence to active library cards. Rolling 30-day window, independent seven-mode counts, latest outcome, observed accuracy only with >=3 submissions, and a related lesson/mode recommendation based on recorded failures. This is descriptive evidence, not validated mastery or CEFR, and contextual cloze/order/dictation performance is not direct proof of target-word recall. Index once per library attempt/time update; detail calculation only when opened. No new storage or change to scoring/FSRS. Exact CI pending. Preview service still tracks older branch; no deployment claimed.

## Alpha 4 verification / Alpha 5
Run 316 passed 246 unit and 159 browser tests (405 total), zero reported npm vulnerabilities. Per-word evidence passed on all engines. Paired P95 baseline/candidate Chromium 24.4/23.2, Firefox 23/32, WebKit 37/53 ms: all mandatory gates passed; Firefox/WebKit relative target missed. Alpha 5 adds validated optional entryId to exercise routes; entry must belong to the requested active lesson and mode must be valid. Invalid targets fail to home, never widen scope. Mistake Center and word evidence open five-question targeted sessions with new questions for the selected entry; mode/length controls retain entry scope, saved attempts retain lesson ID. Reload restarts an unsaved session with the same target; previously submitted answers remain stored. No new schema or FSRS/scoring changes. Batch mixed-target adaptive sessions and integration into daily plan remain future work. Exact CI pending; production unchanged.

## Alpha 5 verification / Alpha 6
Latest Alpha 5 commit 6726c3849d24a27a9c770317645ebb54404d3065, run 317: 247 unit and 162 browser tests passed (409 total), zero reported npm vulnerabilities. Paired P95 baseline/candidate Chromium 24.3/23.5, Firefox 21/32, WebKit 37/114 ms; mandatory gates passed; Firefox and WebKit relative target missed. Alpha 6 adds adaptive daily assignments based on at least two errors in the same active entry/mode within seven days with latest outcome incorrect; excludes entries already answered correctly in that mode today, expired/future evidence, and unrelated skills when a skill priority exists. Reading retains its dedicated task. Prefer level proximity, then repeated failures and recency; keep review first and saved days immutable. Both home and plan pass the exact entry ID; completion is one correct scoped attempt, not durable mastery. New plans support all seven modes through the existing mode field. Old data loads unchanged; downgrade to V3.0.0 may reject plans with translation/order/dictation modes, so do not assume backward-reader compatibility. Preserve external backup, no new storage key, no FSRS or scoring change. Exact CI and isolated preview pending. Remaining physical checks/editorial work not certified.

## Alpha 6 verification / Beta 1
Run 318 passed 250 unit and 165 browser tests (415 total), zero reported npm vulnerabilities. Exact targeted daily plan navigation passed on all three engines. Paired P95 baseline/candidate Chromium 19.7/32.2, Firefox 28/24, WebKit 152/234 ms: mandatory gates passed; Chromium and WebKit relative target missed, WebKit close to 250 ms absolute cap. Beta 1 reduces repeated passes over exercise histories in analytics, preserving result structure, time-zone boundaries, legacy XP and unique bonus rules. A regression oracle based on the prior algorithm compares complete output for mixed histories and four reward-zone configurations. Extended existing production offline browser journey covers newly captured mistake, cold lazy Mistake Center, exact targeted retry and updated word evidence while the isolated origin is stopped. No new storage key, scoring or FSRS change. Fresh CI pending. Existing static Render preview still tracks feature/learning-experience-v3, not the maintenance branch; no new service created or deployment claimed. Remaining 540 examples and physical iPhone acceptance still outstanding.

## Beta 1 build correction and completed first-pass example review
Run 319 (48407328363) passed 251/251 regression tests, including complete-output analytics parity in four reward-zone configurations, but failed the mandatory TypeScript build with TS2540 for readonly total/correct properties in curriculum/progress.ts. The tuple const assertion inferred readonly nested fields. Replace it with an explicitly typed mutable Map of counters initialized for each mode. No change to the aggregation algorithm, grading, thresholds, test oracle, or stored data. Browser acceptance, performance and audit steps were skipped in run 319, so Beta 1 is not yet accepted. Retain the Beta 1 version and rerun exact corrected head before Beta 2. Reviewed all remaining 540 bilingual example pairs; first-pass total 1,028/1,028. Editorial follow-up documents active entry 409's passport-specific scope conflict and wording improvements. Runtime content and identifiers remain frozen pending a compatibility-aware content edition. Physical iPhone checks remain outstanding; existing production V3.0.0 unchanged. No preview deployment claimed.
