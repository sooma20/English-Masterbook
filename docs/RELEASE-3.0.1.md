# English Masterbook V3.0.1 — Release acceptance

Status: RC 1 prepared; exact CI, preview deployment and physical acceptance pending. Production remains V3.0.0. PR #23 stays draft until release approval.

## Verified baseline

- Production commit: 69d63b6db9fa9b11abcdef37d1eadf9257db629a (Pages run 312).
- Beta 2 commit: 60865081d517dc3b3059b6a94d7d19397cad65d1.
- [CI run 321](https://github.com/sooma20/English-Masterbook/actions/runs/48500118192): 251/251 unit/regression, 171/171 browser tests (57 per engine), zero reported npm vulnerabilities. Build, graph, mutation, coverage, budget and PWA gates passed.
- Paired review P95: Chromium 25.9/26.8 ms (baseline/candidate); Firefox 32/30; WebKit 43/125. All mandatory 250 ms caps passed. WebKit comparative target missed; disclose and monitor, do not relax tests.
- RC 1 differs from verified Beta 2 only in package/lock version, version assertion and documentation.

## Acceptance gates

- [x] Beta 2 exact CI, including offline adaptive journey, compact bilingual screens, rich backup restore and prior data compatibility.
- [x] First-pass editorial inspection of all 594 headword pairs and 1,028 bilingual examples. This does not certify all distractors, alternate answers, grammar explanations or CEFR levels.
- [ ] Verify exact RC 1 build, tests, dependency audit and performance results.
- [ ] Verify exact preview deployment commit and version, not just a successful Git push.
- [ ] Physical iPhone Safari and installed PWA acceptance, or explicit documented deferral by user.
- [ ] Explicit release approval; record outstanding editorial and comparative performance issues.
- [ ] Prepare final version metadata, verify exact final CI, merge guarded PR and verify Pages deployment and version.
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
