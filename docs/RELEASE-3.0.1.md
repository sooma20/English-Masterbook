# English Masterbook V3.0.1 — Release acceptance

Status: V3.0.1 final build prepared following explicit user approval on 2026-12-11 (Saudi date). Exact final CI and production publication pending. Physical iPhone acceptance explicitly deferred, not passed. Production remains V3.0.0 until verified deployment.

## Verified baseline

- Production commit: 69d63b6db9fa9b11abcdef37d1eadf9257db629a (Pages run 312).
- Beta 2 commit: 60865081d517dc3b3059b6a94d7d19397cad65d1.
- [CI run 321](https://github.com/sooma20/English-Masterbook/actions/runs/48500118192): 251/251 unit/regression, 171/171 browser tests (57 per engine), zero reported npm vulnerabilities. Build, graph, mutation, coverage, budget and PWA gates passed.
- Paired review P95: Chromium 25.9/26.8 ms (baseline/candidate); Firefox 32/30; WebKit 43/125. All mandatory 250 ms caps passed. WebKit comparative target missed; disclose and monitor, do not relax tests.
- RC 1 differs from verified Beta 2 only in package/lock version, version assertion and documentation.

## Acceptance gates

- [x] Beta 2 exact CI, including offline adaptive journey, compact bilingual screens, rich backup restore and prior data compatibility.
- [x] First-pass editorial inspection of all 594 headword pairs and 1,028 bilingual examples. This does not certify all distractors, alternate answers, grammar explanations or CEFR levels.
- [x] Verify exact RC 1 build, tests, dependency audit and performance results (run 322).
- [x] Verify exact preview deployment commit and source version using Render live deployment record and GitHub package metadata.
- [x] User explicitly approved deferral of physical iPhone Safari and installed PWA acceptance. Individual physical checks below remain pending.
- [x] Explicit user approval of V3.0.1 publication; outstanding editorial and comparative performance issues recorded.
- [x] Prepare final version metadata and matching release assertion without runtime changes.
- [ ] Verify exact final CI, merge guarded PR, verify main workflow and Pages deployment/version.
- [ ] Confirm production data remains accessible. No routine clearing of site data.

## Manual preview checklist (disposable test data)

Use the separate Render preview origin. Do not import or replace real study history merely to test. Export a verified backup from production separately and keep it in Files.

| Step | Expected result | Evidence |
| --- | --- | --- |
| Settings > About | Exact deployed candidate version | Pending |
| Smart Review > Mistake Center | Period and latest-incorrect filters operate; prior correct results not called mastery | Pending |
| Targeted translation: deliberately incorrect answer | Details saved; new question target remains same entry | Pending |
| Open details, retry correctly, open library evidence | Original error detail and latest result distinct; mode counts update | Pending |
| Daily plan / home | Exact word and mode shown; completion only on a matching correct attempt | Pending |
| Rotate phone, both languages, light/dark | English left-to-right, Arabic right-to-left; no overflow or blocked controls | Pending |
| Download app files and optional Kokoro pack | Separate readiness indications; verify local synthesis | Pending |
| Airplane mode, reopen home-screen app | Captured details, targeted practice, word evidence, plan and saved outcomes accessible | Pending |
| Microphone record/replay/exit | Local temporary recording, no upload, mic released | Pending |
| Export JSON, inspect and restore in disposable profile only | Legacy outcomes, new mistake details, adaptive plan and settings preserved | Pending |
| Return online and check update | No loss of history | Pending |

## Compatibility and recovery

- Keep all released entry IDs, question editions, historical example fingerprints, FSRS scheduling and XP rules.
- Optional versioned captured error text: newest 100 detailed records; outcome history retained. Backup may contain personal typed text; keep it private.
- New daily plans may contain translation, order or dictation modes not recognized by the V3.0.0 plan validator. New release reads older data; backward-reader compatibility is not guaranteed.
- Before production release, preserve a verified external backup and the prior main commit. Prefer forward recovery. Do not silently revert runtime or delete saved data. If rollback is essential, review backup compatibility and test a separate profile before touching actual history.
- Preview and production are separate origins. No automatic transfer of study data.
- Entry 409 remains an active passport-related example despite general-learning scope; archive/replacement requires a versioned compatibility plan. Other editorial refinements in V3-EDITORIAL-REVIEW.md remain open. No corpus changes in this RC.

## RC 1 verified and final release authorization

RC 1 commit 54f13c3a89cda8b88448027909eef2789013ed96, [run 322](https://github.com/sooma20/English-Masterbook/actions/runs/48638138332): 251 unit/regression + 171 browser tests passed (422 total), zero reported npm vulnerabilities; all mandatory build and acceptance gates passed. Render deploy dep-dcdhce942hec73c5i070 is live for the exact RC 1 commit, finished 2026-12-10 21:15:13 UTC. Source package version 3.0.1-rc.1 verified. RC 1 paired P95 baseline/candidate: Chromium 21.6/22.7 ms, Firefox 32/28 ms, WebKit 144/238 ms. Mandatory 250 ms absolute cap passed across engines, but WebKit relative ratio 1.653 exceeds 1.2 target and is near the absolute cap. No threshold changes. Physical-device performance is not established.

The user explicitly authorized: "اعتمد V3.0.1 وأكمل النشر الرسمي مع تأجيل اختبارات iPhone الفعلية وتوثيق الملاحظات المتبقية." Release approval and physical-test deferral are recorded; this is not a claim that those tests passed. The final build changes package and lockfile version, matching release regression assertion and documentation only. Keep the prior production commit as the rollback anchor; no automatic downgrade or browser-data clearing. Personal external backup verification remains unconfirmed; advise exporting before opening/updating the production app. Actual Pages publication and saved-history acceptance remain open until verified.

Outstanding maintenance: WebKit comparative performance and real iPhone Safari/PWA/audio/offline checks; versioned archive/replacement of passport-related active entry 409 and other editorial refinements, full grammar explanations and distractor semantics. New plans can contain modes unsupported by V3.0.0, so old-version reader compatibility is not guaranteed. Preserve a verified external backup and prefer forward recovery.
