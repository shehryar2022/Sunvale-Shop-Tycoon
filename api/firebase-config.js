import { resolvePublicFirebaseConfig } from "../lib/gameValidation.js";

export default function handler(_req, res) {
  const config = resolvePublicFirebaseConfig(process.env);
  res.setHeader("Content-Type", "application/javascript; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.status(200).send(`window.__FIREBASE_CONFIG__ = ${JSON.stringify(config)};`);
}
