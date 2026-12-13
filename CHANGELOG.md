# Changelog

## Reliability, multiplayer and PWA fixes
- Removed stale remote player characters on a timed cleanup, even when Firestore sends no new snapshot.
- Added a room heartbeat while players are inside the shared world.
- Reduced Firestore position update frequency and added movement/idle throttling to limit free-tier usage.
- Prevented host kick updates from reducing a room's player count below one.
- Added an installable PWA shell, app icon, install prompt, version check and safe update action.
- Restricted Express static serving to the application shell and explicit public PWA assets.
- Added a public Firebase web-config fallback for the existing Shop Tycoon Firebase project; Vercel environment overrides remain supported.
- Added automated syntax/manifest checks and a GitHub Actions validation workflow.

## Multiplayer update
- New main menu: Single Player / Multiplayer cards, online status.
- Rooms: create (public/private + password, 2–8 players), live room list with search, transactional capacity checks, join, leave, host transfer, empty-room delete, host remove/close.
- Shared city: remote players with name tags, interpolated movement and walk animation, stale-player removal.
- Firestore rules: rooms, members, pos, secret/pw. Existing single-player rules unchanged.

## Not yet
- Visiting other players' shops; jump animation for remote players; host room-settings screen.
- The current Firestore-based position transport remains a low-frequency small-room fallback; it is not a dedicated authoritative real-time game server.
- Offline boot still depends on external module/CDN assets being available or already cached by the browser.
