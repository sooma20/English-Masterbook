# English Masterbook 3.0.0 — release acceptance

Status: **RC 1 candidate; not approved for production**.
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

## Final gates
- [ ] Exact RC commit: all unit, typecheck, coverage, import graph, mutation, production build, bundle budget, audit and browser tests pass.
- [ ] Confirm exact RC commit live on Render and check version in Settings.
- [ ] Compare review P95 and examine slow-tail samples; document remaining relative performance difference.
- [ ] Editorial review of curriculum and bilingual examples; automated checks do not establish semantic quality.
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
| Rotate portrait/landscape, Arabic/English, light/dark | No horizontal overflow or blocked controls | Pending |
| App & offline access | App files ready | Pending |
| Download optional Kokoro pack; verify ready | Separate pack readiness | Pending |
| Enable airplane mode; reopen from Home Screen | Lesson, review, plan, library work; review saved after reopen | Pending |
| Play a phrase not already cached | Local synthesis after pack install; no network required | Pending |
| Speaking microphone, record/replay, exit | Temporary recording only; microphone releases | Pending |
| Return online and check updates | Saved progress unchanged | Pending |

Record device model, iOS version, candidate version, observed error and steps; do not include recordings, secrets, or backup contents in public issues. Physical test remains pending until someone performs it. Preview and production use separate browser origins; export/import only with explicit consent and a verified backup.
