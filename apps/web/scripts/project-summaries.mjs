/* Builds the project rooms' summary PDFs from the team's "Project Summary"
 * docs in the Center's shared drive.
 *
 * Members never open the drive (only a room's admins see its folder), so the
 * room offers this PDF instead: the doc's summary table, set in the brand with
 * the GMH crest and the project's logo, and stamped with a version.
 *
 *   1. Read each doc's HTML export: from the Drive API with a service account
 *      (GOOGLE_SERVICE_ACCOUNT_KEY = path to its JSON key; the account needs
 *      Viewer on the "Project folders" shared drive), or from a folder of
 *      exports (--from <dir>, holding <slug>.html and optionally
 *      <slug>.meta.json with {"modifiedTime": "…"}).
 *   2. Keep **only the doc's first table**. Everything under it ("Notes for
 *      the web team", pasted manuscript text, comment threads) is working
 *      material and never reaches a PDF. Headless Chrome parses the export
 *      and rewrites the table as plain HTML (p, strong, em, a, lists, nested
 *      tables), dropping Google's styles, images and comment anchors.
 *   3. Compare with the stored copy (assets/project-summaries/<slug>.json).
 *      A changed table bumps the version (v1, v2, …) and records the doc's
 *      modified time as the version's date. An edit below the table does not.
 *   4. Render public/resources/project-summaries/<slug>-summary-v<N>.pdf in
 *      headless Chrome (the tokens + ui CSS, as og-image.mjs does), delete
 *      that project's older PDFs, and update src/content/project-summaries.json,
 *      which the rooms read.
 *
 * Run after `pnpm build` (it reads the packages' dist/):
 *   pnpm --filter web project-summaries                  # every project, from Drive
 *   pnpm --filter web project-summaries --from <dir>     # from saved exports
 *   pnpm --filter web project-summaries reshape alive    # only these
 *   … --force                                            # re-render unchanged PDFs
 */
import { execFileSync } from "node:child_process";
import { createHash, createSign } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GmhCrestLogo } from "@gmhlab/ui";
import { PROJECTS } from "../src/content/projects-data.ts";

const CHROME = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const appDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = path.join(appDir, "src/content/project-summaries.json");
const storeDir = path.join(appDir, "assets/project-summaries");
const pdfDir = path.join(appDir, "public/resources/project-summaries");
const tokensCss = import.meta.resolve("@gmhlab/tokens/tokens.css");
const uiCss = import.meta.resolve("@gmhlab/ui/styles.css");

const args = process.argv.slice(2);
const fromIndex = args.indexOf("--from");
const fromDir = fromIndex >= 0 ? path.resolve(args[fromIndex + 1]) : null;
const force = args.includes("--force");
const only = args.filter((a, i) => !a.startsWith("--") && !(fromIndex >= 0 && i === fromIndex + 1));

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const slugs = Object.keys(manifest).filter((s) => only.length === 0 || only.includes(s));
for (const s of only) if (!manifest[s]) throw new Error(`No summary doc is listed for "${s}" in project-summaries.json`);

/* ── Sources ──────────────────────────────────────────────────────────── */

let token;
async function driveToken() {
  if (token) return token;
  const keyPath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
  if (!keyPath) {
    throw new Error(
      "Set GOOGLE_SERVICE_ACCOUNT_KEY to a service account's JSON key (with Viewer on the shared drive), or pass --from <dir> with saved exports.",
    );
  }
  const key = JSON.parse(readFileSync(keyPath, "utf8"));
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: key.client_email,
    scope: "https://www.googleapis.com/auth/drive.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(key.private_key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${signature}` }),
  });
  if (!res.ok) throw new Error(`Google token request failed: ${res.status} ${await res.text()}`);
  token = (await res.json()).access_token;
  return token;
}

async function readSource(slug, docId) {
  if (fromDir) {
    const metaPath = path.join(fromDir, `${slug}.meta.json`);
    return {
      html: readFileSync(path.join(fromDir, `${slug}.html`), "utf8"),
      modifiedTime: existsSync(metaPath) ? JSON.parse(readFileSync(metaPath, "utf8")).modifiedTime : null,
    };
  }
  const auth = { authorization: `Bearer ${await driveToken()}` };
  const api = `https://www.googleapis.com/drive/v3/files/${docId}`;
  const meta = await fetch(`${api}?fields=modifiedTime&supportsAllDrives=true`, { headers: auth });
  if (!meta.ok) throw new Error(`${slug}: Drive metadata failed: ${meta.status} ${await meta.text()}`);
  const exported = await fetch(`${api}/export?mimeType=text/html`, { headers: auth });
  if (!exported.ok) throw new Error(`${slug}: Drive export failed: ${exported.status} ${await exported.text()}`);
  return { html: await exported.text(), modifiedTime: (await meta.json()).modifiedTime };
}

/* ── Chrome ───────────────────────────────────────────────────────────── */

const work = mkdtempSync(path.join(tmpdir(), "gmh-summaries-"));
const chrome = (flags, file) =>
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--virtual-time-budget=5000", ...flags, pathToFileURL(file).href], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "ignore"],
  });

/**
 * Runs in Chrome over the export: the first table, as [{ label, html }]. The
 * output is built from DOM nodes and escaped text only, so nothing from the
 * doc reaches the PDF as markup it did not pass through here.
 */
function normalizer() {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const doc = new DOMParser().parseFromString(JSON.parse(document.getElementById("src").textContent), "text/html");
  const table = doc.body.querySelector("table");
  const level = (list) => Number((list.className.match(/lst-kix_\S+?-(\d+)/) ?? [0, 0])[1]);
  const href = (a) => {
    let url = a.getAttribute("href") ?? "";
    try {
      const u = new URL(url);
      if (u.hostname === "www.google.com" && u.pathname === "/url") url = u.searchParams.get("q") ?? url;
    } catch {}
    return /^(https?:|mailto:)/i.test(url) ? url : null;
  };

  const inline = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return esc(node.textContent.replace(/ /g, " "));
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const tag = node.tagName.toLowerCase();
    if (tag === "img") return "";
    if (tag === "br") return "<br>";
    const inner = () => [...node.childNodes].map(inline).join("");
    if (tag === "a") {
      const url = href(node);
      // Comment and footnote anchors (#cmnt1, [a]) are not content.
      if (!url) return (node.getAttribute("href") ?? "").startsWith("#") ? "" : inner();
      return `<a href="${esc(url)}">${inner()}</a>`;
    }
    if (tag === "sup" && node.querySelector('a[href^="#"]')) return "";
    let out = inner();
    if (!out.trim()) return out;
    const style = node.style;
    if (Number(style.fontWeight) >= 600 || style.fontWeight === "bold") out = `<strong>${out}</strong>`;
    if (style.fontStyle === "italic") out = `<em>${out}</em>`;
    if (style.verticalAlign === "super") out = `<sup>${out}</sup>`;
    if (style.verticalAlign === "sub") out = `<sub>${out}</sub>`;
    return out;
  };

  const tidy = (html) =>
    html
      .replace(/<\/strong>(\s*)<strong>/g, "$1")
      .replace(/<\/em>(\s*)<em>/g, "$1")
      .replace(/\s+/g, " ")
      .trim();

  /** Google writes nested lists as sibling <ul>s with the depth in the class. */
  const list = (lists) => {
    let html = "";
    const open = [];
    for (const l of lists) {
      const depth = level(l);
      const tag = l.tagName.toLowerCase();
      for (const li of l.children) {
        const text = tidy([...li.childNodes].map(inline).join(""));
        if (!text) continue;
        while (open.length > depth + 1) html += `</li></${open.pop()}>`;
        if (open.length === depth + 1) html += "</li>";
        while (open.length < depth + 1) {
          if (open.length && html.endsWith("</li>")) html = html.slice(0, -5);
          html += `<${tag}>`;
          open.push(tag);
        }
        html += `<li>${text}`;
      }
    }
    while (open.length) html += `</li></${open.pop()}>`;
    return html;
  };

  const block = (cell) => {
    let html = "";
    const kids = [...cell.children];
    for (let i = 0; i < kids.length; i++) {
      const el = kids[i];
      const tag = el.tagName.toLowerCase();
      if (tag === "ul" || tag === "ol") {
        const run = [el];
        while (kids[i + 1] && /^(ul|ol)$/i.test(kids[i + 1].tagName)) run.push(kids[++i]);
        html += list(run);
      } else if (tag === "table") {
        const rows = [...el.rows]
          .map((r) => [...r.cells].map(block))
          .filter((cells) => cells.some((c) => c.replace(/<[^>]+>/g, "").trim()));
        if (rows.length) html += `<table class="ps-sub">${rows.map((cells) => `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
      } else if (tag === "div") {
        html += block(el);
      } else {
        const text = tidy(inline(el));
        if (text.replace(/<[^>]+>/g, "").trim()) html += /^h\d$/.test(tag) ? `<p><strong>${text}</strong></p>` : `<p>${text}</p>`;
      }
    }
    return html;
  };

  const sections = table
    ? [...table.rows]
        .map((row) => ({
          label: (row.cells[0]?.textContent ?? "").replace(/ /g, " ").replace(/^\s*@/, "").replace(/\s+/g, " ").trim(),
          html: row.cells[1] ? block(row.cells[1]) : "",
        }))
        .filter((s) => s.label && s.html)
    : [];
  document.getElementById("out").textContent = JSON.stringify(sections);
}

function extractSections(slug, exportHtml) {
  const file = path.join(work, `${slug}-normalize.html`);
  // As JSON in a data block: no entity decoding, and "<" escaped so the
  // export can never close the script element.
  const src = JSON.stringify(exportHtml).replace(/</g, "\\u003c");
  writeFileSync(
    file,
    `<!doctype html><meta charset="utf-8"><script id="src" type="application/json">${src}</script><pre id="out"></pre><script>(${normalizer})()</script>`,
  );
  const dom = chrome(["--dump-dom"], file);
  const match = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/);
  const json = (match?.[1] ?? "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
  const sections = json ? JSON.parse(json) : [];
  if (!sections.length) throw new Error(`${slug}: no summary table found in the doc`);
  return sections;
}

/* ── The PDF ──────────────────────────────────────────────────────────── */

const longDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "America/New_York" });
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const crest = renderToStaticMarkup(h(GmhCrestLogo, { className: "ps-crest" }));

function page({ project, record, sections }) {
  const logo = project.logo ? pathToFileURL(path.join(appDir, "public", project.logo)).href : null;
  const footer = `GW Center for Global Mental Health · ${project.name} project summary · Version ${record.version}`;
  return `<!doctype html>
<html lang="en" class="light">
<head>
<meta charset="utf-8">
<title>${escape(project.name)} project summary, version ${record.version}</title>
<link rel="stylesheet" href="${tokensCss}">
<link rel="stylesheet" href="${uiCss}">
<style>
  @page {
    size: letter;
    /* No side margins: the band bleeds, and the content pads itself. */
    margin: 0.7in 0 0.75in;
    @bottom-left {
      padding-left: 0.75in;
      content: "${escape(footer)}";
      font: 7.5pt var(--gmh-typescale-body-small-font);
      color: var(--gmh-color-on-surface-variant);
    }
    @bottom-right {
      padding-right: 0.75in;
      content: "Page " counter(page) " of " counter(pages);
      font: 7.5pt var(--gmh-typescale-body-small-font);
      color: var(--gmh-color-on-surface-variant);
    }
  }
  /* The first page's band runs to the paper's top edge. */
  @page :first { margin-top: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; background: #fff; }
  body {
    margin: 0;
    background: #fff;
    font-family: var(--gmh-typescale-body-medium-font);
    font-size: 9.5pt;
    line-height: 1.5;
    color: var(--gmh-color-on-surface);
  }

  .ps-band {
    position: relative;
    margin: 0 0 0.3in;
    padding: 0.55in 0.75in 0.45in;
    background: linear-gradient(135deg, var(--gmh-color-fixed-navy) 0%, var(--gmh-color-fixed-navy-deep) 100%);
    overflow: hidden;
  }
  .ps-band::after {
    content: "";
    position: absolute;
    left: 0.75in; right: 0.75in; bottom: 0;
    height: 3pt;
    background: var(--gmh-color-fixed-gold);
  }
  .ps-band-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.4in; }
  .ps-crest { display: block; pointer-events: none; }
  .ps-crest > svg { width: 2.6in; height: auto; display: block; }
  .ps-logo {
    flex: none;
    width: 1.05in; height: 1.05in;
    padding: 0.1in;
    box-sizing: border-box;
    border-radius: 14pt;
    background: #fff;
    display: grid; place-items: center;
  }
  .ps-logo img { max-width: 100%; max-height: 100%; object-fit: contain; }
  .ps-eyebrow {
    margin: 0.32in 0 0;
    font: 600 8pt var(--gmh-typescale-label-large-font);
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--gmh-color-tertiary);
  }
  .ps-title {
    margin: 4pt 0 0;
    font-family: var(--gmh-typescale-display-small-font);
    font-weight: 400;
    font-size: 30pt;
    line-height: 1.1;
    color: var(--gmh-color-on-surface);
  }
  .ps-meta {
    display: flex; flex-wrap: wrap; gap: 6pt;
    margin: 12pt 0 0; padding: 0; list-style: none;
  }
  .ps-meta li {
    padding: 2.5pt 8pt;
    border-radius: 999px;
    font: 600 7.5pt var(--gmh-typescale-label-medium-font);
    letter-spacing: 0.02em;
    color: var(--gmh-color-on-surface);
    background: color-mix(in srgb, var(--gmh-color-on-surface) 12%, transparent);
  }
  .ps-meta li:first-child { background: var(--gmh-color-fixed-gold); color: var(--gmh-color-fixed-navy); }

  main, .ps-source { margin-left: 0.75in; margin-right: 0.75in; }
  .ps-row {
    display: grid;
    grid-template-columns: 1.45in minmax(0, 1fr);
    gap: 0.25in;
    padding: 10pt 0 11pt;
    border-top: 0.75pt solid var(--gmh-color-outline-variant);
  }
  .ps-row:first-child { border-top: 0; padding-top: 0; }
  .ps-row h2 {
    margin: 1pt 0 0;
    font: 600 7.5pt var(--gmh-typescale-label-large-font);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gmh-color-primary);
    break-after: avoid;
  }
  .ps-row h2::after {
    content: "";
    display: block;
    width: 18pt; height: 2pt;
    margin-top: 5pt;
    background: var(--gmh-color-fixed-gold);
  }
  .ps-body > :first-child { margin-top: 0; }
  .ps-body p { margin: 0 0 5pt; }
  .ps-body ul, .ps-body ol { margin: 2pt 0 6pt; padding-left: 13pt; }
  .ps-body li { margin: 0 0 2pt; }
  .ps-body ul ul, .ps-body ol ol, .ps-body ul ol, .ps-body ol ul { margin: 2pt 0; }
  .ps-body li::marker { color: var(--gmh-color-primary); }
  .ps-body strong { font-weight: 700; color: var(--gmh-color-primary); }
  .ps-body a { color: var(--gmh-color-primary); text-decoration: underline; text-decoration-thickness: 0.5pt; text-underline-offset: 1.5pt; overflow-wrap: anywhere; }
  .ps-body p, .ps-body li { orphans: 2; widows: 2; }
  .ps-sub { width: 100%; border-collapse: collapse; margin: 4pt 0 6pt; }
  .ps-sub td {
    vertical-align: top;
    padding: 6pt 8pt;
    border-bottom: 0.75pt solid var(--gmh-color-outline-variant);
    break-inside: avoid;
  }
  .ps-sub td:first-child {
    width: 1.2in;
    background: var(--gmh-color-surface-container-low);
    font-size: 8.5pt;
  }
  .ps-sub td > :last-child { margin-bottom: 0; }

  .ps-source {
    margin-top: 14pt;
    padding-top: 8pt;
    border-top: 0.75pt solid var(--gmh-color-outline-variant);
    font-size: 7.5pt;
    color: var(--gmh-color-on-surface-variant);
  }
</style>
</head>
<body>
  <header class="ps-band navy">
    <div class="ps-band-top">
      ${crest}
      ${logo ? `<div class="ps-logo"><img src="${logo}" alt="${escape(project.name)} logo"></div>` : ""}
    </div>
    <p class="ps-eyebrow">Project summary</p>
    <h1 class="ps-title">${escape(project.name)}</h1>
    <ul class="ps-meta">
      <li>Version ${record.version}</li>
      <li>Updated ${longDate(record.updated)}</li>
    </ul>
  </header>
  <main>
    ${sections.map((s) => `<section class="ps-row"><h2>${escape(s.label)}</h2><div class="ps-body">${s.html}</div></section>`).join("\n    ")}
  </main>
  <p class="ps-source">Version ${record.version} of the ${escape(project.name)} project summary, from the project team's summary document as edited on ${longDate(record.updated)}.</p>
</body>
</html>`;
}

/* ── Run ──────────────────────────────────────────────────────────────── */

const fileFor = (slug, version) => `/resources/project-summaries/${slug}-summary-v${version}.pdf`;

try {
  mkdirSync(storeDir, { recursive: true });
  mkdirSync(pdfDir, { recursive: true });
  for (const slug of slugs) {
    const project = PROJECTS.find((p) => p.slug === slug);
    if (!project) throw new Error(`"${slug}" is not in PROJECTS`);
    const record = manifest[slug];
    const { html, modifiedTime } = await readSource(slug, record.doc);
    const sections = extractSections(slug, html);
    const hash = createHash("sha256").update(JSON.stringify(sections)).digest("hex").slice(0, 16);

    const changed = hash !== record.hash;
    if (changed) {
      record.version = (record.version ?? 0) + 1;
      record.hash = hash;
      record.updated = modifiedTime ?? new Date().toISOString();
      writeFileSync(path.join(storeDir, `${slug}.json`), `${JSON.stringify({ slug, version: record.version, updated: record.updated, sections }, null, 2)}\n`);
    }
    record.file = fileFor(slug, record.version);
    const pdf = path.join(appDir, "public", record.file);
    if (!changed && !force && existsSync(pdf)) {
      console.log(`${slug}: unchanged (version ${record.version})`);
      continue;
    }

    const pageFile = path.join(work, `${slug}.html`);
    writeFileSync(pageFile, page({ project, record, sections }));
    chrome(["--no-pdf-header-footer", "--force-prefers-reduced-motion", `--print-to-pdf=${pdf}`], pageFile);
    if (args.includes("--keep-html")) writeFileSync(path.join(work, "..", `${slug}-summary-preview.html`), readFileSync(pageFile));
    for (const old of readdirSync(pdfDir)) {
      if (old.startsWith(`${slug}-summary-v`) && old !== path.basename(pdf)) unlinkSync(path.join(pdfDir, old));
    }
    console.log(`${slug}: ${changed ? "new" : "re-rendered"} version ${record.version} → public${record.file}`);
  }
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
