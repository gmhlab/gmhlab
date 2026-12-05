import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";
import { PRIVATE_PATHS, SITE_HOST, SITE_ORIGIN } from "./src/site-origin";

const NOINDEX = { key: "X-Robots-Tag", value: "noindex, nofollow" };
// `has`/`missing` host values are regexes.
const SITE_HOST_PATTERN = SITE_HOST.replaceAll(".", "\\.");

// The workspace root. Next traces the files a server bundle needs, and the
// @gmhlab/* packages are pnpm symlinks into ../../node_modules — outside this
// app. Without this, tracing is rooted at apps/web and their dist/ files are
// left out of the deployment.
const workspaceRoot = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

/* The old Wix site's staff profiles (/staff/<id>/profile) → the person's
   card on /team. Wix ids that differ from our slugs are mapped; anything
   else lands on the team page. Unlisted people (no card) are left out. */
const WIX_STAFF: Record<string, string> = {
  "brandon-kohrt": "brandon-kohrt",
  bkohrt: "brandon-kohrt",
  "anna-viduani": "anna-viduani",
  "chynere-best": "chynere-best",
  "dristy-gurung": "dristy-gurung",
  "farhana-alam": "farhana-alam",
  "georgia-eleftheriou": "georgia-eleftheriou",
  "jun-shigemura": "jun-shigemura",
  "kamal-guatam": "kamal-gautam",
  "laure-experton": "laure-experton",
  "nagendra-luitel": "nagendra-luitel",
  "prabin-byanjankar": "prabin-byanjankar",
  "ritika-singh": "ritika-singh",
  "ruta-rangel": "ruta-rangel",
  "ruth-de-jong-montero": "ruth-de-jong-montero",
  "sauharda-rai": "sauharda-rai",
  "usman-hamdani": "syed-usman-hamdani",
  "wilfred-gwaikolo": "wilfred-gwaikolo",
};

const nextConfig: NextConfig = {
  outputFileTracingRoot: workspaceRoot,

  // The old Wix site's addresses (its sitemap, 2026-12-04), so links and
  // search results from before the move still land. Pages whose path is
  // unchanged (/team, /projects/*, /innovations/*, /publications, /contact)
  // need nothing.
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      // PM+ training for the New York community work: RECOUP-NY.
      { source: "/pm-plus", destination: "/projects/recoup-ny", permanent: true },
      // News lives at /blog, the old site's own address (labelled "News"
      // everywhere a reader sees it); posts kept their slugs.
      { source: "/post/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/blog/categories/:rest*", destination: "/blog", permanent: true },
      { source: "/news", destination: "/blog", permanent: true },
      { source: "/news/:slug", destination: "/blog/:slug", permanent: true },
      // Wix gave each publication a page; the bibliography is one page.
      // Dot-free slugs only: the journal covers are served from
      // public/publications/*.jpg, and a bare `:slug` redirected every one of
      // them to the page, so no cover loaded.
      { source: "/publications/:slug([^.]+)", destination: "/publications", permanent: true },
      ...Object.entries(WIX_STAFF).map(([id, slug]) => ({
        source: `/staff/${id}/profile`,
        destination: `/team#${slug}`,
        permanent: true,
      })),
      // Unlisted on /team: his profile's one post.
      {
        source: "/staff/sudhamsu-gautam/profile",
        destination:
          "/blog/from-community-to-global-mental-health-experience-of-a-visiting-research-associate",
        permanent: true,
      },
      { source: "/staff/:rest*", destination: "/team", permanent: true },
    ];
  },

  // Indexing is decided by host (see src/site-origin.ts). A response header
  // covers everything, including responses with no <meta> tag (images, JSON,
  // RSC payloads), and keeps pages static.
  async headers() {
    return [
      // Every host but the real domain: keep out of search.
      {
        source: "/:path*",
        missing: [{ type: "host", value: SITE_HOST_PATTERN }],
        headers: [NOINDEX],
      },
      // Private routes: keep out of search on the real domain too.
      ...PRIVATE_PATHS.flatMap((p) => [
        { source: p, headers: [NOINDEX] },
        { source: `${p}/:rest*`, headers: [NOINDEX] },
      ]),
      // Public pages name their address on the real domain as canonical,
      // whichever host served them, so the .vercel.app copy never competes.
      {
        // Pages only: no build assets, private routes or files with an extension.
        source: `/:path((?!_next/|${PRIVATE_PATHS.map((p) => p.slice(1)).join("|")})(?!.*\\.).*)`,
        headers: [
          { key: "Link", value: `<${SITE_ORIGIN}/:path>; rel="canonical"` },
        ],
      },
    ];
  },
};

export default nextConfig;
