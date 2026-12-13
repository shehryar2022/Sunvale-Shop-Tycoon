# Changelog

## Firebase Secret & Authentication Audit Update
- **Firebase Config & Project Isolation (`lib/gameValidation.js`, `index.html`)**: Added trimming/sanitization for runtime and environment Firebase Web App configuration, checked `FIREBASE_API_KEY` / `VITE_FIREBASE_API_KEY` / `NEXT_PUBLIC_FIREBASE_API_KEY` without ever reading `GOOGLE_API_KEY`, `GEMINI_API_KEY`, or Admin credentials, and enforced strict `sunvale-shop-tycoon` project isolation against mismatched overrides.
- **Auth Error Diagnostics & UI (`index.html`)**: Mapped `auth/api-key-not-valid`, `auth/invalid-api-key`, `auth/unauthorized-domain`, and `auth/app-not-authorized` to actionable non-secret error messages, added `auth.useDeviceLanguage()`, and routed Google redirect errors directly to the `AuthModal` error alert banner.

## Production Audit, Security & PWA Update
- **Firebase & Auth**: Embedded exact `sunvale-shop-tycoon` Web App config with `/firebase-config.js` runtime override, added `getRedirectResult()` + `signInWithRedirect()` fallback for strict popup blockers, preserved verified-account routing straight to Game Mode Selection, and removed misleading server-key messages.
- **Backend & Vercel Serverless Parity**: Added shared validation module `lib/gameValidation.js`, Vercel serverless handlers (`/api/firebase-config`, `/api/market/validate-checkout`, `/api/shop/validate-sale`), `vercel.json`, and security headers in `server.js`.
- **Firestore & Data Integrity**: Raised shop fixture cap cleanly from 24 to 36 across client, server, and `firestore.rules`; added `closeRoom()` batch cleanup for `pos` and `members` before deleting room docs; added host-room closure listener and 30s heartbeat during multiplayer gameplay; synced offline profile edits, customer feedback, and same-day wholesale market stock cleanly across reloads.
- **3D Engine & AI Pathfinding**: Added multi-pass AABB collision resolution, walkable low-fixture surface height stepping, rotation-aware shelf & checkout queue pathfinding for AI shoppers, stale sale lock reset on failed transactions, remote player elevation animation sync, and WebGL `webglcontextlost`/`webglcontextrestored` + full GPU disposal cleanup.
- **PWA Support (Android & Windows)**: Added `/manifest.json`, `/sw.js`, crisp SVG/PNG app icons (`/icons/*`), standalone install prompt buttons in Main Menu and Settings, and an update-ready banner.

