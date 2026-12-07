# Phase 2 — Listen & repeat / استمع وكرر

Branch: feature/speaking-phase-2, stacked on phase 1 c4caf4d. PR #15 remains unmerged; the phase-2 PR includes those commits to run the existing main-targeted workflow.

## Scope
A new speaking mode in each of the ten existing conversations, with all 60 original dialogue lines. Listen using the existing Kokoro voice settings, record with MediaRecorder, replay via the browser's inline audio element, delete or move to another line. No new vocabulary IDs, routes, progress schema, or dependencies.

## Privacy and lifecycle
Microphone access requires an explicit gesture and a secure context. Temporary recording is limited to 30 seconds / 8 MiB; the blob stays in memory, and its object URL is revoked on deletion, replacement, sentence change, page hide, or unmount. Microphone tracks are released on stop, errors, cancellation and late permission resolution. No audio upload, analytics, storage persistence or cloud recognition fallback.

Optional text matching only uses a SpeechRecognition implementation which exposes processLocally, confirms an already installed language via available({langs,processLocally:true}), and accepts processLocally=true. No automatic language-pack install. Older browsers, including unsupported Safari/iPhone configurations, show a manual-comparison message. The score is word edit similarity, not an acoustic pronunciation or accent assessment. This satisfies the user's new speaking requirement without introducing the AI pronunciation assessment excluded by the original PRD.

## Acceptance
Run npm run test and npm run build, then full CI. Unit tests cover permission cancellation, recorder bounds, local-only recognition and scoring. Browser lifecycle tests use synthetic fixtures (not a physical microphone); actual iPhone permission, recording quality, and installed on-device recognition must be checked manually. Final CI results are not assumed from an earlier commit.

Reference: https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/available_static
