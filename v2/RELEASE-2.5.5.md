# v2.5.5 — Stable Release Readiness Report

**Decision: release-ready for the verified CI scope.** Physical iPhone acceptance and real-user validation remain open. Do not represent emulation as a physical-device test.

## Evidence (2026-12-02)
- Tested code commit: `3885476534f059b8e7d0056fcd6fee05536f202d`.
- [Successful release-branch workflow](https://github.com/sooma20/English-Masterbook/actions/runs/46844309107).
- [Browser acceptance artifact](https://github.com/sooma20/English-Masterbook/actions/runs/46844309107/artifacts/15585866645) (7-day retention).
- 140/140 Node regression tests, 18/18 Playwright tests (9 Chromium desktop + 9 WebKit iPhone 13 viewport), zero skipped, zero flaky, zero unexpected results. TypeScript, Vite production build, 22-asset PWA validation and high-severity dependency gate all passed. npm audit reported zero vulnerabilities.
- Playwright 1.58.2 is pinned with integrity-checked dependencies. CI uses Ubuntu 24.04 because this Playwright release does not support the newer Ubuntu 26.04 runner. Tests run against production files. Deploy remains restricted to main and requires the build job to succeed.

## Comprehensive Audit follow-up
This review uses the repository's v2.5.1–v2.5.4 release notes, current implementation and executable tests. The complete original v2.5.0 narrative was not committed to this repository and its full verbatim issue table was not available to recheck; this is a traceable category-level review rather than a claim that every original issue ID has been independently closed.

| Area | Evidence and decision |
| --- | --- |
| Architecture / performance | App/controller/view split, shared storage service, lazy route chunks, indexed content, single package version and lockfile; production bundle budget and clean-browser timing pass. Some shared content remains eager; no device-speed claim. |
| Data / storage | Single-writer Web Locks, stale-snapshot protection, strict backup validation and raw recovery tested. Real browser second-window writes rejected, lock reacquired after reload; corrupt records preserved. Same-origin local storage only; no cloud sync or backup merge, no database transaction across multiple keys. |
| UI / UX | All 19 routes tested with horizontal overflow checks, search result navigation, Arabic RTL and dark-theme persistence. Chromium and WebKit mobile viewport pass. Physical-device safe-area/VoiceOver checks remain open. |
| INT-01–08 | Existing integration tests plus actual vocabulary/review/quiz, grammar/conversation/reading, integrated XP, placement resume, plan task navigation and assistant journeys pass. Historical activity and prior scoring retained. |
| CNT-01–07 | Existing content-quality tests pass: 546 library entries, 466 active, 80 archived; 53 units, 91 lessons; preserved IDs, versioned placement and assistant banks, singleton lessons, accepted answers. Targeted linguistic improvements are not a human editorial review of all examples or calibrated CEFR validation. |
| Security | Production CSP, rejected unknown/prototype backup keys, escaped assistant input, no external app requests in offline journey, dependency audit gate. Not an independent penetration test. CSP is a meta policy; hosting-level security headers are outside this static site's control. |
| PWA | Actual cache completeness check; all lazy-route cold loads and offline reload tested after shutting down an isolated no-store origin at the project subpath. Consent-based worker upgrade/reload retains favorites and previous cache. Physical iOS installed-PWA and offline speech still require manual checks. |
| QA | 140 regression + 18 browser cases. Release-branch CI verifies code before main is updated. Test reports, traces and failure screenshots are uploaded. |

## Issues discovered and resolved during acceptance
1. Runner compatibility: Ubuntu 26.04 unsupported by pinned Playwright. Pin Ubuntu 24.04, keep package-lock and npm ci.
2. Cross-window browser test: about:blank localStorage access in test initialization caused an exception. Limit initialization to HTTP(S) documents; retain all single-writer and corruption assertions.
3. WebKit offline emulation: the first run returned "WebKit encountered an internal error" for a cached lazy module. The documented Playwright WebKit offline emulation defect (https://github.com/microsoft/playwright/issues/42775) can reject requests before service-worker interception. Both browsers now run against an isolated origin with Cache-Control: no-store and verified cached files, stop the actual server, verify origin fetch rejection, then exercise cold routes, write data and reload; Chromium additionally uses setOffline(true). WebKit uses origin outage rather than the defective network-emulation switch. This is not a skipped test.
4. Offline readiness: worker CHECK_CACHE verifies every precache URL; missing cache entries are reported as not ready, rather than simply trusting worker registration.
5. Backup preview stale file reads: inspection token prevents an older asynchronous file read replacing the newer preview.
6. Exercise distractors: normalized duplicates eliminated while preserving targets and model answers.

## Measured performance
| Metric | Result | Gate |
| --- | ---: | ---: |
| Total gzip JS/CSS | 265,335 B (259.1 KiB) | 614,400 B |
| Largest gzip asset | 80,830 B (78.9 KiB) | 358,400 B |
| Clean Chromium home ready | 152 ms | <15,000 ms |
| Clean WebKit mobile viewport home ready | 661 ms | <15,000 ms |
| Browser suite elapsed | 49.7 s | all 18 pass |

Timing is one controlled CI run on a local server, not field performance or Core Web Vitals. The budget measures the sum of all compressed JS/CSS assets, not initial-route transfer.

## Data preservation and rollout
- No new learning storage keys, content IDs, backup schema or scoring rules in v2.5.5. All 18 known learning/preference keys remain; recovery key is separate.
- Close older app windows before applying the update. Export a standard backup and keep it outside the browser. In Settings, check offline readiness and approve the update when prompted.
- CI tests replace data only in isolated browser contexts; no live user's browser data was accessed.
- Rollback: restore the last known-good deployed commit using a reviewed forward revert if required; avoid clearing local storage, and keep exported backups. Older app versions may not support records introduced by newer releases; test restore compatibility before downgrading.
- Manual acceptance still required on a physical iPhone: Safari and Add to Home Screen, airplane mode cold restart, speech voices, portrait/landscape safe areas, VoiceOver, backup export/import via Files, and update with two windows open.
- Do not claim fully calibrated CEFR, full human editorial sign-off, independent security certification, or zero future defects.

## Reproduce
From v2: `npm ci`, `npm test`, `npm run build`, `npm run test:budget`, `npm audit --audit-level=high`, `npx playwright install --with-deps chromium webkit`, `npm run test:e2e`.
