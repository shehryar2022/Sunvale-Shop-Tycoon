# Sunvale Shop Tycoon

A low-poly 3D shop tycoon and multiplayer exploration game built with Three.js, React, Express, and Firebase (`sunvale-shop-tycoon`).

## Architecture & Hosting (Spark Free + Vercel Hobby)

- **Frontend (`index.html`)**: Root-level HTML SPA using browser import maps (`esm.sh`) for React 19, Three.js, Lucide Icons, Motion, Tailwind CSS, and Firebase v13.5 Web SDK, with IndexedDB offline queue, AI shopper simulation, and PWA support.
- **Validation & Static Server (`server.js`, `lib/gameValidation.js`, `api/*`)**:
  - Serves `index.html`, `/firebase-config.js`, `/manifest.json`, `/sw.js`, and `/icons/*`.
  - Exposes `/api/health`, `/api/firebase-config`, `/api/market/validate-checkout`, and `/api/shop/validate-sale`.
  - Runs identically on local Node (`npm start` / Express on port 3000) and Vercel Hobby free serverless functions (`vercel.json`) with zero paid Cloud Functions or Firebase Blaze dependencies.
- **Firebase (`sunvale-shop-tycoon`)**:
  - Loads runtime Web App config from `/firebase-config.js` (backed by `FIREBASE_API_KEY` env var / AI Studio Secret) with clean isolation to `sunvale-shop-tycoon`.
  - **Authentication**: Google Sign-In (popup with automatic `signInWithRedirect` fallback), Email/Password registration with verification email, Login with Forgot Password & Remember Me persistence.
  - **Firestore Rules (`firestore.rules`)**: Strict UID-scoped single-player progress (`users/{uid}`, `shops/{uid}`), public leaderboard reads, and multiplayer rooms (`rooms/{roomId}` + `members`, `pos`, `secret/pw`).

## Local Development

```bash
npm install
npm start
```

Open `http://localhost:3000`.

Verify syntax, configs, and assets locally:

```bash
npm run build
```

## Firebase Console Setup Checklist (Spark Free Plan)

1. In Firebase Console (`sunvale-shop-tycoon`) -> **Project Settings -> General -> Your apps**, verify the active Web App `apiKey` (and ensure **Identity Toolkit API** is enabled without blocking your hosting domains in Google Cloud -> Credentials).
2. In Firebase Authentication -> **Sign-in method**, enable **Google** and **Email/Password**.
3. In Firebase Authentication -> **Settings -> Authorized domains**, add `localhost`, your production Vercel domain (`sunvale-shop-tycoon.vercel.app`), and your preview hosts.
4. Deploy `firestore.rules` and `firestore.indexes.json` via Firebase CLI (`firebase deploy --only firestore:rules,firestore:indexes`).

## Deploying to Vercel (Hobby Free Plan)

`vercel.json` is pre-configured for Vercel's root-level HTML + Serverless API architecture (`"outputDirectory": "."`, `"buildCommand": "npm run build"`, `"installCommand": "npm install"`, omitting `"framework"`).

In the **Vercel Dashboard -> Project Settings -> Build and Deployment**:
- **Framework Preset**: **Other** (keep `"framework"` omitted from `vercel.json`; never write `"framework": "other"` or `"framework": null`)
- **Build Command**: `npm run build`
- **Output Directory**: `.`
- **Install Command**: `npm install`

In **Vercel Dashboard -> Project Settings -> Git**:
- **Connected Git Repository**: `shehryar2022/Sunvale-Shop-Tycoon`
- **Production Branch**: `main`
- **Ignored Build Step**: **Automatic** (default)

In **Vercel Dashboard -> Environment Variables**, add:
- `FIREBASE_API_KEY`: Active Firebase Web API key for `sunvale-shop-tycoon` (required separately in Vercel; Google AI Studio Secrets are not synced to Vercel).
- `FIREBASE_PROJECT_ID`: `sunvale-shop-tycoon`

Do **not** add Firebase Admin SDK private keys, `GOOGLE_API_KEY`, or `GEMINI_API_KEY`.

## Installing as an App (Android & Windows)

- **Android (Chrome / Edge)**: Open Sunvale Shop Tycoon, tap **Install App** in the menu header or Settings, or choose **Install app** from the browser menu.
- **Windows (Chrome / Edge)**: Click the **Install** icon in the address bar or use **Install App** inside Settings for standalone window launch and cached offline play.