import fs from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";

const files = [
  "server.js",
  "lib/gameValidation.js",
  "sw.js",
  "api/firebase-config.js",
  "api/market/validate-checkout.js",
  "api/shop/validate-sale.js"
];

for (const file of files) {
  execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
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

console.log("Sunvale Shop Tycoon syntax and bundle check passed.");
