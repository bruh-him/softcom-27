# ui handoff
Implementation commit (before this note) / branch: `6e28968` (APK 1.1 source) / `pwa/demo`. Claude took over the UI work (operator decision).
Contract version / files changed: v1.2. Next.js app, PWA, download page, `android/`, `src/notifications`, `.github/workflows/apk.yml`, `vercel.json`, `public/download/my-helper.apk`.
Reproduce with synthetic data: https://softcom-27.vercel.app/ ; locally `npm ci`, `npm run build`, `npm run preview`.
Command -> exit code -> observed result: typecheck, 19/19 core tests and web build passed. GitHub run 47439985696 built the debug APK 1.1 (4902176 bytes, SHA-256 D9BF4F248597130200DEC7F0A734D45A69F73CE2C1795152E314F38908F982D7). Operator reported that a version 1.0 chosen-time reminder arrived; conditions not recorded. At `7898e5d`, headless Firefox opened the live app offline and kept the completion after reload.
Untested / failures / fallback: APK 1.1 onboarding, automatic reminders, test button and every reminder case on a device (closed and offline, tap, permission denied, repeat setup, disable, relaunch). Phone and iPhone PWA install, update of an installed copy, keyboard review. No narrated audio. APK is debug-signed. npm audit reported warnings after adding the Capacitor CLI; not reviewed.
Next owner / decision needed: operator device test; merge to main before submission; technical brief and video.
