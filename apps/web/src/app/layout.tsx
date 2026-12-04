import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { DataProviders } from "../components/data-providers";
import { ThemeProvider } from "../components/theme-provider";
import { SITE_ORIGIN } from "../site-origin";
import "./globals.css";

export const metadata: Metadata = {
  title: "GW Global Mental Health",
  // The home page's description (its hero's own line); every other public
  // page sets its own (src/page-metadata.ts).
  description:
    "The GW Center for Global Mental Health studies why effective mental health care fails to reach most of the world, and builds, tests and hands over the systems that close that distance.",
  // Absolute URLs (Open Graph images and the like) point at the real domain
  // whichever host served the page. Indexing is decided per host in
  // next.config.ts and app/robots.ts, not here: a <meta> tag that varied by
  // host would make every page render dynamically.
  metadataBase: new URL(SITE_ORIGIN),
};

/* Web fallbacks for the GW faces. Baskerville and Avenir Next are macOS system
   fonts and win on a Mac; everyone else gets these, self-hosted by next/font.
   The `variable`s feed the optional hooks in @gmhlab/tokens' typeface stacks
   (--gmh-ref-typeface-{brand,plain}-web), which is how a hashed next/font
   family name reaches a token without the token knowing about Next.

   The files are in ./fonts (Google Fonts' latin subsets, variable, OFL — the
   licences sit beside them), not fetched by next/font/google: since
   2026-12-02 Google can answer with /l/font?kit=…&skey=… URLs, and
   Turbopack's Google font loader (Next 16.3) fails the build on a query with
   more than one entry. Local files also take the network out of the build. */
const libreBaskerville = localFont({
  src: [
    { path: "./fonts/libre-baskerville-latin.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/libre-baskerville-italic-latin.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--gmh-ref-typeface-brand-web",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const nunitoSans = localFont({
  src: "./fonts/nunito-sans-latin.woff2",
  weight: "400 700",
  variable: "--gmh-ref-typeface-plain-web",
  display: "swap",
  adjustFontFallback: "Arial",
});

// Applies the stored theme class before first paint so there is no flash.
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.add(d?"dark":"light")}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${libreBaskerville.variable} ${nunitoSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          {/* DataProviders renders no DOM, so each route group's chrome is the
              body's own flex children. The public site's header, <main> and
              footer live in (site)/layout.tsx; the dashboard has its own shell
              in (dashboard)/layout.tsx. */}
          <DataProviders>{children}</DataProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}
