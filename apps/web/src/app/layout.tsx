import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { ReactNode } from "react";
import { DataProviders } from "../components/data-providers";
import { ThemeProvider } from "../components/theme-provider";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME } from "../page-metadata";
import { SITE_ORIGIN } from "../site-origin";
import "./globals.css";

export const metadata: Metadata = {
  // The home page's title and description; every other public page sets its
  // own. All of them are written in src/page-metadata.ts.
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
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
        {/* Vercel Web Analytics and Speed Insights: cookieless, so no consent
            banner. They report only from Vercel deployments, to the project's
            Analytics and Speed Insights tabs (enable both there). */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
