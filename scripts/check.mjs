import fs from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";

const jsFiles = [
  "server.js",
  "lib/gameValidation.js",
  "sw.js",
  "api/health.js",
  "api/firebase-config.js",
  "api/market/validate-checkout.js",
  "api/shop/validate-sale.js"
];

for (const file of jsFiles) {
  execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
}

const jsonFiles = [
  "package.json",
  "package-lock.json",
  "vercel.json",
  "manifest.json",
  "firestore.indexes.json",
  "metadata.json"
];

const parsedJson = {};
for (const file of jsonFiles) {
  const raw = fs.readFileSync(file, "utf8");
  parsedJson[file] = JSON.parse(raw);
}

const pkg = parsedJson["package.json"];
const lock = parsedJson["package-lock.json"];
if (lock.name !== pkg.name || lock.version !== pkg.version) {
  console.error("package-lock.json is out of sync with package.json name/version.");
  process.exit(1);
}

const vercelCfg = parsedJson["vercel.json"];
if ("framework" in vercelCfg) {
  if (vercelCfg.framework === null || String(vercelCfg.framework).toLowerCase() === "other") {
    console.error("Invalid vercel.json: omit 'framework' instead of setting null or 'other'.");
    process.exit(1);
  }
}
if (vercelCfg.outputDirectory !== ".") {
  console.error("Invalid vercel.json: outputDirectory must be '.' for root-level index.html deployment.");
  process.exit(1);
}
if (Array.isArray(vercelCfg.rewrites)) {
  for (const rule of vercelCfg.rewrites) {
    new RegExp(rule.source);
  }
}

const requiredAssets = [
  "index.html",
  "manifest.json",
  "sw.js",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png"
];

for (const asset of requiredAssets) {
  if (!fs.existsSync(asset)) {
    console.error(`Missing required static asset: ${asset}`);
    process.exit(1);
  }
}

const html = fs.readFileSync("index.html", "utf8");
const match = html.match(/<script type="module">([\s\S]*?)<\/script>/);
if (!match) {
  console.error("Missing <script type=\"module\"> block in index.html");
  process.exit(1);
}

const res = spawnSync(process.execPath, ["--input-type=module", "--check"], {
  input: match[1],
  encoding: "utf8"
});

if (res.status !== 0) {
  if (res.stderr) process.stderr.write(res.stderr);
  process.exit(res.status || 1);
}

console.log("Sunvale Shop Tycoon syntax, config, and asset check passed.");
