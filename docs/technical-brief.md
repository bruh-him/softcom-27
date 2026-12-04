# My Helper: technical brief

Softcom '27 Hackathon, Inclusion and Accessibility track, ACM GIKI. 5 December 2026.

- Live site: https://softcom-27.vercel.app/
- Source: https://github.com/bruh-him/softcom-27
- Android app: debug-signed APK 1.2, downloadable from the live site

## 1. User, barrier, solution, outcome

**User.** An adult living with early-stage dementia who already uses an Android phone. The demo uses a fictional person, "Amina".

**Barrier.** Recalling who is close to them and what to do next, without opening menus, typing or setting alarms.

**Solution.** One home screen with a familiar memory, family names, a single daily task and a reminder the app times itself. A help code lets a passer-by contact family.

**Intended outcome.** Within two minutes the person can open a memory, read today's task and mark it done without help. **This has not yet been tested with anyone from the target group.**

## 2. How the person uses it

Interaction is by touch and sight, in plain English.

| Part of the screen | What it does |
| --- | --- |
| Header | Short lines: greeting, today's date, reassurance |
| VAULT | Opens a memory with a picture and story, behind a vault door animation |
| Profile card | Flips to a QR code ("Me (QR)") |
| Family | Names and relationships |
| TASKS | Today's task, "Check the mint", with one button: "I have done this" |
| Bell | Reminder setup |

**Reminders.** The Android app asks once when the person wakes, sleeps, works and is free. It then schedules at most one notification a day, at a random minute inside free time and outside work and sleep, for the next 30 days. Nobody sets a reminder time. Marking the task done cancels that day's reminder. Tapping a reminder opens the task. A test button sends one after a minute.

We make no claim that reminders improve memory or form habits. We have no evidence for that.

**Help code.** Scanning it opens a page with a first name, "I may need help" and a button to call a family contact.

## 3. Design decisions

- One main screen, large touch targets and labelled actions.
- High-contrast forest green on cream; the lightest accent (moss) is used for borders only.
- Atkinson Hyperlegible, a typeface designed for low-vision readers.
- Reduced-motion settings turn off the sliding header and vault doors.
- No quiz, score or timer.

Design guidance consulted: AbilityNet's factsheet on designing for dementia and Alzheimer's Society web guidance. These are advisory, not evidence about this product.

## 4. Technical implementation

| Layer | Choice |
| --- | --- |
| Web app | Next.js 16 static export, React 19, TypeScript |
| Offline | Service worker generated at build time that caches the exported files; installable as a PWA |
| Android | Capacitor 9 wrapper, Local Notifications plugin, Android 8 or newer |
| Storage | Browser storage on the device. No backend, account or database |
| Hosting | Vercel, static files |
| Build | GitHub Actions runs the type check and tests, then builds the APK |

**Structure.**

- `src/core/`: pure logic with no clock, storage or network. `routine.ts` handles daily completion; `reminderPlan.ts` picks reminder times.
- `src/notifications/`: the only code that talks to Android notifications.
- `src/components/`, `src/app/`: screens.
- `tests/core/`: 19 tests covering leap years and impossible dates, next-day reset, damaged saved data, sleep past midnight, work hours and days with no free time.

**One web app, two ways in.** The current test APK loads the live site inside the app, so web changes arrive without reinstalling. Android supplies notifications, which work with the app closed because they are scheduled on the phone.

## 5. Privacy and safety

- The repository and demo contain only fictional people, pictures and numbers.
- Stored on the device: task completion dates, onboarding answers and the planned reminder times. They are **not encrypted** and stay until app data is cleared. Nothing is sent to a server.
- The app uses no microphone, camera, location or tracking.
- **The help code is readable by anyone who scans it.** Its details travel after "#" in the link, which browsers do not send to the server. A real deployment would need consent and a way to choose what is shown.
- The app is a memory and task cue. It is not a medical device and gives no medication or health advice.
- No AI model or external API runs inside the product. AI coding assistance (Claude) was used to build it.

## 6. What was verified

| Check | Result |
| --- | --- |
| Type check, 19 core tests, production build | Passed |
| Live pages load on Vercel | Passed |
| Offline reopening in headless Firefox | Passed on an earlier version of the screens |
| A reminder arriving on an Android phone | Reported working by the team (version 1.0) |
| Test reminder and new home screen in APK 1.2 | Reported working by the team, before the latest colours and layout changes |

## 7. Limitations and next steps

- No testing with people who have dementia, or with caregivers or clinicians.
- Offline launch of APK 1.2 has not been verified. Because it loads the live site, it depends on the service worker; packaging the files inside the APK again is the safer release choice.
- Not yet checked on a phone: reminder delivery offline, automatically timed reminders, denied permission, restart, and manufacturer battery restrictions. Android may delay reminders when exact alarms are not allowed.
- English only, with no spoken narration. Urdu and audio are the first additions we would make.
- Content is fixed. Families cannot yet add their own photos, people or tasks.
- If the app is not opened for 30 days, reminders stop.
- The APK is debug-signed and installed outside the Play Store.
- iPhone is not supported.

## 8. Running it

Node 22.18 or newer:

```
npm ci
npm test
npm run build
npm run preview
```

## 9. Credits

Next.js, React, Capacitor, Lucide icons, the qrcode library and the Atkinson Hyperlegible typeface (Braille Institute), used under their open-source licences. Illustrations were made for this project.
