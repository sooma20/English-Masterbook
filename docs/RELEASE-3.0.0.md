# English Masterbook 3.0.0 — release acceptance

Status: **RC 3 candidate; RC2 verified and live; not approved for production**.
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

## Final gates
- [x] RC 2 application commit: all unit, typecheck, coverage, import graph, mutation, production build, bundle budget, audit and browser tests passed in run 307.
- [x] Confirm exact RC 2 application commit live on Render.
- [ ] Confirm version in Settings on physical iPhone.
- [x] Compare review P95 and document the remaining WebKit relative difference.
- [ ] Assess slow-tail behavior and practical responsiveness on physical iPhone.
- [x] Targeted editorial review of the new practical paths, grammar answer keys and conversation lines/questions.
- [ ] Complete remaining whole-corpus editorial review or explicitly approve targeted scope and defer stylistic refinements; automated checks do not establish semantic quality.
- [ ] Confirm physical iPhone Safari and installed home-screen PWA acceptance (below).
- [ ] Verify backup is saved externally and restore works in a separate test profile or disposable device, not by replacing the user's real history.
- [ ] Obtain explicit user approval before production merge; use final cumulative PR only. No merge of intermediate previews.
- [ ] Once approved, prepare final version, rerun exact final CI, merge, confirm Pages deployment/version, check stored progress and offline reopening.
- [ ] Keep production rollback path to prior verified deployment; never clear site data as a routine update step.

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
