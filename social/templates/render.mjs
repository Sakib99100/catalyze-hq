// Render a Catalyze Academy HTML template to PNG with Playwright.
//
//   node social/templates/render.mjs <template.html> <data.json> <out.png>
//
// The template declares its size with <meta name="size" content="1080x1350">.
// Fields in data.json fill elements marked data-field="<key>" (text only, \n = line break).
// The logo comes from video/brand/logo/ (catalyze-logo-horizontal.svg on cream,
// catalyze-logo-horizontal-dark.svg on navy); if missing, the text wordmark shows instead.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const [tplArg, dataArg, outArg] = process.argv.slice(2);
if (!tplArg || !dataArg || !outArg) {
  console.error("Usage: node social/templates/render.mjs <template.html> <data.json> <out.png>");
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const tplPath = path.resolve(tplArg);
// Strip a UTF-8 BOM: Windows tools (Notepad, PowerShell) often add one.
const data = JSON.parse(fs.readFileSync(path.resolve(dataArg), "utf8").replace(/^﻿/, ""));
let html = fs.readFileSync(tplPath, "utf8");

const sizeMatch = html.match(/<meta\s+name="size"\s+content="(\d+)x(\d+)"/);
if (!sizeMatch) throw new Error(`${tplArg}: missing <meta name="size" content="WxH">`);
const [width, height] = [Number(sizeMatch[1]), Number(sizeMatch[2])];

// Navy logo (transparent) for cream designs; "-dark" logo (white/gold on a #002141 box) for navy designs.
const logoDir = path.join(root, "video", "brand", "logo");
const pickLogo = (name) => {
  const p = path.join(logoDir, name);
  return fs.existsSync(p) ? pathToFileURL(p).href : "";
};
data.__logo_light = pickLogo("catalyze-logo-horizontal.svg");
data.__logo_dark = pickLogo("catalyze-logo-horizontal-dark.svg");
const logo = data.__logo_light && data.__logo_dark;

html = html.replace("/*__DATA__*/", `window.__DATA = ${JSON.stringify(data).replace(/</g, "\\u003c")};`);

// Write next to the template so relative paths in it still resolve.
const tmp = path.join(path.dirname(tplPath), `.render-${process.pid}.html`);
fs.writeFileSync(tmp, html, "utf8");

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const overflow = await page.evaluate(() => window.__checkOverflow ? window.__checkOverflow() : []);
  fs.mkdirSync(path.dirname(path.resolve(outArg)), { recursive: true });
  await page.screenshot({ path: path.resolve(outArg), clip: { x: 0, y: 0, width, height } });
  console.log(`Rendered ${path.resolve(outArg)} (${width}x${height})${logo ? "" : " — no logo file, used text wordmark"}`);
  if (overflow.length) {
    console.warn(`WARNING: text overflows its box: ${overflow.join(", ")}`);
    process.exitCode = 2;
  }
} finally {
  await browser.close();
  fs.rmSync(tmp, { force: true });
}
