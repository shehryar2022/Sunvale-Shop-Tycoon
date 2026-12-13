# Changelog

## GitHub-to-Vercel Deployment Trigger & Lockfile Sync
- **`vercel.json` Parser Fix**: Removed `"framework": null` (omitting `"framework"` completely, matching working deployments) and simplified the SPA fallback rewrite regex to standard `path-to-regexp` syntax so Vercel's GitHub webhook ingests pushes without rejecting `vercel.json`.
- **Dependency Lockfile & Build Verification (`package-lock.json`, `scripts/check.mjs`, `sw.js`)**: Added synchronized `package-lock.json`, validated `package-lock.json` parity and `vercel.json` rules in `scripts/check.mjs`, and forced `cache: "reload"` during `sw.js` install precaching.

## Vercel Deployment & Project Configuration Repair
- **Vercel Schema & Build Output (`vercel.json`, `package.json`, `scripts/check.mjs`)**: Configured `"outputDirectory": "."`, `"installCommand": "npm install"`, and `"buildCommand": "npm run build"` to fix `Invalid request: framework` and `No Output Directory named "public"` errors without creating a fake `public` folder. Added JSON schema, asset existence, and `vercel.json` invariant checks in `scripts/check.mjs`, plus `"engines": { "node": ">=20" }` in `package.json`.
- **Routing, API Parity & Caching (`vercel.json`, `api/health.js`, `server.js`, `sw.js`)**: Added missing Vercel serverless endpoint `/api/health.js`, guarded SPA fallback so `/api/*`, `/firebase-config.js`, PWA files, and unknown file extensions are never intercepted by `index.html`, added `no-store` headers on `/api/*`, `/firebase-config.js`, and `/index.html`, bumped `sw.js` cache to `sunvale-pwa-v2`, and added `.gitignore`.

## Firebase Secret & Authentication Audit Update
- **Firebase Config & Project Isolation (`lib/gameValidation.js`, `index.html`)**: Added trimming/sanitization for runtime and environment Firebase Web App configuration, checked `FIREBASE_API_KEY` / `VITE_FIREBASE_API_KEY` / `NEXT_PUBLIC_FIREBASE_API_KEY` without ever reading `GOOGLE_API_KEY`, `GEMINI_API_KEY`, or Admin credentials, and enforced strict `sunvale-shop-tycoon` project isolation against mismatched overrides.
- **Auth Error Diagnostics & UI (`index.html`)**: Mapped `auth/api-key-not-valid`, `auth/invalid-api-key`, `auth/unauthorized-domain`, and `auth/app-not-authorized` to actionable non-secret error messages, added `auth.useDeviceLanguage()`, and routed Google redirect errors directly to the `AuthModal` error alert banner.

## Production Audit, Security & PWA Update
- **Firebase & Auth**: Embedded exact `sunvale-shop-tycoon` Web App config with `/firebase-config.js` runtime override, added `getRedirectResult()` + `signInWithRedirect()` fallback for strict popup blockers, preserved verified-account routing straight to Game Mode Selection, and removed misleading server-key messages.
- **Backend & Vercel Serverless Parity**: Added shared validation module `lib/gameValidation.js`, Vercel serverless handlers (`/api/firebase-config`, `/api/market/validate-checkout`, `/api/shop/validate-sale`), `vercel.json`, and security headers in `server.js`.
- **Firestore & Data Integrity**: Raised shop fixture cap cleanly from 24 to 36 across client, server, and `firestore.rules`; added `closeRoom()` batch cleanup for `pos` and `members` before deleting room docs; added host-room closure listener and 30s heartbeat during multiplayer gameplay; synced offline profile edits, customer feedback, and same-day wholesale market stock cleanly across reloads.
- **3D Engine & AI Pathfinding**: Added multi-pass AABB collision resolution, walkable low-fixture surface height stepping, rotation-aware shelf & checkout queue pathfinding for AI shoppers, stale sale lock reset on failed transactions, remote player elevation animation sync, and WebGL `webglcontextlost`/`webglcontextrestored` + full GPU disposal cleanup.
- **PWA Support (Android & Windows)**: Added `/manifest.json`, `/sw.js`, crisp SVG/PNG app icons (`/icons/*`), standalone install prompt buttons in Main Menu and Settings, and an update-ready banner.

