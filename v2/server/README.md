# Neural speech — v2.8.0 foundation (not deployed)

Production remains v2.7.4. This module is server-only and is not imported into Vite or the service worker. It is not a publicly reachable endpoint. No provider resource, secret or billing account has been created.

## Voice slots
- us-1: en-US-JennyNeural (American)
- gb-1: en-GB-SoniaNeural (British)
- online-extra: en-US-ChristopherNeural (American)
- offline: existing installed device voice, unchanged

## Hosting and activation
GitHub Pages is static and cannot execute this module. Host a separate HTTPS service or serverless route with server-held Azure key and region. Mount createSpeechService only behind verified learner identity and durable, atomic per-user AND global character quota/rate limits. The required authorize and reserveQuota callbacks are integration contracts, not implemented authentication or durable quota storage. Never embed a shared bearer token or Azure key in client bundles. Restrict CORS to the app origin and enforce CSRF protection if using cookies; CORS alone is not authorization. Add request timeout, concurrency limits, monitoring and provider spend limits before exposing a route. Do not log spoken text or credentials. Check voice availability in the provisioned Azure region.

## Next implementation gates
1. Provision provider and protected hosting; verify three voices by real audio samples.
2. Add client feature flag, authenticated request, abortable HTMLAudioElement playback, and bounded local cache keyed by provider/voice/text/rate/version. Keep cache opt-in and clearable; do not cache private text by default.
3. Preserve single playback owner and pause/resume/stop; use real timing events only. REST MP3 has no word-boundary events; use sentence highlighting unless genuine timing metadata is supplied.
4. If disconnected or remote playback fails before starting, normal playback falls back to the installed local voice. Previews must report the selected voice unavailable, not impersonate it.
5. Validate iPhone audio gesture requirements and real-device quality, privacy disclosure, offline behavior, cache eviction, quota exhaustion, cancellation, and existing visual/E2E regression suite before release. No version bump or production deployment until gates pass.

Reference: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/rest-text-to-speech

Run adapter tests from v2: node --test tests/neural-speech.test.mjs
