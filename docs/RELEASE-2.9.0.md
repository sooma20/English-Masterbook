# Release candidate 2.9.0 / بوابة اعتماد الإصدار

Status: **unreleased**. Candidate branch: `feature/release-v2.9.0-phase-7`. Base: phase-6 verified commit `5c6a3b7fed7ef2033efc25f4507c67a71357b6b6`. Production baseline: `02fbf08e7e6d08452b87fa63ccf1b04c543c39ac` (v2.8.1).

## Verified evidence (run 285, phase 6; not a substitute for final candidate CI)

- 218 unit tests and 102 browser tests passed; build, coverage, import graph, mutation, bundle budget and npm audit gates passed; zero reported npm vulnerabilities.
- Candidate compressed assets: 305,962 bytes total; largest 81,384 bytes; initial static entry graph 205,772 bytes (excludes optional Kokoro pack). These are measurements of the phase-6 build, not the final release candidate.
- Real speech tests synthesized all four voices, verified cached replay, cleared generated clips and generated again after the server was stopped.
- Observed first-listen timings (prepared online / cold offline / cached): Chromium 7,056 / 8,983 / 151 ms; Firefox 64,427 / 70,436 / 171 ms; WebKit 6,117 / 8,149 / 170 ms. Preparation separately 2,896 / 6,982 / 2,955 ms. Different conditions; no controlled speedup claim or physical-device benchmark.
- [Run 285](https://github.com/sooma20/English-Masterbook/actions/runs/47581349682). Earlier failed/cancelled runs were superseded by the verified complete run.

## Release approval checklist

- [ ] Exact final candidate passes `npm run test`, `npm run build`, coverage, graph, mutation, budget and audit.
- [ ] Full Chromium, Firefox and WebKit/iPhone viewport E2E succeeds. Check screenshot evidence for English/light and Arabic/dark.
- [ ] Review new practical and grammar content for semantic accuracy; automated option uniqueness cannot establish all semantic equivalences.
- [ ] On a physical iPhone: export backup, install/update PWA, verify old saved words and progress, new lesson and review, play voices, pause/resume a pack download, switch offline and synthesize an uncached phrase, test microphone permission and temporary replay, reopen app.
- [ ] Confirm recovery/backup behavior and user approval before merge.
- [ ] Merge only the final cumulative PR into main; intermediate draft PRs are superseded, not separate production releases.
- [ ] Verify the main-triggered Pages workflow deploys successfully and the production UI reports v2.9.0. Verify an offline reload and no regression of saved data.
- [ ] If deployment fails, keep prior working production and inspect workflow errors. If a rollback is required, use a reviewed revert or known-good commit and preserve user backups; never clear browser data as a routine update step.

## Decisions and remaining risks

No dependency changes, storage-schema change, cloud provider, telemetry or release automation that bypasses approval. Version is sourced from package.json and the lockfile root matches it. The archived 80 specialist entries are still searchable in the library but excluded from active paths and review. No unsupported promise of real-device speech performance. Actual microphone and persistent file-save checks are manual. Repository description, homepage and topics are documented in [repository metadata](REPOSITORY-METADATA.md); application of these settings requires a repository metadata write capability or owner action.
