import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  resolvePublicFirebaseConfig,
  validateCheckoutPayload,
  validateSalePayload,
  validateWardrobePurchasePayload
} from "./lib/gameValidation.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "256kb" }));

app.use("/api", (_req, res, next) => {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  next();
});

app.get("/firebase-config.js", (_req, res) => {
  const config = resolvePublicFirebaseConfig(process.env);
  res.type("application/javascript; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.send(`window.__FIREBASE_CONFIG__ = ${JSON.stringify(config)};`);
});

app.get("/sw.js", (_req, res) => {
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.setHeader("Service-Worker-Allowed", "/");
  res.type("application/javascript; charset=utf-8");
  res.sendFile(path.join(__dirname, "sw.js"));
});

app.get("/manifest.json", (_req, res) => {
  res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
  res.type("application/manifest+json; charset=utf-8");
  res.sendFile(path.join(__dirname, "manifest.json"));
});

app.get(["/", "/index.html"], (_req, res) => {
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, project: "sunvale-shop-tycoon" });
});

app.post("/api/market/validate-checkout", (req, res) => {
  const result = validateCheckoutPayload(req.body);
  return res.status(result.status).json(result.payload);
});

app.post("/api/shop/validate-sale", (req, res) => {
  const result = validateSalePayload(req.body);
  return res.status(result.status).json(result.payload);
});

app.post("/api/wardrobe/validate-purchase", (req, res) => {
  const result = validateWardrobePurchasePayload(req.body);
  return res.status(result.status).json(result.payload);
});

app.all("/api/*", (_req, res) => {
  return res.status(404).json({ valid: false, error: "API endpoint not found." });
});

app.use((err, _req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ valid: false, error: "Malformed JSON request body." });
  }
  return next(err);
});

app.use(express.static(__dirname, { index: "index.html" }));

app.get("*", (req, res) => {
  const ext = path.extname(req.path || "");
  if (ext && ext.toLowerCase() !== ".html") {
    return res.status(404).type("text/plain").send("Not Found");
  }
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  return res.sendFile(path.join(__dirname, "index.html"));
});

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  app.listen(PORT, HOST, () => {
    console.log(`Sunvale Shop Tycoon listening on http://${HOST}:${PORT}`);
  });
}

export { app };
