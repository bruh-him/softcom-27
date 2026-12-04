# My Helper shared contract

Version 3.2. The operator chose the "Ocean Calm" colour theme with icon tiles in place of the illustrations. Version 3.1. The operator asked for a general good-practice interface: home cards and tiles with vector illustrations and bottom sheets replace the sketch layout, moving header and vault doors. Features are unchanged. Version 3.0. On December 5, 2026 PKT the operator set a new feature list: a central "My family" square with a picture and memory for each person; "Daily tasks" set by a family member with a reminder at each time (medicine is a reminder only, no dose is recorded); one family memory and one "Do you want your X?" notification a day; photos of things with where they are kept; and a document vault, encrypted on the phone. "Take me home" and one-tap calls stay. Constant location tracking was not chosen. This supersedes the removal of reminders in 2.0. Version 2.0. On December 5, 2026 PKT the operator removed the daily task, "Check the mint" and all reminders, and added one-tap family calls, "Where did I put it?" photos and "Take me home" directions, set up on the phone and stored only there. This supersedes every routine, completion and notification requirement below, and the Functional API section. Real details are never committed. Version 1.5 (testing only). The operator approved the test APK loading the live Vercel site so web changes appear without reinstalling. Before submission, either remove server.url from capacitor.config.json and rebuild, or verify offline launch of this build on a device and record the choice. Version 1.4. On December 5, 2026 PKT the operator approved a new home screen: a header line, a profile photo that flips to a QR code, vault-style Memories and Family panels, and a Tasks area. The QR opens a public page showing only a first name, a request for help and a family contact, carried in the link after "#" with no server storage. This narrowly replaces the earlier exclusion of emergency ID; tracking stays excluded. Fictional data only. Version 1.3. On December 5, 2026 PKT the operator made the download page Android only. Version 1.2. On December 5, 2026 PKT the operator replaced the chosen-time reminder with automatic times from onboarding. Version 1.1. Adds the installable PWA and the downloadable Android APK. Version 1.0 approvals below still apply to everything unchanged. On December 5, 2026 PKT the operator, acting for both roles, approved v1.1 and moved the work assigned to Codex to Claude. Project operator approved the scope and app-generated alerts on December 5, 2026 PKT. The operator confirmed official release in the project chat and provided the ACM GIKI Inclusion and Accessibility participant brief and submission slides. Submission cutoff is noon PKT. The upload link will follow separately.

## Outcome

An adult with early-stage dementia who already uses an Android phone can open a familiar memory and find the next action in one daily routine. One fictional card links a family member and a shared memory about their mint plant. The routine is “Check the mint.” Provide picture, short text, and optional narrated memory. The person can replay or dismiss it without a quiz. Confirm the launch and routine flow on the device. Report the absence of target-user validation and seek an organizer decision on an acceptable video demonstrator if needed.

## Platform and alerts

Use one static Next.js and TypeScript build for two targets: an installable PWA hosted on Vercel and a Capacitor Android package.

**Download page.** The Vercel site is aimed at Android phones. Its one main action downloads the Android APK, with a note that reminders are included, the version, the Android warning about installing from outside the Play Store, and removing an older copy first. A smaller link previews the app in the browser and says it has no reminders. The page has no install button and no iPhone instructions.

**PWA.** Provide a web app manifest, icons, and a service worker. After one successful online visit, the memory and routine views, including the fictional photo and audio, open offline and completion still saves. A new deployment must not leave an installed copy permanently on old files. The PWA does not schedule closed-app reminders; it says that reminders need the Android app.

**Android alerts.** On first launch the Android app asks when the person wakes, sleeps, works and is free. It schedules at most one local reminder a day, at a time it picks at random inside free time, outside work and sleep, for the next 30 days, topped up when the app opens. The person cannot set a reminder time. Marking the routine done cancels that day's reminder. A test button sends a reminder after one minute, and reminders can be turned off. Reminders open the matching routine and use a high-importance channel. Use Capacitor Local Notifications and handle denied permissions, unavailable exact timing, duplicate schedules, and disabled reminders. Ask permission only when reminders are turned on. A supported Android test device must receive a reminder with the app closed and offline. Force-stop and OEM battery restrictions are separate test cases. Make no claim that reminders train memory or habits. The APK does not depend on the service worker.

**Separate storage.** The PWA and the APK each keep their own completion and reminder data on the device. Nothing syncs between them.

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

Claude now owns UI, integration, the PWA manifest and service worker, the download page, the native notification adapter and Android packaging, the APK build and its hosting, web deployment, and release evidence. Where this file or team/ui.md says Codex, read Claude. Codex is the single owner of shared types, fixture, dependencies, and lockfile. No migrations are planned. Claude owns routine logic and functional tests. The Claude operator should review this contract at clone time and raise mismatches before changing the interface. Both operators must approve contract changes and update fixtures and tests together.

Use the same approved main SHA before branching. Keep the project operator’s approval for feature publication, merges, deployment, and final push. Submit the source link, deployed solution, brief technical document, and 5–10 minute walkthrough. Verify separately, on the exact release candidate: the hosted Vercel URL, PWA installation and offline launch, the APK download and installation from that URL, and Android notification evidence. Record any item not verified. Publish no signing keys or keystore passwords in the repository.
