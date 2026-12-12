/* Renders the email-signature logos to public/email/gmh-{mark,crest}-tile.png:
 * the navy and Buff logo on a white tile with rounded, transparent corners.
 *
 * Why a tile: mail clients recolour text in dark mode but never images, and a
 * signature can't carry the CSS that would swap one. A navy logo on a
 * transparent ground disappears into a dark inbox, so the logo brings its own
 * ground: invisible on a light inbox, a white card on a dark one. (A navy tile
 * was tried and dropped: too heavy on light, where most mail is read.)
 *
 * Both are the real @gmhlab/ui logos, painted by the built CSS. The tile is
 * pure white, not a surface token, to match a light inbox exactly. If a tile's size changes, update
 * MARK_RATIO / CREST_RATIO in blocks' dashboard/email-signature.tsx, and write
 * to a new file name: sent mail and installed signatures load these by address.
 *
 * Run after `pnpm build` (it reads the packages' dist/):
 *   pnpm --filter web email-logos
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GmhCrestLogo, GmhMark } from "@gmhlab/ui";

const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../public/email");
const tokensCss = import.meta.resolve("@gmhlab/tokens/tokens.css");
const uiCss = import.meta.resolve("@gmhlab/ui/styles.css");

const TILES = [
  // The margins are tight (about 6 to 8px as shown), so on a light inbox, where
  // the tile can't be seen, the logo still lines up with the text's edge.
  { file: "gmh-mark-tile.png", width: 356, height: 304, radius: 48, art: h("div", { style: { width: 308 } }, h(GmhMark, { variant: "simple" })) },
  { file: "gmh-crest-tile.png", width: 635, height: 184, radius: 24, art: h(GmhCrestLogo, { href: undefined }) },
];

const work = mkdtempSync(path.join(tmpdir(), "gmh-email-"));
try {
  for (const { file, width, height, radius, art } of TILES) {
    const page = path.join(work, "tile.html");
    const shot = path.join(work, file);
    writeFileSync(page, `<!doctype html>
<html lang="en" class="light">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="${tokensCss}">
<link rel="stylesheet" href="${uiCss}">
<style>
  html, body { margin: 0; background: transparent !important; overflow: hidden; }
  .tile {
    align-items: center;
    background: white;
    border-radius: ${radius}px;
    display: flex;
    height: ${height}px;
    justify-content: center;
    width: ${width}px;
  }
  .tile button { background: none; border: 0; padding: 0; }
  .tile .logo-gmh-crest > svg { --logo-gmh-crest-height: 144px; }
</style>
</head>
<body>${renderToStaticMarkup(h("div", { className: "tile" }, art))}</body>
</html>`);
    execFileSync(CHROME, [
      "--headless=new",
      "--hide-scrollbars",
      "--blink-settings=preferredColorScheme=1",
      "--force-device-scale-factor=1",
      "--default-background-color=00000000",
      `--window-size=${width},${height}`,
      "--virtual-time-budget=5000",
      `--screenshot=${shot}`,
      pathToFileURL(page).href,
    ], { stdio: "ignore", timeout: 60_000 });
    copyFileSync(shot, path.join(outDir, file));
    console.log(`Wrote public/email/${file}`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
