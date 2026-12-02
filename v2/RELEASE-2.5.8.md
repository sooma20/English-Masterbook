# v2.5.8 — Live Listening Experience (release candidate)
Baseline: v2.5.7 production commit `f364afb37b7c15c2f67c1ccc954153e6d2e11ad5`. This branch does not deploy to production.

## Implementation
- Shared audio state machine for speech paths: loading, playing, paused, completed, error, idle; cancellation tokens, timeout and single-owner speech synthesis.
- Compact responsive dock for existing vocabulary, review, examples, assistant, grammar and settings speech actions. Conversation player uses a local panel, line highlighting and scroll-follow in read mode.
- Speech boundary callbacks highlight word ranges; if unavailable, highlight the active sentence. Animated bars are a playback indicator, not a measured waveform. No fabricated duration, seek or timestamp.
- Exercise/placement protected audio controls with no transcript, word highlighting or speed override. Placement completion still requires genuine end; cancellation/error/timeout never unlock the question.
- Per-session playback speed and replay; no new storage keys or learning-data migration. Existing language, theme and accent settings retained.
- Native SpeechSynthesis pause/resume varies by device. Offline playback depends on installed voices. Reduced motion respected.

## Gates
Full regression, browser tests, dependency audit, bundle budgets, original visual baseline and paired benchmark; inspect mock speech tests and candidate UI. Actual iPhone Safari/PWA voices, pause/resume, boundaries, visibility, screen reader, reduced motion and no answer leaks require physical acceptance. Do not merge automatically.
