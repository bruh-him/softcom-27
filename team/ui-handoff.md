# ui handoff
Implementation commit (before this note) / branch: `4dc3915fb4298133e61ed18a7ac73f9b11470f42` / `pwa/demo`, from core/logic `5fffb6b`. Claude took over the UI work (operator decision).
Contract version / files changed: v1.1. Next.js static app in `src/app`, `src/components`, `src/shared`; `public/`; `scripts/`; package and config files; `src/core/routine.ts` now imports the shared types.
Reproduce with synthetic data: `npm ci`, `npm run build`, `npm run preview`, open http://localhost:4173.
Command -> exit code -> observed result: build and typecheck passed; 15/15 core tests passed. Headless Edge: service worker active, no manifest or installability errors, and with the server stopped the home, memories and routine pages opened and completion survived reload.
Untested / failures / fallback: real phone install, iPhone, Vercel deployment, update of an installed copy after redeploy, keyboard review. No narrated audio yet. APK, Capacitor and reminder not started; download page says the APK is not available. The built-in Claude browser failed to register the service worker. The local Windows build logs a 404 for one Next prefetch file; not checked on a Linux build.
Next owner / decision needed: operator deploys on Vercel; commit and push approved.
