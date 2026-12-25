import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, "..");
const SRC_DIR = path.join(PLUGIN_ROOT, "src");
const STYLES_DIR = path.join(SRC_DIR, "styles");
const WEBAPP_DIST = path.join(PLUGIN_ROOT, "webapp", "dist");
const BUNDLE_PATH = path.join(WEBAPP_DIST, "main.js");
const DIST_DIR = path.join(PLUGIN_ROOT, "dist");

const manifest = JSON.parse(fs.readFileSync(path.join(PLUGIN_ROOT, "plugin.json"), "utf-8"));
const pluginId = manifest.id;
const version = manifest.version;

function stripImportsAndExports(source) {
  return source
    .replace(/^\s*import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
    .replace(/^\s*export\s+(?:async\s+)?(?=(?:const|let|var|function|class)\b)/gm, "");
}

const orderedCss = ["base-shell.css", "chess.css", "christmas.css", "widgets.css"];
const cssText = orderedCss
  .map((file) => `/* --- ${file} --- */\n${fs.readFileSync(path.join(STYLES_DIR, file), "utf-8")}`)
  .join("\n\n");

const orderedModules = [
  "config.js",
  "resolver.js",
  "chess-puzzles.js",
  "chess-engine.js",
  "chess-widget.js",
  "christmas-widget.js",
  "theme-engine.js",
  "index.js",
];

const inlinedParts = orderedModules.map((file) => {
  const raw = fs.readFileSync(path.join(SRC_DIR, file), "utf-8");
  return `// --- ${file} ---\n${stripImportsAndExports(raw)}`;
});

const bundle = `(() => {
"use strict";
const __MMTS_THEME_CSS__ = ${JSON.stringify(cssText)};
${inlinedParts.join("\n\n")}
})();
`;

fs.mkdirSync(WEBAPP_DIST, { recursive: true });
fs.writeFileSync(BUNDLE_PATH, bundle, "utf-8");
execFileSync(process.execPath, ["--check", BUNDLE_PATH], { stdio: "inherit" });

fs.mkdirSync(DIST_DIR, { recursive: true });
const stageRoot = fs.mkdtempSync(path.join(DIST_DIR, ".stage-"));
try {
  const stagePluginDir = path.join(stageRoot, pluginId);
  fs.mkdirSync(path.join(stagePluginDir, "webapp", "dist"), { recursive: true });
  fs.copyFileSync(path.join(PLUGIN_ROOT, "plugin.json"), path.join(stagePluginDir, "plugin.json"));
  fs.copyFileSync(BUNDLE_PATH, path.join(stagePluginDir, "webapp", "dist", "main.js"));

  const tarballName = `${pluginId}-${version}.tar.gz`;
  const tarballPath = path.join(DIST_DIR, tarballName);
  execFileSync("tar", ["-czf", tarballPath, "-C", stageRoot, pluginId], { stdio: "inherit" });

  const stats = fs.statSync(tarballPath);
  const jsStats = fs.statSync(BUNDLE_PATH);
  console.log(
    JSON.stringify({
      ok: true,
      pluginId,
      version,
      bundle: BUNDLE_PATH,
      bundleBytes: jsStats.size,
      tarball: tarballPath,
      tarballBytes: stats.size,
    }),
  );
} finally {
  fs.rmSync(stageRoot, { recursive: true, force: true });
}
