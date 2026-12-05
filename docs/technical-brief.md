# My Helper: technical brief

Softcom '27 Hackathon, Inclusion and Accessibility track, ACM GIKI. 5 December 2026.

- Live site: https://softcom-27.vercel.app/
- Source: https://github.com/bruh-him/softcom-27
- Android app: debug-signed APK 1.3, downloadable from the live site

## 1. User, barrier, solution, outcome

**User.** An adult living with early-stage dementia who already uses an Android phone. The demo uses a fictional person, "Ayesha"; a new device starts empty.

**Barrier.** Remembering who family members are, what to do during the day, where things and documents are kept, and the way home.

**Solution.** One screen with large buttons: family pictures and memories with one-tap calls, daily tasks with reminders, photos showing where things are kept, directions home and a document vault. A family member sets up the details once.

**Intended outcome.** Within two minutes the person can find where their keys are kept or call a family member without help. **This has not yet been tested with anyone from the target group.**

## 2. How the person uses it

Interaction is by touch and sight, in plain English.

| Part of the screen | What it does |
| --- | --- |
| Header | Today's date, a greeting and the Setup button |
| My family (central circle) | For each person: a picture together, "This is Sara, your daughter", a memory and a Call button |
| Daily tasks (tile) | Tasks a family member set up, each with its time and what to do |
| My things (tile) | Photos and notes showing where things are kept |
| Take me home (tile) | Shows the home address on a zoomable map and opens directions in the phone's map |
| Documents (tile) | Pictures of documents in the vault |
| My help code | A QR code someone else can scan |
| Setup (gear button) | For a family member: people, tasks, things, address, documents |

**Reminders (Android app).** After "Save and turn on reminders" in Setup, the phone schedules the next 14 days:

- each daily task at its time (up to six);
- 11:00, a family member's name, opening their memory;
- 16:00, "Do you want your keys?", opening where things are kept.

Opening the app tops the schedule up. Tapping a notification opens the matching screen. Medicine tasks are reminders only: the app records no doses and tells the person to ask family if unsure.

**Help code.** Scanning it opens a page with a first name, "I may need help" and a button to call a family member. It appears only after a family number is saved. It never includes the home address.

**Signing in.** When Supabase is configured, everything under the app needs an account: email and password, Google, or a sign-in link by email. Closing the app or the website signs out. Signed-out visitors see only the Get started page, the sign-in page and the privacy policy (and the help code page). An account named Ayesha opens with made-up demo details in its own storage; other new accounts start empty. The Android app offers email and password only, because Google blocks its sign-in inside app web views and emailed links open in the browser. On a laptop the site uses the full width; on a phone it is a single column.

**Fingerprint.** After one sign-in, fingerprint sign-in can be added in Setup, so a person need not remember a password. The website uses passkeys (WebAuthn, a Supabase beta feature). The Android app (1.3) keeps the sign-in token, not the password, encrypted on the phone and releases it only after the Android fingerprint prompt. The fingerprint itself never reaches the app.

## 3. Design decisions

- One home screen: a central "My family" circle, four icon tiles and the help code. No hidden gestures or moving text.
- Details open in a sheet from the bottom, closed by its button or a tap outside.
- Every action has a text label; pictures support the words and do not replace them.
- A distinct icon and colour for each section (Lucide icons), and one illustration drawn for this project.
- "Ocean Calm" colours: navy text on near-white, with blue and brick-red accents; large touch targets; visible keyboard focus.
- Atkinson Hyperlegible typeface. Reduced-motion settings turn off animation.
- No quiz, score or timer.
- Setup is separate from everyday use, grouped into collapsible sections.

We follow general good-practice interface patterns so the screens are familiar to anyone. Whether they work for people with dementia has not been tested.

## 4. Technical implementation

| Layer | Choice |
| --- | --- |
| Web app | Next.js 16 static export, React 19, TypeScript |
| Offline | Service worker generated at build time that caches the exported files; installable as a PWA |
| Android | Capacitor 9 wrapper with local notifications, Android 8 or newer |
| Storage | Browser storage on the device; documents in IndexedDB, encrypted with AES-GCM (Web Crypto). Supabase Auth for sign-in; no other backend |
| Calls and directions | Standard `tel:` link and a map link; the app itself reads no location |
| Hosting | Vercel, static files |
| Build | GitHub Actions runs the type check and tests, then builds the APK |

**Structure.** `src/core/` holds pure logic (reading saved details safely, planning reminders), with tests in `tests/core/`. `src/notifications/` is the only code that talks to Android notifications. `src/components/` and `src/app/` are the screens.

The current test APK loads the live site inside the app, so web changes arrive without reinstalling.

## 5. Privacy and safety

- Sign-in uses Supabase Auth, which holds the email address and sign-in details. A privacy policy page describes this.
- Each account on a device has its own stored data. This separates accounts in the app; it is not encryption.
- Accounts are deleted on request by the project operator; there is no in-app delete button yet.

- The repository and demo contain only fictional people and pictures, with no real numbers or addresses.
- Everything entered stays on that phone until it is removed or app data is cleared. Nothing is uploaded.
- Document pictures are encrypted with a key that cannot be exported. This protects the stored files, not the screen: **anyone who can open the app can view them.**
- Names, phone numbers, the home address, tasks and other photos are **not encrypted**.
- Setup and the vault have no separate password beyond signing in.
- Fingerprint sign-in is not yet tested on a real device. In the app, the fingerprint check is made by the app before it reads the token; the token is not itself locked to the fingerprint.
- Notification text (names, task and item names) can be visible on a locked phone.
- No location tracking. We chose not to follow the person's movements; "Take me home" shows a map only when opened, sending the saved address to Google Maps.
- **The help code is readable by anyone who scans it.** Its details travel after "#" in the link, which browsers do not send to the server. A real deployment would need consent.
- It is not a medical device or an emergency service.
- No AI model runs inside the product. AI coding assistance (Claude) was used to build it.

## 6. What was verified

| Check | Result |
| --- | --- |
| Type check, core tests, production build | Passed |
| Each screen opens with test data in a desktop browser at phone size | Passed |
| A document is saved encrypted and shown again | Passed in a desktop browser |
| Live pages load on Vercel; offline reopening in headless Firefox | Passed on earlier versions only |
| Reminders, calls, directions, photo and document upload and QR scan on a phone | **Not yet verified** for this version |

## 7. Limitations and next steps

- Signing out on every close means signing in on every open. A person with dementia may not manage this without a family member.
- With sign-in on, the app cannot be opened without internet, and a tapped reminder leads to the sign-in page.
- Sign-in has not yet been tested against the live Supabase project or on a phone.

- No testing with people who have dementia, or with caregivers or clinicians.
- Reminders need the Android app; battery settings can delay them. They stop after 14 days if the app is never opened.
- Offline launch of the APK is not verified. It loads the live site, so it depends on the service worker.
- Calling needs a phone with signal; directions need internet and a map app.
- A person may not remember to open the app or what a button is for. Only testing can show this.
- English only, with no spoken narration.
- Up to four people, four things and six daily tasks.
- The APK is debug-signed. iPhone is not supported.
- Possible next step: a lock for Setup and the vault, and consent-based location help.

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
