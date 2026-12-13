# Changelog

## Production Audit, Security & PWA Update
- **Firebase & Auth**: Embedded exact `sunvale-shop-tycoon` Web App config with `/firebase-config.js` runtime override, added `getRedirectResult()` + `signInWithRedirect()` fallback for strict popup blockers, preserved verified-account routing straight to Game Mode Selection, and removed misleading server-key messages.
- **Backend & Vercel Serverless Parity**: Added shared validation module `lib/gameValidation.js`, Vercel serverless handlers (`/api/firebase-config`, `/api/market/validate-checkout`, `/api/shop/validate-sale`), `vercel.json`, and security headers in `server.js`.
- **Firestore & Data Integrity**: Raised shop fixture cap cleanly from 24 to 36 across client, server, and `firestore.rules`; added `closeRoom()` batch cleanup for `pos` and `members` before deleting room docs; added host-room closure listener and 30s heartbeat during multiplayer gameplay; synced offline profile edits, customer feedback, and same-day wholesale market stock cleanly across reloads.
- **3D Engine & AI Pathfinding**: Added multi-pass AABB collision resolution, walkable low-fixture surface height stepping, rotation-aware shelf & checkout queue pathfinding for AI shoppers, stale sale lock reset on failed transactions, remote player elevation animation sync, and WebGL `webglcontextlost`/`webglcontextrestored` + full GPU disposal cleanup.
- **PWA Support (Android & Windows)**: Added `/manifest.json`, `/sw.js`, crisp SVG/PNG app icons (`/icons/*`), standalone install prompt buttons in Main Menu and Settings, and an update-ready banner.
