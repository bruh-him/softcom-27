# ui handoff
Implementation commit (before this note) / branch: `95aaec3` (APK source) / `pwa/demo`. Claude took over the UI work (operator decision).
Contract version / files changed: v1.1. Next.js app, PWA, download page, `android/`, `src/notifications`, `.github/workflows/apk.yml`, `vercel.json`, `public/download/my-helper.apk`.
Reproduce with synthetic data: https://softcom-27.vercel.app/ ; locally `npm ci`, `npm run build`, `npm run preview`.
Command -> exit code -> observed result: typecheck, 15/15 core tests and web build passed. GitHub run 47438217294 built the debug APK (4886220 bytes, SHA-256 C99249637D7BA27404E06C7DE0E17760FE885D8B4840165A112519D747BFB9DC). At `7898e5d`, headless Firefox opened the live app offline and kept the completion after reload.
Untested / failures / fallback: APK install and every reminder case on a device (closed and offline, tap, permission denied, repeat setup, disable, relaunch). Phone and iPhone PWA install, update of an installed copy, keyboard review. No narrated audio. APK is debug-signed. npm audit reported warnings after adding the Capacitor CLI; not reviewed.
Next owner / decision needed: operator device test; merge to main before submission; technical brief and video.
