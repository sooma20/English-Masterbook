# Phase 5 — data protection / حماية البيانات

Base: phase 4.3 test-fix commit 119829b. Phase 4 corrected unit/build gate passed before starting this branch; full browser result pending.

## Backup reminder
Use existing integrated activity days (study, reviews, exercises, quizzes, grammar, conversations and other recorded learning events), not visits or elapsed calendar days. Trigger on 14 distinct days after last user-confirmed saved backup. Existing users with at least 14 historical days may see it immediately. Snooze for three additional active days; no notification permissions. Future dates are ignored during clock rollback. Home banner is non-modal. The data protection page displays the counter and last confirmed date. Clicking Download does not prove a file exists; only explicit user confirmation resets the reminder. Raw recovery downloads do not reset the counter.

## Compatibility
The new device-only em-backup-reminder-v1 key uses the existing exclusive writer and transaction infrastructure. It is excluded from portable JSON backups, whose schema and learning keys remain unchanged. A successful explicit restore resets the reminder metadata, not learning records outside the restored snapshot. Invalid/stale/read-only storage is handled by existing safeguards. No automatic deletion of history.

## Optional cloud adapter
Typed status/pull/push contract with revision-based optimistic concurrency and explicit conflict result. Disabled implementation only, no provider, network request, account, tokens, upload or runtime activation. A future implementation must validate received backups, require explicit consent, specify encryption/authentication, and offer explicit conflict resolution before restoring anything. No automatic merge.

## Verification
Tests cover threshold, duplicate/future days, snooze, explicit confirmation, storage lock and validation, unchanged export schema and disabled adapter. Browser test covers home banner, persisted snooze and confirmation. npm run test and npm run build, plus full CI required. Physical-device file-save verification remains manual.
