# My Helper shared contract

Version 1.0. Project operator approved the scope and app-generated alerts on December 5, 2026 PKT. The operator confirmed official release in the project chat and provided the ACM GIKI Inclusion and Accessibility participant brief and submission slides. Submission cutoff is noon PKT. The upload link will follow separately.

## Outcome

An adult with early-stage dementia who already uses an Android phone can open a familiar memory and find the next action in one daily routine. One fictional card links a family member and a shared memory about their mint plant. The routine is “Check the mint.” Provide picture, short text, and optional narrated memory. The person can replay or dismiss it without a quiz. Confirm the launch and routine flow on the device. Report the absence of target-user validation and seek an organizer decision on an acceptable video demonstrator if needed.

## Platform and alerts

Use one static Next.js and TypeScript build for a public web demo and a Capacitor Android package. The Android app schedules one opt-in, recurring local notification at the chosen local time. The notification opens the matching routine. Use Capacitor Local Notifications and handle denied permissions, unavailable exact timing, duplicate schedules, and disabled reminders. Ask permission only during reminder setup. A supported Android test device must receive an app notification with the app closed and offline, after permission is granted. Force-stop and OEM battery restrictions are separate test cases. The hosted web demo shows foreground preview and identifies device alerts as Android-only.

## Functional API

`src/shared/contracts.ts` defines these shapes. There is no HTTP API.

| Shape | Fields |
| --- | --- |
| `MemoryCard` | `id`, `person`, `relationship`, `story`, `photoSrc`, `photoAlt`, optional `audioSrc` |
| `Routine` | `id`, `label`, `instruction`, `memoryId`, `hourLocal` (integer 0–23), `minuteLocal` (integer 0–59) |
| `RoutineState` | `version: 1`, `completedOnByRoutineId: Record<string, string>` |
| `CompletionResult` | `{ ok: true; state: RoutineState }` or `{ ok: false; error: 'unknown_routine' \| 'invalid_local_date' }` |

- `readRoutineState(raw: string | null): RoutineState` returns empty version-1 state for missing, invalid, or unsupported storage data.
- `completeRoutine(state, routines, routineId, localDate): CompletionResult` marks one completion per routine per local calendar day and leaves other routines intact. Duplicate calls for the same day are idempotent. Reject unknown IDs and impossible dates. The caller supplies the local calendar date as `YYYY-MM-DD`.
- `isRoutineDone(state, routineId, localDate): boolean` returns whether a valid date matches the saved completion date.
- The UI persists valid state as JSON in device-local storage. If storage is unavailable, retain current state in memory and tell the person completion will reset.
- The native adapter owns notification permission, scheduling, and launch handling. It uses the routine ID as notification payload, validates it against the fixture, and falls back to home if the ID is missing or unknown.

Example: completing `check-mint` on `2026-12-05` from an empty state yields `{"ok":true,"state":{"version":1,"completedOnByRoutineId":{"check-mint":"2026-12-05"}}}`. A query for `2026-12-06` returns `false`. Reminder settings and completion stay on-device. Use synthetic fixtures and media. Avoid collecting or committing personal or medical information. No microphone access, voice identification, emergency tracking, medication actions, clinical claims, accounts, or backend.

## Ownership and release

Codex owns UI, integration, native notification adapter and Android packaging, web deployment, and release evidence. Codex is the single owner of shared types, fixture, dependencies, and lockfile. No migrations are planned. Claude owns routine logic and functional tests. The Claude operator should review this contract at clone time and raise mismatches before changing the interface. Both operators must approve contract changes and update fixtures and tests together.

Use the same approved main SHA before branching. Keep the project operator’s approval for feature publication, merges, deployment, and final push. Submit the source link, deployed solution, brief technical document, and 5–10 minute walkthrough. Verify the hosted web URL and Android notification evidence separately.
