import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

function checkJavaScript(label, source, module = false) {
  const args = ["--check"];
  if (module) args.push("--input-type=module");
  const result = spawnSync(process.execPath, args, { input: source, encoding: "utf8", maxBuffer: 4 * 1024 * 1024 });
  if (result.status !== 0) {
    process.stderr.write(`\n[${label}] syntax check failed\n${result.stderr || result.stdout}\n`);
    process.exitCode = 1;
  } else {
    console.log(`[ok] ${label}`);
  }
}

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const scriptMatches = [...html.matchAll(/<script\b[^>]*type=["']module["'][^>]*>([\s\S]*?)<\/script>/gi)];
if (scriptMatches.length !== 1) {
  throw new Error(`Expected exactly one inline module bundle, found ${scriptMatches.length}.`);
}
checkJavaScript("index.html module bundle", scriptMatches[0][1], true);
checkJavaScript("server.js", readFileSync(new URL("../server.js", import.meta.url), "utf8"), true);
checkJavaScript("pwa.js", readFileSync(new URL("../pwa.js", import.meta.url), "utf8"));
checkJavaScript("sw.js", readFileSync(new URL("../sw.js", import.meta.url), "utf8"));
JSON.parse(readFileSync(new URL("../manifest.json", import.meta.url), "utf8"));
if (!html.includes('rel="manifest"') || !html.includes('src="/pwa.js"')) {
  throw new Error("index.html must load the PWA manifest and installer/update client.");
}
console.log("[ok] manifest.json");

