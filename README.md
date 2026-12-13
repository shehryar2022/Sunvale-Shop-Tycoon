# Sunvale Shop Tycoon

A low-poly 3D shop tycoon and multiplayer exploration game built with Three.js, React, Express, and Firebase (`sunvale-shop-tycoon`).

## Architecture & Hosting (Spark Free + Vercel Hobby)

- **Frontend (`index.html`)**: Single-file React 19 + Three.js + Tailwind CSS SPA with IndexedDB offline queue, Three.js 3D city/shop simulation, AI shopper loop, and Progressive Web App support.
- **Validation & Static Server (`server.js`, `lib/gameValidation.js`, `api/*`)**:
  - Serves `index.html`, `/firebase-config.js`, `/manifest.json`, `/sw.js`, and `/icons/*`.
  - Exposes `/api/health`, `/api/firebase-config`, `/api/market/validate-checkout`, and `/api/shop/validate-sale`.
  - Runs identically on local Node (`npm start` / Express on port 3000) and Vercel Hobby free serverless functions (`vercel.json`) with zero paid Cloud Functions or Firebase Blaze dependencies.
- **Firebase (`sunvale-shop-tycoon`)**:
  - Uses the public Web App Firebase configuration directly in the client with optional server override via environment variables (`FIREBASE_*`).
  - **Authentication**: Google Sign-In (popup with automatic `signInWithRedirect` fallback), Email/Password registration with verification email, Login with Forgot Password & Remember Me persistence.
  - **Firestore Rules (`firestore.rules`)**: Strict UID-scoped single-player progress (`users/{uid}`, `shops/{uid}`), public leaderboard reads, and multiplayer rooms (`rooms/{roomId}` + `members`, `pos`, `secret/pw`).

## Local Development

```bash
npm install
npm start
```

Open `http://localhost:3000`.

Verify syntax and builds locally:

```bash
npm run build
npm run lint
```

## Firebase Console Setup Checklist (Spark Free Plan)

1. In Firebase Console (`sunvale-shop-tycoon`) -> **Project Settings -> General -> Your apps**, verify the active Web App `apiKey` (and ensure **Identity Toolkit API** is enabled without blocking your hosting domains in Google Cloud -> Credentials).
2. In Firebase Authentication -> **Sign-in method**, enable **Google** and **Email/Password**.
3. In Firebase Authentication -> **Settings -> Authorized domains**, add `localhost`, your production Vercel domain(s) (e.g., `your-app.vercel.app`), and your preview hosts.
4. Deploy `firestore.rules` and `firestore.indexes.json` via Firebase CLI (`firebase deploy --only firestore:rules,firestore:indexes`).

## Deploying to Vercel (Hobby Free Plan)

1. Push the repository to GitHub or run `vercel deploy`.
2. Framework Preset: **Other** (`vercel.json` routes `/api/*`, `/firebase-config.js`, PWA assets, and SPA fallback automatically).
3. If your Web API key was rotated or overridden, set `FIREBASE_API_KEY` (and keep `FIREBASE_PROJECT_ID=sunvale-shop-tycoon`) in Vercel Environment Variables and AI Studio Secrets; `/firebase-config.js` serves it cleanly at runtime without exposing any Admin SDK, Gemini, or private server credentials.

## Installing as an App (Android & Windows)

- **Android (Chrome / Edge)**: Open Sunvale Shop Tycoon, tap **Install App** in the menu header or Settings, or choose **Install app** from the browser menu.
- **Windows (Chrome / Edge)**: Click the **Install** icon in the address bar or use **Install App** inside Settings for standalone window launch and cached offline play.