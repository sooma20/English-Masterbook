# English Masterbook 3.0.0 — release acceptance

Status: **V3.0.0 released to production on 2026-12-08 Saudi time. Outstanding manual acceptance is deferred, not certified passed.**
Candidate branch: feature/learning-experience-v3, PR #22.
Production remains the separately deployed main branch until explicit approval.
Preview: https://english-masterbook-v3-preview.onrender.com/

## Verified prior evidence — Beta 2
- Commit 1a8e6566db2778ffbba5dc733a59cc93dc7cdefa; [run 304](https://github.com/sooma20/English-Masterbook/actions/runs/47874189071).
- 233 unit/regression + 147 browser tests passed; build/typecheck, coverage, graph, mutation, bundle budget, PWA verification and high-severity audit succeeded.
- Bilingual compact portrait/landscape test, offline origin shutdown, selected-answer feedback, backup recovery and upgrade preservation passed across Chromium, Firefox and iPhone viewport WebKit.
- User confirmed the selected-answer issue was resolved on the preview after Alpha 4.
- Review p95: Chromium 31.9 ms (baseline 23.1), Firefox 25 ms (baseline 28), WebKit 179 ms (baseline 124). Absolute budget <250 ms met. Chromium and WebKit missed comparative target <=1.2. Shared-CI measurements do not certify physical iPhone speed.
- This evidence does not substitute for exact RC 1 acceptance.

## Verified RC 1 evidence
- Application commit 125b5caa5ef694effda091b63649b3be5352b350; [run 305](https://github.com/sooma20/English-Masterbook/actions/runs/47886295957).
- 234/234 unit/regression tests, 147/147 browser tests, zero failures. Typecheck, coverage, graph, production build, PWA verification and bundle budget passed; targeted mutants killed 2/2; npm audit reported zero vulnerabilities.
- Compressed app JS/CSS: 315,822 bytes total (limit 614,400), 81,328 bytes largest (limit 358,400), initial graph 207,154 bytes. Optional speech pack excluded.
- Paired review P95, baseline/candidate: Chromium 24.1/22.2 ms; Firefox 32/33 ms; WebKit 81/122 ms. All absolute gates passed. WebKit missed the comparative target (ratio 1.51); these CI results are not physical-device measurements.
- Render deploy dep-dcbfv1t9fdbs73e855d0, exact RC 1 application commit, live 2026-12-07 18:49:19 UTC. Version in physical device Settings still needs confirmation.
- Targeted editorial review recorded in [V3 editorial review](V3-EDITORIAL-REVIEW.md): 48 practical entries, 96 examples, 160 grammar questions, ten dialogues (60 lines and 20 comprehension/cloze questions). No answer-bank edits. Remaining whole-corpus review and optional wording refinements are explicitly identified.
- Subsequent documentation-only evidence commits do not change runtime code. Final production version still requires a fresh full CI.

## Verified RC 2 evidence
- Application commit 64eb36e3c591343829bebdd25489fd3e5fe56cf1; [run 307](https://github.com/sooma20/English-Masterbook/actions/runs/47898081452).
- 234/234 unit/regression and 150/150 browser tests passed (384 total), with zero reported npm vulnerabilities; build, coverage, graph, mutation, budget and PWA gates passed.
- New Arabic-interface direction/alignment regression passed on all three browser projects, including situation choices after selection, feedback, vocabulary choice, written input, word ordering, reading, grammar, dialogue, lessons, library and placement. Arabic document direction preserved.
- Paired review P95 baseline/candidate: Chromium 28.7/18.9 ms, Firefox 30/27 ms, WebKit 136/218 ms. All absolute gates (<250 ms) passed. WebKit relative target missed (1.60 vs 1.2); median 195 ms and maximum 226 ms in the 20 candidate samples. Shared CI variation and two-animation-frame timing do not establish a specific root cause or real iPhone response time. Retain the gate; physical-device measurement is still required.
- RC2 exact application commit confirmed live on Render: dep-dcbgt7vf3r2c7386g860, 2026-12-07T19:53:43.18428Z.
- RC2 automated results supersede RC1's automated results; editorial findings and manual gates remain applicable.

## Verified RC 3 evidence
- Exact application commit 78f9d43a20061d23eaa897f679fe5b545beca890; [run 309](https://github.com/sooma20/English-Masterbook/actions/runs/47906209983).
- 235/235 unit/regression + 150/150 browser tests passed (385 total); no reported npm vulnerabilities. Assistant V4 ambiguity fixes, V3 historical scoring and metadata parity passed.
- Paired review P95 baseline/candidate: Chromium 24.4/23.2 ms, Firefox 22/32 ms, WebKit 38/42 ms. All mandatory absolute gates (<250 ms) passed. Chromium and WebKit passed the comparative target <=1.2; Firefox did not (1.45). Run-to-run variation prevents claiming a permanent performance improvement.
- Render dep-dcbhkhmc6qcc73csc9k0 confirmed live at 2026-12-07T20:43:24.953153Z, exact RC3 application commit.
- Editorial review now includes all 594 dictionary headword/meaning pairs and 288 of 1028 bilingual example pairs (IDs 450–593), in addition to prior assessment review. Remaining semantic review is explicitly scoped in V3-EDITORIAL-REVIEW.md.
- Production rollback anchor: main commit 02fbf08e7e6d08452b87fa63ccf1b04c543c39ac, successful push workflow [266](https://github.com/sooma20/English-Masterbook/actions/runs/47558839220). PR 22 base confirmed at that commit and mergeable at time of inspection. No merge, rollback, or production deployment was executed.
- Do not treat the older runtime as automatically compatible with new-bank progress: preserve and verify a JSON backup before a rollback; V4 data may not validate in earlier application versions. Do not clear site data. If older runtime cannot interpret newer records, recover forward or use an independently verified compatible backup in a disposable profile.
- Freeze runtime changes unless manual acceptance reveals a defect. After explicit approval, prepare exact final version on candidate branch, run complete CI, and merge only that verified final commit.

## Final gates
- [x] RC 3 application commit: full automated acceptance passed in run 309.
- [x] Confirm exact RC 3 application commit live on Render.
- [ ] Confirm version in Settings on physical iPhone.
- [x] Compare review P95 across runs; latest WebKit passed relative target, latest Firefox did not.
- [ ] Assess slow-tail behavior and practical responsiveness on physical iPhone.
- [x] Targeted editorial review of all dictionary headword/meaning pairs, 288 examples, current placement questions, assistant key comparisons, grammar questions and conversation lines/questions.
- [ ] Complete remaining whole-corpus editorial review or explicitly approve targeted scope and defer stylistic refinements; automated checks do not establish semantic quality.
- [ ] Confirm physical iPhone Safari and installed home-screen PWA acceptance (below).
- [ ] Verify backup is saved externally and restore works in a separate test profile or disposable device, not by replacing the user's real history.
- [x] User approved the RC3 release basis (اعتمد). Prepare the final version; approval is not evidence of unperformed physical-device tests. Use final cumulative PR only; no intermediate preview merge.
- [x] Prepare final version 3.0.0 on the candidate branch, preserving the verified RC3 runtime except version metadata.
- [ ] Verify exact final commit CI, complete outstanding manual acceptance or explicitly agree to a documented deferral, merge, confirm Pages deployment/version, check stored progress and offline reopening.
- [x] Record prior verified production commit and rollback compatibility precautions; never clear site data as a routine update step.

## Physical-device checklist / اختبار iPhone الفعلي

| Check | Expected | Result |
|---|---|---|
| Open preview in Safari, Settings > About | Exact candidate version | Pending |
| Download JSON backup and verify file in Files | Existing progress remains; readable saved file | Pending |
| Add to Home Screen or update existing PWA | App opens independently | Pending |
| Lesson, exercise, quiz, placement | Correct selected state; no premature placement answer | Pending |
| Arabic UI: context phrase selection | English direction and alignment fixed | User confirmed fix in RC2; other screens still pending physical verification |
| Rotate portrait/landscape, Arabic/English, light/dark | No horizontal overflow or blocked controls | Pending |
| App & offline access | App files ready | Pending |
| Download optional Kokoro pack; verify ready | Separate pack readiness | Pending |
| Enable airplane mode; reopen from Home Screen | Lesson, review, plan, library work; review saved after reopen | Pending |
| Play a phrase not already cached | Local synthesis after pack install; no network required | Pending |
| Speaking microphone, record/replay, exit | Temporary recording only; microphone releases | Pending |
| Return online and check updates | Saved progress unchanged | Pending |

Record device model, iOS version, candidate version, observed error and steps; do not include recordings, secrets, or backup contents in public issues. Physical test remains pending until someone performs it. Preview and production use separate browser origins; export/import only with explicit consent and a verified backup.

## RC3 editorial candidate
User confirmed the RC2 direction problem was fixed. Follow-up review of placement (100 active questions) and assistant (596 current items: 130 non-vocabulary question bodies and 466 dictionary-key comparisons) found two overlapping Arabic distractors in the assistant connector questions. RC3 adds assistant bank V4 with those two distractors replaced and all historical IDs/answer indices preserved. No schema or FSRS change. RC3 needs fresh automated acceptance and preview deployment. The RC2 user confirmation is not blanket physical-device acceptance. Remaining whole-corpus editorial review, physical iPhone audio/offline/backup tests, WebKit relative performance and explicit production approval remain open.

## Final version preparation
User replied اعتمد after the RC3 acceptance summary. Version metadata and matching release assertion are now 3.0.0; release notes and documentation are updated. The application logic, question banks, storage schemas and content are unchanged from RC3. The user confirmed answer selection and English direction earlier; this does not establish physical iPhone audio, airplane-mode reopening, backup/restore or remaining editorial acceptance. No production merge or tag has been made. Final CI and remaining release gates must be satisfied before publication. Do not infer a waiver of outstanding checks from approval alone.

## Production verification
PR #22 merged exact candidate 6943ef0145e31308b7fd6da2e533b57ce316c17b into main at 69d63b6db9fa9b11abcdef37d1eadf9257db629a. [Run 312](https://github.com/sooma20/English-Masterbook/actions/runs/47923312250) completed successfully: 235 unit/regression tests, 150 browser tests, zero reported npm vulnerabilities; Pages deploy success at 2026-12-07 21:47:05 UTC. Source version 3.0.0 confirmed at merge commit. User reported publication completed. Physical iPhone, personal backup and remaining editorial verification remain deferred. Future maintenance uses a separate branch; preserve all IDs, assessment editions and storage schema.
